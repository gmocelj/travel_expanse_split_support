// Turns the parsed document and the settlement computation into what the page
// renders. Names stay plain strings; React renders them as text nodes.
import {
  dartTrim,
  freePersonLabel,
  inPersonListOrder,
  keyResolver,
  personLabels,
  personNameKey,
  takenPersonNameKeys,
} from './person-keys.ts'
import {
  computeSettlement,
  expenseInTripCurrency,
  isCounted,
  isRatePending,
  storedNamesById,
} from './settlement.ts'
import type { GuestTripData } from './types.ts'

export interface BalanceView {
  id: string
  name: string
  amount: number
  /** In an expense left out until its rate is updated: never shown as settled up. */
  ratePending: boolean
}

export interface PaymentView {
  /** Stable key: debtor and creditor ids. */
  key: string
  fromId: string
  toId: string
  /** Display labels ("Ana (2)" for the second Ana, T66); the form sends the ids. */
  fromName: string
  toName: string
  amount: number
  /**
   * False when a side is not a current participant (a removed person, or a
   * name an expense names without an id): the server records payments
   * between participants only. Also false while an expense waits for its
   * exchange rate: the suggested amount leaves it out, so a recorded debt
   * would be wrong (F4). No mark-paid button then.
   */
  canMarkPaid: boolean
}

export interface ExpenseView {
  id: string
  name: string
  amount: number
  currencyCode: string
  /** Amount in the trip currency when the expense was in another one. */
  convertedAmount: number | null
  payerName: string
  participantCount: number
  category: string | null
  createdAt: string
  viaGuest: boolean
  /** False when left out of balances: an unresolved payer or participant, or a pending rate. */
  counted: boolean
  /** Left out until a phone updates its exchange rate (`isRatePending`). */
  ratePending: boolean
}

export interface GuestView {
  tripName: string
  currencyCode: string
  currencySymbol: string
  dateRange: { start: string | null; end: string | null } | null
  expiresAt: string
  /** False for a view-only link (T45): no add or mark-paid controls. */
  canWrite: boolean
  /** Current participants with their display labels as `name` (T66), in list order (by name, twins in label order, T79); forms send the ids. */
  participants: { id: string; name: string }[]
  balances: BalanceView[]
  suggestedPayments: PaymentView[]
  expenses: ExpenseView[]
  /** How many expenses are listed but not counted because a person could not be resolved. */
  uncountedExpenses: number
  /** How many expenses are listed but not counted until their exchange rate is updated. */
  ratePendingExpenses: number
}

/** Plain code-unit order (the app's String.compareTo), not localeCompare. */
function compareCodeUnits(a: string, b: string): number {
  if (a < b) return -1
  return a > b ? 1 : 0
}

/**
 * Labels by balance key (the app's `PersonLabels` with the settlement's
 * balance keys, T123): the current participants' labels ("Ana", "Ana (2)",
 * T66), then every other balance key (a removed person) labelled with its
 * stored name, numbered when a current participant or an earlier removed
 * person has that name or label ("Ana (2) (2)"). Removed people are taken in
 * the app's key order: the app keys them by the stored name, the page by id,
 * so by stored name, then id.
 */
function labelsByKey(
  participants: GuestTripData['participants'],
  balanceKeys: readonly string[],
  storedName: (key: string) => string,
): { labels: Map<string, string>; taken: Set<string> } {
  const labels = personLabels(participants)
  const taken = takenPersonNameKeys(participants, labels)
  const others = balanceKeys
    .filter((key) => !labels.has(key) && dartTrim(key) !== '')
    .sort((a, b) => compareCodeUnits(storedName(a), storedName(b)) || compareCodeUnits(a, b))
  for (const key of others) {
    const label = freePersonLabel(storedName(key), taken)
    labels.set(key, label)
    taken.add(personNameKey(label))
  }
  return { labels, taken }
}

export function buildGuestView(data: GuestTripData): GuestView {
  const listed = new Set(data.participants.map((person) => person.id))
  const stored = storedNamesById(data.expenses)
  // A key that is no id is a name (a person an expense names without an id).
  const storedName = (key: string) => stored.get(key) ?? key
  const settlement = computeSettlement(data)
  const currentLabels = personLabels(data.participants)
  const takenByCurrent = takenPersonNameKeys(data.participants, currentLabels)
  const { labels, taken } = labelsByKey(
    data.participants,
    settlement.balances.map((balance) => balance.id),
    storedName,
  )
  const labelOfKey = (key: string) => labels.get(key) ?? freePersonLabel(storedName(key), taken)
  const resolver = keyResolver(data.participants)
  // The app's PersonLabels.payerOf in the expense list (PersonLabels over the
  // current participants only): resolved like the settlement, then labelled;
  // a removed payer keeps the stored name unless a current person has it.
  const payerLabel = (name: string, id: string | null) => {
    const key = resolver.keyOf(name, id)
    if (listed.has(key)) return labelOfKey(key)
    return dartTrim(name) === '' ? labelOfKey(key) : freePersonLabel(name, takenByCurrent)
  }
  const ratePendingPeople = new Set(settlement.ratePendingPeople)
  const tripCurrency = data.trip.currency_code
  const { start_date: start, end_date: end } = data.trip

  return {
    tripName: data.trip.name,
    currencyCode: tripCurrency,
    currencySymbol: data.trip.currency_symbol,
    dateRange: start === null && end === null ? null : { start, end },
    expiresAt: data.link.expires_at,
    canWrite: data.link.can_write,
    participants: inPersonListOrder(data.participants).map((person) => ({ id: person.id, name: labelOfKey(person.id) })),
    balances: settlement.balancesAfterPayments
      .filter((balance) => listed.has(balance.id))
      .map((balance) => ({
        id: balance.id,
        name: labelOfKey(balance.id),
        amount: balance.amount,
        ratePending: ratePendingPeople.has(balance.id),
      }))
      .sort((a, b) => b.amount - a.amount),
    suggestedPayments: settlement.debts.map((debt) => ({
      key: `${debt.from}|${debt.to}`,
      fromId: debt.from,
      toId: debt.to,
      fromName: labelOfKey(debt.from),
      toName: labelOfKey(debt.to),
      amount: debt.amount,
      canMarkPaid: listed.has(debt.from) && listed.has(debt.to) && settlement.ratePendingExpenses === 0,
    })),
    expenses: [...data.expenses]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map((expense) => ({
        id: expense.id,
        name: expense.name,
        amount: expense.amount,
        currencyCode: expense.currency_code,
        convertedAmount: expenseInTripCurrency(expense, tripCurrency),
        payerName: payerLabel(expense.payer_name ?? '', expense.payer_id),
        participantCount: expense.participant_ids.length,
        category: expense.category,
        createdAt: expense.created_at,
        viaGuest: expense.via_guest,
        counted: isCounted(expense) && !isRatePending(expense, tripCurrency),
        ratePending: isCounted(expense) && isRatePending(expense, tripCurrency),
      })),
    uncountedExpenses: data.expenses.filter((expense) => !isCounted(expense)).length,
    ratePendingExpenses: settlement.ratePendingExpenses,
  }
}
