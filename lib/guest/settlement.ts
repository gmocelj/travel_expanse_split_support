// Port of the app's settlement computation (lib/utils/travel_utils.dart:
// computeTravelSettlementComputation, _calculateBalanceByPerson,
// _calculateSplitAmounts, calculateProportionalDebtsFromBalances,
// subtractCompletedSettlements). The order of every floating point operation
// is kept so results match the app; tests/guest-balances.test.mjs compares it
// with fixtures exported from the app.
//
// Differences, on purpose:
// - keys are participant ids (the guest document always has them), the app
//   keys by display name at the end;
// - an expense whose payer or a participant the server could not resolve to a
//   participant id (an app-made expense naming nobody in the trip) is left
//   out; the app would key it by the bare name. The page lists it and says
//   that it is not counted;
// - an expense in another currency uses its stored exchange_rate
//   (CurrencyConversionService.getConvertedExpenses). Without a stored rate the
//   app would ask for a live or fallback rate; a guest page has none, so the
//   original amount is used, as the app does when conversion fails.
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
  /** Proportional debts from the balances, before any payment. */
  debtsBeforePayments: Debt[]
  /** What is still owed after the completed payments. */
  debts: Debt[]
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

function convertedAmount(expense: GuestExpense, tripCurrency: string): number {
  const rate = expense.exchange_rate
  if (rate !== null && expense.currency_code !== tripCurrency) return expense.amount * rate
  return expense.amount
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

function splitExpense(
  expense: CountedExpense,
  amount: number,
  resolveKey: (name: string) => string,
): Amounts {
  const keys = expense.participant_ids
  if (expense.split_type === 'equal') return equalSplit(amount, keys)

  const parsed = parseSplitDetails(expense.split_details)
  const details =
    parsed === 'malformed' ? new Map<string, unknown>(keys.map((key) => [key, amount / keys.length])) : parsed
  // Details may be keyed by display name (old rows); translate to ids.
  const translated = new Map<string, unknown>([...details].map(([key, value]) => [resolveKey(key), value]))
  return calculateSplitAmounts(amount, expense.split_type, translated, keys)
}

function calculateBalances(input: SettlementInput): Amounts {
  const balance: Amounts = new Map()
  const keyByName = new Map<string, string>()
  for (const person of input.participants) {
    if (person.name === '') continue
    const key = person.id === '' ? person.name : person.id
    keyByName.set(person.name, key)
    balance.set(key, 0)
  }
  const resolveKey = (name: string) => keyByName.get(name) ?? name

  for (const expense of input.expenses.filter(isCounted)) {
    const amount = convertedAmount(expense, input.trip.currency_code)
    const paidBy = expense.payer_id
    if (paidBy.trim() === '' || amount === 0 || expense.participant_ids.length === 0) continue

    const individual = splitExpense(expense, amount, resolveKey)
    for (const [person, personAmount] of individual) {
      if (person === paidBy) {
        balance.set(paidBy, (balance.get(paidBy) ?? 0) + (amount - personAmount))
      } else {
        balance.set(person, (balance.get(person) ?? 0) - personAmount)
      }
    }
    // A payer who is not a participant is credited the full amount.
    if (!individual.has(paidBy)) balance.set(paidBy, (balance.get(paidBy) ?? 0) + amount)
  }
  return balance
}

const DEBT_THRESHOLD = 0.01

function proportionalDebts(balances: Amounts): Debt[] {
  const debtors = [...balances].filter(([, balance]) => balance < -DEBT_THRESHOLD)
  const creditors = [...balances].filter(([, balance]) => balance > DEBT_THRESHOLD)
  let totalCredit = 0
  for (const [, balance] of creditors) totalCredit += balance
  if (totalCredit <= 0) return []

  const debts: Debt[] = []
  for (const [debtor, balance] of debtors) {
    const totalDebt = -balance
    for (const [creditor, credit] of creditors) {
      const amount = totalDebt * (credit / totalCredit)
      if (amount > DEBT_THRESHOLD) debts.push({ from: debtor, to: creditor, amount })
    }
  }
  return debts
}

function isCompleted(settlement: GuestSettlement): boolean {
  return (settlement.status ?? 'completed') === 'completed'
}

function subtractCompletedSettlements(debts: Debt[], settlements: readonly GuestSettlement[]): Debt[] {
  const paidByPair = new Map<string, number>()
  const recordedDebtByPair = new Map<string, number>()
  for (const settlement of settlements) {
    if (!isCompleted(settlement)) continue
    const key = `${settlement.from_person_id}||${settlement.to_person_id}`
    paidByPair.set(key, (paidByPair.get(key) ?? 0) + settlement.amount)
    recordedDebtByPair.set(
      key,
      (recordedDebtByPair.get(key) ?? 0) + (settlement.original_debt_amount ?? settlement.amount),
    )
  }

  const remaining: Debt[] = []
  for (const debt of debts) {
    const key = `${debt.from}||${debt.to}`
    // A debt covered by the debt recorded at payment time stays settled even
    // if the exchange rates changed afterwards.
    const recorded = recordedDebtByPair.get(key) ?? 0
    if (recorded >= debt.amount - Math.max(0.01, debt.amount * 0.005)) continue
    const left = roundToCents(debt.amount - (paidByPair.get(key) ?? 0))
    if (left > DEBT_THRESHOLD) remaining.push({ from: debt.from, to: debt.to, amount: left })
  }
  return remaining
}

function applyCompletedPayments(balances: Amounts, settlements: readonly GuestSettlement[]): PersonBalance[] {
  const after = new Map(balances)
  for (const settlement of settlements) {
    if (!isCompleted(settlement)) continue
    const { from_person_id: from, to_person_id: to, amount } = settlement
    if (after.has(from)) after.set(from, (after.get(from) ?? 0) + amount)
    if (after.has(to)) after.set(to, (after.get(to) ?? 0) - amount)
  }
  return [...after].map(([id, amount]) => ({ id, amount: roundToCents(amount) }))
}

export function computeSettlement(input: SettlementInput): SettlementResult {
  const balances = calculateBalances(input)
  const debtsBeforePayments = proportionalDebts(balances)
  return {
    balances: [...balances].map(([id, amount]) => ({ id, amount })),
    balancesAfterPayments: applyCompletedPayments(balances, input.settlements),
    debtsBeforePayments,
    debts: subtractCompletedSettlements(debtsBeforePayments, input.settlements),
  }
}
