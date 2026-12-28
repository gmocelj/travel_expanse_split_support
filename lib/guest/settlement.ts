// Port of the app's settlement computation (lib/utils/travel_utils.dart:
// computeTravelSettlementComputation, _calculateBalanceByPerson,
// _calculateSplitAmounts, calculateFewestPaymentsFromBalances,
// TravelSettlementComputation.balancesAfterPayments / debtsAfterPayments).
// The rules are specified in the app repo,
// docs/plans/growth-2026-11/tasks/T50-fewest-payments.md, "Website port".
// The order of every floating point operation is kept so results match the
// app; tests/guest-balances.test.mjs compares it with fixtures exported from
// the app.
//
// Differences, on purpose:
// - keys are participant ids (the guest document always has them), the app
//   keys by display name at the end; a removed person (an id that is no
//   current participant next to a name nobody has) keeps the id, where the
//   app keys them by the stored name (debts are still ordered by that name);
// - a payment counts when both sides have a balance (app T123): the current
//   participants and a removed person still in an expense. A side resolves
//   like the app's (`keyOf(name, id)`, with the stored names guest_get_trip
//   sends since app migration 20261228130000, T130; an older server sends
//   ids only, read with no name). A side the app keys by a removed person's
//   stored name (no id, or an id that no expense carries) is matched to the
//   removed key(s) whose expense rows store exactly that name, since the
//   page keys a removed person by id; when several removed people store one
//   name (one key in the app), the amount is spread over them
//   (`sidesWithBalance`);
// - an expense whose payer or a participant the server could not resolve to a
//   participant id (an app-made expense naming nobody in the trip) is left
//   out; the app would key it by the bare name. The page lists it and says
//   that it is not counted;
// - a split_details key follows the app (T59 F2, `splitDetailsKeys`), except a
//   stale key that guest_get_trip already turned into the id of a deleted
//   participant with that name: it is not counted here;
// - a row's names are matched to the participants' names as the page gets
//   them (the display name when set); the app also knows the plain name of a
//   participant with a display name, so a stale id next to that plain name
//   is kept here and ignored there;
// - an expense in another currency uses its stored exchange_rate
//   (CurrencyConversionService.convertExpense). Without a stored rate the app
//   would use a live or fallback rate; a guest page has none, so the original
//   amount is used, as the app does when conversion fails, and the expense
//   counts as rate exposure. A rate tagged (exchange_rate_currency) for a
//   previous trip currency needs the app's device rate onward: such an
//   expense is left out until a phone re-derives the rate (`isRatePending`,
//   owner decision 2026-12-23);
// - a payment counts only in the trip currency or with a stored rate for it
//   (T64, `paymentInTripCurrency`); the app never counts a payment with a
//   device rate either, so here the two agree;
// - people are resolved and labelled in lib/guest/person-keys.ts (the app's
//   _PersonKeyResolver and personLabelsById, T66). A key that comes out twice
//   for one row is spread over the people sharing the name also when the row
//   has paired ids, as the app does since T66b: the same id twice
//   (guest_get_trip turns an id-less row's names into the first such
//   person's id), a removed id next to a current participant's name, or a
//   stale id next to another participant's name. A key that still repeats
//   (fewer people with the name than occurrences) is one person in the
//   expense: every split mode uses the distinct keys, so the balances sum
//   to zero (app T66b);
// - an older server (before app migration 20261219120000) sends no
//   expenses[].updated_at, settlements[].created_at or deleted_expenses. Then
//   an edit or a deletion after a payment cannot be told apart from exchange
//   rate drift, so drift is never absorbed: the trip counts as settled only
//   when every balance after the payments is within 0.01 (see
//   `changeTimesKnown`). This can show a small difference the app hides; it
//   never hides a debt.
import { dartTrim, keyResolver, type KeyResolver } from './person-keys.ts'
import type { GuestExpense, GuestSettlement, SettlementInput } from './types.ts'

export interface PersonBalance {
  id: string
  /** Positive: is owed money. Negative: owes money. Trip currency. */
  amount: number
}

export interface Debt {
  from: string
  to: string
  amount: number
}

export interface SettlementResult {
  /** The app's net balances from expenses alone (what the fixtures pin). */
  balances: PersonBalance[]
  /** `balances` after the completed payments, rounded to cents (what the page shows). */
  balancesAfterPayments: PersonBalance[]
  /** Fewest payments from the balances, before any payment. */
  debtsBeforePayments: Debt[]
  /** Fewest payments still owed after the completed payments. */
  debts: Debt[]
  /** Expenses left out until a phone re-derives their rate ([isRatePending]). */
  ratePendingExpenses: number
  /** Keys of the people (payer and participants) of those expenses. */
  ratePendingPeople: string[]
}

type Amounts = Map<string, number>

/** An expense whose payer and participants all have an id. */
export type CountedExpense = Omit<GuestExpense, 'payer_id' | 'participant_ids'> & {
  payer_id: string
  participant_ids: string[]
}

/** Whether the expense can be counted in balances (05a § 4, T22). */
export function isCounted(expense: GuestExpense): expense is CountedExpense {
  return expense.payer_id !== null && expense.participant_ids.every((id) => id !== null)
}

/** Dart's `double.round()` (half away from zero), scaled to cents. */
function roundToCents(amount: number): number {
  const scaled = amount * 100
  return (scaled < 0 ? -Math.round(-scaled) : Math.round(scaled)) / 100
}

/** A usable exchange rate (a finite number above 0), else null (the app's validExchangeRate). */
function validRate(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null
}

/**
 * The stored rate that converts [row] to [tripCurrency]: valid, and tagged
 * with the trip currency or untagged (`exchange_rate_currency`, T62 L-A; an
 * older server sends no tag). A rate tagged with a previous trip currency
 * would need this device's onward rate in the app; the page has none.
 */
function storedRateFor(
  row: { exchange_rate?: number | null; exchange_rate_currency?: string | null },
  tripCurrency: string,
): number | null {
  const rate = validRate(row.exchange_rate)
  const tag = row.exchange_rate_currency ?? null
  return rate === null || (tag !== null && tag !== tripCurrency) ? null : rate
}

/**
 * An expense in another currency converted with its stored rate
 * ([storedRateFor]); null when it is in the trip currency or has no rate
 * the page can use. The expense list's "≈" amount and the balances both
 * read this.
 */
export function expenseInTripCurrency(expense: GuestExpense, tripCurrency: string): number | null {
  if (expense.currency_code === tripCurrency) return null
  const rate = storedRateFor(expense, tripCurrency)
  return rate === null ? null : expense.amount * rate
}

function convertedAmount(expense: GuestExpense, tripCurrency: string): number {
  return expenseInTripCurrency(expense, tripCurrency) ?? expense.amount
}

/**
 * What a payment counts as in the trip currency (the app's
 * amountInTripCurrency, T64): its amount in the trip currency; in another
 * currency `amount × exchange_rate` with a stored rate for the trip
 * currency ([storedRateFor]), not rounded; otherwise null (it counts
 * nowhere: never with a device rate, so the app and the page agree). An
 * older server sends no payment rate: such a payment counts nowhere, as
 * before.
 */
export function paymentInTripCurrency(settlement: GuestSettlement, tripCurrency: string): number | null {
  if (settlement.currency_code === tripCurrency) return settlement.amount
  const rate = storedRateFor(settlement, tripCurrency)
  return rate === null ? null : settlement.amount * rate
}

function equalSplit(total: number, keys: readonly string[]): Amounts {
  const share = total / keys.length
  return new Map(keys.map((key) => [key, share]))
}

function toNumber(value: unknown): number {
  const number = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(number) ? number : 0
}

function parseSplitDetails(json: string | null): Map<string, unknown> | 'malformed' {
  if (json === null) return new Map()
  try {
    const decoded: unknown = JSON.parse(json)
    if (typeof decoded !== 'object' || decoded === null || Array.isArray(decoded)) return new Map()
    return new Map(Object.entries(decoded))
  } catch {
    return 'malformed'
  }
}

function rawSplit(splitType: string, total: number, details: Map<string, unknown>): Amounts | 'equal' {
  switch (splitType) {
    case 'exact':
      return new Map([...details].map(([key, value]) => [key, toNumber(value)]))
    case 'percentage':
      return new Map([...details].map(([key, value]) => [key, (total * toNumber(value)) / 100]))
    case 'shares': {
      let totalShares = 0
      for (const value of details.values()) totalShares += toNumber(value)
      if (totalShares === 0) return 'equal'
      const perShare = total / totalShares
      return new Map([...details].map(([key, value]) => [key, perShare * toNumber(value)]))
    }
    default:
      return 'equal'
  }
}

function calculateSplitAmounts(
  total: number,
  splitType: string,
  details: Map<string, unknown>,
  participants: readonly string[],
): Amounts {
  const raw = rawSplit(splitType, total, details)
  if (raw === 'equal') return equalSplit(total, participants)

  // Only participants count; phantom keys in the details are ignored.
  const filtered: Amounts = new Map()
  for (const person of participants) filtered.set(person, raw.get(person) ?? 0)

  let rawTotal = 0
  for (const value of filtered.values()) rawTotal += value
  if (rawTotal === 0) return equalSplit(total, participants)
  if (Math.abs(rawTotal - total) > 0.01) {
    const scale = total / rawTotal
    return new Map([...filtered].map(([key, value]) => [key, value * scale]))
  }
  return filtered
}

/**
 * split_details keyed by balance keys (the app's splitDetailsKeys, T59 F2).
 * A key that is one of the row's participant_names resolves with the id at
 * the same position of participant_ids (when both have the same length), so a
 * name renamed on another phone, or a guest's old display name, still charges
 * the person whose id is in the row. Other keys (ids from the server, or old
 * rows' display names) resolve by name.
 */
function splitDetailsKeys(
  details: Map<string, unknown>,
  expense: CountedExpense,
  resolver: KeyResolver,
): Map<string, unknown> {
  const names = expense.participant_names ?? []
  const ids = expense.participant_ids
  const idByRowName = new Map<string, string>()
  if (names.length === ids.length) {
    names.forEach((name, i) => {
      if (!idByRowName.has(name)) idByRowName.set(name, ids[i])
    })
  }
  return new Map([...details].map(([key, value]) => [resolver.keyOf(key, idByRowName.get(key)), value]))
}

function splitExpense(
  expense: CountedExpense,
  amount: number,
  keys: readonly string[],
  resolver: KeyResolver,
): Amounts {
  if (expense.split_type === 'equal') return equalSplit(amount, keys)

  const parsed = parseSplitDetails(expense.split_details)
  const details =
    parsed === 'malformed' ? new Map<string, unknown>(keys.map((key) => [key, amount / keys.length])) : parsed
  return calculateSplitAmounts(amount, expense.split_type, splitDetailsKeys(details, expense, resolver), keys)
}

/** Save or deletion time in ms; null when missing or unreadable (unknown). */
function timeOf(value: string | number | null | undefined): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? Math.trunc(value) : null
  if (typeof value !== 'string' || value.trim() === '') return null
  if (/^-?\d+$/.test(value.trim())) return Number(value)
  // ISO text; without an offset it is read as local time, like the app (F6).
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? null : parsed
}

/** The later of two times; null (no timestamp) counts as newest. */
function later(a: number | null, b: number | null): number | null {
  return a === null || b === null ? null : Math.max(a, b)
}

/** An expense's save time: the later of `updated_at` and `created_at`. */
function savedAt(expense: GuestExpense): number | null {
  const times = [timeOf(expense.updated_at), timeOf(expense.created_at)].filter((t): t is number => t !== null)
  return times.length === 0 ? null : Math.max(...times)
}

/** Plain code-unit order (the app's String.compareTo), not localeCompare. */
function compareCodeUnits(a: string, b: string): number {
  if (a < b) return -1
  return a > b ? 1 : 0
}

function byId<T extends { id: string }>(rows: readonly T[]): T[] {
  return [...rows].sort((a, b) => compareCodeUnits(a.id, b.id))
}

/** Last change time per person; null = unknown (counts as newest). */
type ChangeTimes = Map<string, number | null>

function noteChange(lastChange: ChangeTimes, person: string, time: number | null): void {
  lastChange.set(person, lastChange.has(person) ? later(lastChange.get(person) ?? null, time) : time)
}

interface Balances {
  /** Net balance per person from the counted expenses. */
  balances: Amounts
  /** Net balance per person from expenses that depend on today's rate (signed). */
  exposure: Amounts
  /** Latest save or deletion time of an expense each person is in. */
  lastChange: ChangeTimes
  /** How many expenses were left out because their rate is pending. */
  ratePendingExpenses: number
  /** People of those expenses. */
  ratePendingPeople: Set<string>
}

/**
 * An expense in another currency whose stored rate converts to a previous
 * trip currency (its exchange_rate_currency tag is not the trip's; T62 L-A).
 * The app converts it on with the device's rate until a phone re-derives the
 * rate; the page has no device rate, so it lists the expense with a note and
 * leaves it out of balances and debts (owner decision 2026-12-23: a guest
 * never sees a wrong amount). An older server sends no tag: never pending.
 */
export function isRatePending(expense: GuestExpense, tripCurrency: string): boolean {
  if (expense.currency_code === tripCurrency) return false
  const tag = expense.exchange_rate_currency ?? null
  return validRate(expense.exchange_rate) !== null && tag !== null && tag !== tripCurrency
}

/**
 * Converted 1:1 on the page and at today's rate in the app: may drift (the
 * app's _isRateDependent). Another currency without a usable stored rate,
 * or with one tagged for a previous trip currency (T62 verifier L-B).
 */
function isRateDependent(expense: GuestExpense, tripCurrency: string): boolean {
  return expense.currency_code !== tripCurrency && storedRateFor(expense, tripCurrency) === null
}

function calculateBalances(input: SettlementInput): Balances {
  const balance: Amounts = new Map()
  const exposure: Amounts = new Map()
  const lastChange: ChangeTimes = new Map()
  const resolver = keyResolver(input.participants)
  for (const key of resolver.participantKeys) balance.set(key, 0)
  const tripCurrency = input.trip.currency_code

  // Summed in id order, so the cents never depend on the order the rows
  // arrive in (the server sends them newest first).
  const ratePendingPeople = new Set<string>()
  let ratePendingExpenses = 0
  for (const expense of byId(input.expenses.filter(isCounted))) {
    if (isRatePending(expense, tripCurrency)) {
      // Left out, but its people may still owe or be owed more: their
      // balances are never treated as settled by drift (unknown change time).
      ratePendingExpenses++
      const payer = resolver.keyOf(expense.payer_name ?? '', expense.payer_id)
      const people = [payer, ...resolver.keysOf(expense.participant_names ?? [], expense.participant_ids)]
      for (const person of people) {
        if (dartTrim(person) === '') continue
        ratePendingPeople.add(person)
        noteChange(lastChange, person, null)
      }
      continue
    }
    const amount = convertedAmount(expense, tripCurrency)
    const paidBy = resolver.keyOf(expense.payer_name ?? '', expense.payer_id)
    if (dartTrim(paidBy) === '' || amount === 0) continue
    // Each person once (app T66b): a key that still repeats after the spread
    // (one Ana named twice) is one person in the expense, and every split
    // builds its map from these keys, so the shares add up to the amount.
    const keys = [...new Set(resolver.keysOf(expense.participant_names ?? [], expense.participant_ids))]
    if (keys.length === 0) continue

    const individual = splitExpense(expense, amount, keys, resolver)
    const exposed = isRateDependent(expense, tripCurrency)
    const add = (person: string, change: number) => {
      balance.set(person, (balance.get(person) ?? 0) + change)
      if (exposed) exposure.set(person, (exposure.get(person) ?? 0) + change)
    }

    const saved = savedAt(expense)
    for (const person of new Set([paidBy, ...individual.keys()])) noteChange(lastChange, person, saved)

    for (const [person, personAmount] of individual) {
      if (person === paidBy) add(paidBy, amount - personAmount)
      else add(person, -personAmount)
    }
    // A payer who is not a participant is credited the full amount.
    if (!individual.has(paidBy)) add(paidBy, amount)
  }

  // A deletion is a change for the people of the deleted expense, keyed by
  // the same resolver as every other row (the app's _addDeletions). The
  // server sends ids only, so each id is its own key.
  const currentIds = new Set(input.expenses.map((expense) => expense.id))
  for (const row of input.deleted_expenses ?? []) {
    if (currentIds.has(row.id)) continue
    const time = timeOf(row.updated_at)
    const people = new Set([resolver.keyOf('', row.payer_id), ...resolver.keysOf([], row.participant_ids)])
    for (const person of people) if (person !== '') noteChange(lastChange, person, time)
  }
  return { balances: balance, exposure, lastChange, ratePendingExpenses, ratePendingPeople }
}

const DEBT_THRESHOLD = 0.01
const DEBT_THRESHOLD_CENTS = 1
/** Exchange-rate drift tolerated after a full payment (owner decision, T50). */
const RATE_DRIFT_TOLERANCE = 0.005

function roundHalfAwayFromZero(value: number): number {
  return value < 0 ? -Math.round(-value) : Math.round(value)
}

type PersonOrder = (a: string, b: string) => number

/** Display name, then id (code units), so equal names stay apart. */
function personOrder(nameOf: (id: string) => string): PersonOrder {
  return (a, b) => compareCodeUnits(nameOf(a), nameOf(b)) || compareCodeUnits(a, b)
}

/** Balances in whole cents, corrected to add up to zero (Website port § 2). */
function zeroSumCents(balances: Amounts, order: PersonOrder): Map<string, number> {
  const exact = new Map([...balances].map(([id, amount]) => [id, amount * 100]))
  const cents = new Map([...exact].map(([id, value]) => [id, roundHalfAwayFromZero(value)]))
  let residual = 0
  for (const value of cents.values()) residual += value
  // Not the balances of one trip (those add up to zero): leave them.
  if (Math.abs(residual) > cents.size) return cents

  const people = [...cents.keys()].sort(order)
  while (residual !== 0) {
    const step = Math.sign(residual)
    // The balance that rounding moved the most towards the residual.
    const errorOf = (id: string) => ((cents.get(id) ?? 0) - (exact.get(id) ?? 0)) * step
    let pick = people[0]
    for (const id of people) if (errorOf(id) > errorOf(pick)) pick = id
    cents.set(pick, (cents.get(pick) ?? 0) - step)
    residual -= step
  }
  return cents
}

/** The key with the largest amount; equal amounts go to the first in order. */
function largest(amounts: Map<string, number>, order: PersonOrder): string {
  let pick: string | undefined
  for (const [id, amount] of amounts) {
    if (pick === undefined) {
      pick = id
      continue
    }
    const best = amounts.get(pick) ?? 0
    if (amount > best || (amount === best && order(id, pick) < 0)) pick = id
  }
  return pick ?? ''
}

function reduce(amounts: Map<string, number>, id: string, by: number): void {
  const left = (amounts.get(id) ?? 0) - by
  if (left === 0) amounts.delete(id)
  else amounts.set(id, left)
}

/**
 * The fewest payments that settle the balances (Website port § 2–3; the
 * app's calculateFewestPaymentsFromBalances): whole cents with a zero-sum
 * correction, then the largest debtor pays the largest creditor, ties by
 * name then id. At most n − 1 payments, largest first.
 */
export function fewestPayments(balances: Amounts, nameOf: (id: string) => string): Debt[] {
  const order = personOrder(nameOf)
  const cents = zeroSumCents(balances, order)
  const debtors = new Map<string, number>()
  const creditors = new Map<string, number>()
  for (const [id, value] of cents) {
    if (value < 0) debtors.set(id, -value)
    else if (value > 0) creditors.set(id, value)
  }

  const debts: Debt[] = []
  while (debtors.size > 0 && creditors.size > 0) {
    const from = largest(debtors, order)
    const to = largest(creditors, order)
    const amount = Math.min(debtors.get(from) ?? 0, creditors.get(to) ?? 0)
    if (amount <= DEBT_THRESHOLD_CENTS) break
    debts.push({ from, to, amount: amount / 100 })
    reduce(debtors, from, amount)
    reduce(creditors, to, amount)
  }
  return debts
}

function isCompleted(settlement: GuestSettlement): boolean {
  return (settlement.status ?? 'completed') === 'completed'
}

/** Whether a payment changes the balances (the app's countsPayment): completed and counted in the trip currency. */
export function countsPayment(settlement: GuestSettlement, tripCurrency: string): boolean {
  return isCompleted(settlement) && paymentInTripCurrency(settlement, tripCurrency) !== null
}

/**
 * Whether the document carries the change times the drift tolerance needs
 * (app migration 20261219120000: expenses[].updated_at,
 * settlements[].created_at, deleted_expenses). Without them an expense edited
 * or deleted after a payment looks like rate drift, so the caller falls back
 * to the conservative path: absorb only when every balance is within 0.01.
 * Production guest_get_trip did not send them yet when this was written.
 */
function changeTimesKnown(input: SettlementInput, counted: readonly GuestSettlement[]): boolean {
  return (
    input.deleted_expenses !== undefined &&
    input.expenses.every((expense) => expense.updated_at !== undefined) &&
    counted.every((settlement) => settlement.created_at !== undefined)
  )
}

/**
 * The removed people's balance keys by the name their expense rows store
 * (exactly, as the app's `resolveName` matches): every counted expense side
 * whose key ([KeyResolver.keyOf]) is not a current participant's. The app
 * keys such a person by that name; the page by the id the rows carry.
 */
function removedKeysByName(expenses: readonly GuestExpense[], resolver: KeyResolver): Map<string, Set<string>> {
  const current = new Set(resolver.participantKeys)
  const byName = new Map<string, Set<string>>()
  const note = (name: string, id: string | null) => {
    const key = resolver.keyOf(name, id)
    if (dartTrim(name) === '' || current.has(key)) return
    byName.set(name, (byName.get(name) ?? new Set<string>()).add(key))
  }
  for (const expense of expenses.filter(isCounted)) {
    note(expense.payer_name ?? '', expense.payer_id)
    const names = expense.participant_names ?? []
    if (names.length !== expense.participant_ids.length) continue
    names.forEach((name, i) => note(name, expense.participant_ids[i]))
  }
  return byName
}

/**
 * The balance keys of one payment side stored as [name] next to [id],
 * resolved like an expense side (the app's `keyOf`), or null when nobody
 * with a balance ([known]) is meant. A key without a balance named by a
 * removed person's stored name ([removedByName]: the app's key for them) is
 * that person's key here; several removed people with that name (one key in
 * the app) are all returned, in id order.
 */
function sideKeys(
  name: string,
  id: string | null,
  resolver: KeyResolver,
  known: ReadonlySet<string>,
  removedByName: ReadonlyMap<string, ReadonlySet<string>>,
): string[] | null {
  const key = resolver.keyOf(name, id)
  if (known.has(key)) return [key]
  const removed = [...(removedByName.get(name) ?? [])].filter((k) => known.has(k)).sort(compareCodeUnits)
  return removed.length === 0 ? null : removed
}

/**
 * The balance keys (payers, receivers) of [settlement]'s sides (the app's
 * `_sidesWithBalance`, T123; [sideKeys]), or null when one side is no one
 * with a balance ([known]: the current participants and every key an
 * expense side resolves to, so a removed person still in an expense). Such a
 * payment would create a balance from nothing, so it moves no money (T50).
 * A side's name is `''` when the server sends none (before app T130).
 */
function sidesWithBalance(
  settlement: GuestSettlement,
  resolver: KeyResolver,
  known: ReadonlySet<string>,
  removedByName: ReadonlyMap<string, ReadonlySet<string>>,
): { from: string[]; to: string[] } | null {
  const from = sideKeys(settlement.from_person ?? '', settlement.from_person_id, resolver, known, removedByName)
  const to = sideKeys(settlement.to_person ?? '', settlement.to_person_id, resolver, known, removedByName)
  return from === null || to === null ? null : { from, to }
}

/**
 * [amount] over [keys]: all of it for one key; for several (removed people
 * the app keys as one), each in order up to [open] (what is still open for
 * them in the payment's direction), the rest to the last, so together they
 * move exactly as the app's one key does.
 */
function spreadPayment(keys: readonly string[], amount: number, open: (key: string) => number): [string, number][] {
  if (keys.length === 1) return [[keys[0], amount]]
  const shares: [string, number][] = []
  let left = amount
  for (const key of keys.slice(0, -1)) {
    const share = Math.min(Math.max(left, 0), Math.max(open(key), 0))
    if (share <= 0) continue
    shares.push([key, share])
    left -= share
  }
  shares.push([keys[keys.length - 1], left])
  return shares
}

/**
 * The expense balances after the completed payments (Website port § 5; the
 * app's balancesAfterPayments). A counted payment ([countsPayment]: completed,
 * in the trip currency or with a stored rate for it, T64; between two people
 * with a balance, [sidesWithBalance], T123) adds what it counts as
 * ([paymentInTripCurrency]) to the payer's balance and takes it from the
 * receiver's, in id order. Exchange-rate drift
 * after the payments is absorbed all or nothing: only when every person is
 * within 0.01, or took part in a payment, changed no expense at or after
 * their latest payment and is within 0.5% of their net rate-dependent
 * balance. An unpaid debt or a new expense is never absorbed.
 */
export function balancesAfterPayments(
  balances: Amounts,
  exposure: Amounts,
  lastChange: ChangeTimes,
  input: SettlementInput,
  now: number = Date.now(),
): Amounts {
  const after = new Map(balances)
  const resolver = keyResolver(input.participants)
  const known = new Set([...resolver.participantKeys, ...balances.keys()])
  const removedByName = removedKeysByName(input.expenses, resolver)
  const tripCurrency = input.trip.currency_code
  const counted = byId(input.settlements).flatMap((settlement) => {
    if (!countsPayment(settlement, tripCurrency)) return []
    const sides = sidesWithBalance(settlement, resolver, known, removedByName)
    return sides === null ? [] : [{ settlement, ...sides }]
  })
  const lastPayment = new Map<string, number>()
  for (const { settlement, from, to } of counted) {
    const amount = paymentInTripCurrency(settlement, tripCurrency) ?? 0
    // A payer's open amount is what they owe; a receiver's what they are owed.
    const paid = spreadPayment(from, amount, (key) => -(after.get(key) ?? 0))
    const received = spreadPayment(to, amount, (key) => after.get(key) ?? 0)
    for (const [person, share] of paid) after.set(person, (after.get(person) ?? 0) + share)
    for (const [person, share] of received) after.set(person, (after.get(person) ?? 0) - share)
    // The payment's date, but never later than when it was recorded or than
    // now (a wrong clock must not hide a later expense).
    const times = [timeOf(settlement.payment_date), timeOf(settlement.created_at), now]
    const paidAt = Math.min(...times.filter((t): t is number => t !== null))
    for (const [person] of [...paid, ...received]) {
      lastPayment.set(person, Math.max(lastPayment.get(person) ?? 0, paidAt))
    }
  }

  const driftAllowed = changeTimesKnown(
    input,
    counted.map(({ settlement }) => settlement),
  )
  const isRateDrift = (id: string, remainder: number): boolean => {
    if (Math.abs(remainder) <= DEBT_THRESHOLD) return true
    if (!driftAllowed) return false
    const paidAt = lastPayment.get(id)
    if (paidAt === undefined) return false
    if (lastChange.has(id)) {
      const changed = lastChange.get(id) ?? null
      if (changed === null || changed >= paidAt) return false
    }
    return Math.abs(remainder) <= Math.abs(exposure.get(id) ?? 0) * RATE_DRIFT_TOLERANCE
  }

  if (lastPayment.size > 0 && [...after].every(([id, remainder]) => isRateDrift(id, remainder))) {
    for (const id of after.keys()) after.set(id, 0)
  }
  return after
}

/**
 * The names stored with the expenses by participant id, so a removed
 * participant still has a name. `''` ids (T66 G1: "no id") are skipped.
 */
export function storedNamesById(expenses: readonly GuestExpense[]): Map<string, string> {
  const names = new Map<string, string>()
  for (const expense of expenses) {
    const stored = expense.participant_names ?? []
    expense.participant_ids.forEach((id, i) => {
      if (id !== null && id !== '' && stored[i]) names.set(id, stored[i])
    })
    if (expense.payer_id !== null && expense.payer_id !== '' && expense.payer_name) {
      names.set(expense.payer_id, expense.payer_name)
    }
  }
  return names
}

export function computeSettlement(input: SettlementInput): SettlementResult {
  const { balances, exposure, lastChange, ratePendingExpenses, ratePendingPeople } = calculateBalances(input)
  const after = balancesAfterPayments(balances, exposure, lastChange, input)
  // Debts are ordered by name, then key. The app keys a removed person by the
  // stored name, so a removed person's id is ordered by that name here.
  const names = storedNamesById(input.expenses)
  for (const person of input.participants) names.set(person.id, person.name)
  const nameOf = (id: string) => names.get(id) ?? id
  return {
    balances: [...balances].map(([id, amount]) => ({ id, amount })),
    balancesAfterPayments: [...after].map(([id, amount]) => ({ id, amount: roundToCents(amount) })),
    debtsBeforePayments: fewestPayments(balances, nameOf),
    debts: fewestPayments(after, nameOf),
    ratePendingExpenses,
    ratePendingPeople: [...ratePendingPeople],
  }
}
