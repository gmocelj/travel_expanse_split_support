// Turns the parsed document and the settlement computation into what the page
// renders. Names stay plain strings; React renders them as text nodes.
import { computeSettlement } from './settlement.ts'
import type { GuestTripData } from './types.ts'

export interface BalanceView {
  id: string
  name: string
  amount: number
}

export interface PaymentView {
  /** Stable key: debtor and creditor ids. */
  key: string
  fromId: string
  toId: string
  fromName: string
  toName: string
  amount: number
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
}

export interface GuestView {
  tripName: string
  currencyCode: string
  currencySymbol: string
  dateRange: { start: string | null; end: string | null } | null
  expiresAt: string
  participants: { id: string; name: string }[]
  balances: BalanceView[]
  suggestedPayments: PaymentView[]
  expenses: ExpenseView[]
}

export function buildGuestView(data: GuestTripData): GuestView {
  const names = new Map(data.participants.map((person) => [person.id, person.name]))
  const nameOf = (id: string) => names.get(id) ?? ''
  const settlement = computeSettlement(data)
  const tripCurrency = data.trip.currency_code
  const { start_date: start, end_date: end } = data.trip

  return {
    tripName: data.trip.name,
    currencyCode: tripCurrency,
    currencySymbol: data.trip.currency_symbol,
    dateRange: start === null && end === null ? null : { start, end },
    expiresAt: data.link.expires_at,
    participants: data.participants,
    balances: settlement.balancesAfterPayments
      .filter((balance) => names.has(balance.id))
      .map((balance) => ({ id: balance.id, name: nameOf(balance.id), amount: balance.amount }))
      .sort((a, b) => b.amount - a.amount),
    suggestedPayments: settlement.debts.map((debt) => ({
      key: `${debt.from}|${debt.to}`,
      fromId: debt.from,
      toId: debt.to,
      fromName: nameOf(debt.from),
      toName: nameOf(debt.to),
      amount: debt.amount,
    })),
    expenses: [...data.expenses]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map((expense) => ({
        id: expense.id,
        name: expense.name,
        amount: expense.amount,
        currencyCode: expense.currency_code,
        convertedAmount:
          expense.currency_code !== tripCurrency && expense.exchange_rate !== null
            ? expense.amount * expense.exchange_rate
            : null,
        payerName: nameOf(expense.payer_id),
        participantCount: expense.participant_ids.length,
        category: expense.category,
        createdAt: expense.created_at,
        viaGuest: expense.via_guest,
      })),
  }
}
