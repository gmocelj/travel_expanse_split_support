// App T64 (payments in another currency with a stored rate) and T62 L-A/L-B,
// ported from the app's test/utils/travel_utils_settlement_currency_test.dart
// with the same numbers: Ana paid 84.74 € for Ana and Bob, Bob owes 42.37 €.
// Both shapes of guest_get_trip are covered: after migration 20261220130000
// (settlements[].exchange_rate / exchange_rate_currency,
// expenses[].exchange_rate_currency) and before it (none of them).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { computeSettlement, countsPayment, paymentInTripCurrency } from '../lib/guest/settlement.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

const people = [
  { id: 'a', name: 'Ana', display_name: null },
  { id: 'b', name: 'Bob', display_name: null },
]

function dinner({ amount = 84.74, currency = 'EUR', rate = null, rateCurrency = null } = {}) {
  return {
    id: 'e1',
    name: 'Dinner',
    amount,
    currency_code: currency,
    exchange_rate: rate,
    exchange_rate_currency: rateCurrency,
    payer_id: 'a',
    participant_ids: ['a', 'b'],
    payer_name: 'Ana',
    participant_names: ['Ana', 'Bob'],
    split_type: 'equal',
    split_details: null,
    category: 'food',
    created_at: '2026-12-01T00:00:00Z',
    updated_at: '2026-12-01T00:00:00Z',
    via_guest: false,
  }
}

function payment(amount, { currency = 'EUR', rate = null, rateCurrency = 'EUR', status = 'completed', id = 'p1' } = {}) {
  return {
    id,
    from_person_id: 'b',
    to_person_id: 'a',
    amount,
    currency_code: currency,
    payment_date: '2026-12-02T00:00:00Z',
    status,
    original_debt_amount: 42.37,
    exchange_rate: rate,
    exchange_rate_currency: rate === null ? null : rateCurrency,
    created_at: '2026-12-02T00:00:00Z',
    via_guest: false,
  }
}

function document(settlements, expense = dinner()) {
  return {
    trip: { name: 'Trip', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants: people,
    expenses: [expense],
    settlements,
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  }
}

function parse(doc) {
  const parsed = parseGuestTrip(doc)
  assert.ok(parsed, 'valid guest_get_trip document')
  return parsed
}

const debtsOf = (doc) => computeSettlement(parse(doc)).debts
const parsedPayment = (p) => parse(document([p])).settlements[0]

/** The document as guest_get_trip sent it before migration 20261220130000. */
function oldShape(doc) {
  const copy = structuredClone(doc)
  for (const s of copy.settlements) {
    delete s.exchange_rate
    delete s.exchange_rate_currency
  }
  for (const e of copy.expenses) delete e.exchange_rate_currency
  return copy
}

test('a trip-currency payment counts at face value', () => {
  const p = parsedPayment(payment(42.37))
  assert.equal(paymentInTripCurrency(p, 'EUR'), 42.37)
  assert.equal(countsPayment(p, 'EUR'), true)
  assert.deepEqual(debtsOf(document([payment(42.37)])), [])
})

test('a payment in RSD with a stored rate counts amount × rate and settles the debt', () => {
  const rate = 42.37 / 4965
  const rsd = payment(4965, { currency: 'RSD', rate })
  const p = parsedPayment(rsd)
  assert.ok(Math.abs(paymentInTripCurrency(p, 'EUR') - 42.37) < 1e-9)
  assert.equal(countsPayment(p, 'EUR'), true)
  const result = computeSettlement(parse(document([rsd])))
  assert.deepEqual(result.debts, [])
  assert.deepEqual(
    result.balancesAfterPayments.map((b) => b.amount),
    [0, 0],
  )
})

test('a payment in RSD with an untagged rate counts too', () => {
  const p = parsedPayment(payment(5000, { currency: 'RSD', rate: 0.0085, rateCurrency: null }))
  assert.ok(Math.abs(paymentInTripCurrency(p, 'EUR') - 42.5) < 1e-9)
})

test('without a rate, with an invalid one, or tagged for another trip currency it counts nowhere', () => {
  for (const p of [
    payment(5000, { currency: 'RSD' }),
    payment(5000, { currency: 'RSD', rate: 0 }),
    payment(5000, { currency: 'RSD', rate: -1 }),
    payment(5000, { currency: 'RSD', rate: 0.0085, rateCurrency: 'USD' }),
  ]) {
    const parsed = parsedPayment(p)
    assert.equal(paymentInTripCurrency(parsed, 'EUR'), null, JSON.stringify(p))
    assert.equal(countsPayment(parsed, 'EUR'), false)
    const [debt] = debtsOf(document([p]))
    assert.ok(Math.abs(debt.amount - 42.37) < 1e-9)
  }
})

test('a pending payment in RSD never counts', () => {
  const p = parsedPayment(payment(4965, { currency: 'RSD', rate: 42.37 / 4965, status: 'pending' }))
  assert.equal(countsPayment(p, 'EUR'), false)
})

test('a hand-edited smaller amount leaves a real remainder', () => {
  const [left] = debtsOf(document([payment(4000, { currency: 'RSD', rate: 42.37 / 4965 })]))
  assert.ok(Math.abs(left.amount - (42.37 - (4000 * 42.37) / 4965)) < 0.005)
  assert.equal(left.amount, 8.24)
})

test('old guest_get_trip: a payment in another currency counts nowhere, as before; trip-currency ones still count', () => {
  const rsd = oldShape(document([payment(4965, { currency: 'RSD', rate: 42.37 / 4965 })]))
  const parsed = parse(rsd)
  assert.equal('exchange_rate' in parsed.settlements[0], false)
  assert.equal(computeSettlement(parsed).debts[0].amount, 42.37)
  assert.deepEqual(debtsOf(oldShape(document([payment(42.37)]))), [])
})

test('old guest_get_trip: an expense with a stored rate and no tag converts with the rate, as before', () => {
  const doc = oldShape(document([], dinner({ amount: 100, currency: 'GBP', rate: 0.8474 })))
  const parsed = parse(doc)
  assert.equal('exchange_rate_currency' in parsed.expenses[0], false)
  assert.equal(computeSettlement(parsed).debts[0].amount, 42.37)
  assert.ok(Math.abs(buildGuestView(parsed).expenses[0].convertedAmount - 84.74) < 1e-9)
})

// L-B, owner decision 2026-12-23: a stored rate that converts to a previous
// trip currency (USD) would need the app's device rate onward. The page has
// none, so the expense is listed with a note and left out of balances and
// debts until a phone re-derives its rate: the guest never sees a wrong amount.
const pending = () =>
  Object.assign(dinner({ amount: 100, currency: 'GBP', rate: 0.8474, rateCurrency: 'USD' }), {
    id: 'e2',
    name: 'Museum',
    payer_id: 'b',
    payer_name: 'Bob',
  })

function withExpenses(expenses, settlements = []) {
  return { ...document(settlements), expenses }
}

test('L-B: an expense with a rate tagged for another trip currency is left out of debts and balances', () => {
  const parsed = parse(withExpenses([dinner(), pending()]))
  const result = computeSettlement(parsed)
  assert.deepEqual(
    result.debts.map((d) => `${d.from}->${d.to} ${d.amount}`),
    ['b->a 42.37'],
  )
  assert.equal(result.ratePendingExpenses, 1)
  const view = buildGuestView(parsed)
  const museum = view.expenses.find((e) => e.id === 'e2')
  assert.equal(museum.counted, false)
  assert.equal(museum.ratePending, true)
  assert.equal(museum.convertedAmount, null)
  // Not one of the unresolved-person expenses: its own note.
  assert.equal(view.uncountedExpenses, 0)
  assert.equal(view.ratePendingExpenses, 1)
})

test('L-B: alone, nobody owes anything, but nobody is shown as settled up', () => {
  const view = buildGuestView(parse(withExpenses([pending()])))
  assert.deepEqual(view.suggestedPayments, [])
  assert.equal(view.ratePendingExpenses, 1)
  assert.deepEqual(
    view.balances.map((b) => `${b.name} ${b.amount} ${b.ratePending}`),
    ['Ana 0 true', 'Bob 0 true'],
  )
})

test('L-B: people of a left-out expense never get exchange-rate drift absorbed', () => {
  // 100 GBP without a rate: 1:1 here, Bob owes 50; 49.80 is drift (0.5%).
  const rateless = dinner({ amount: 100, currency: 'GBP' })
  assert.deepEqual(debtsOf(withExpenses([rateless], [payment(49.8)])), [])
  // The left-out expense may change their balances: 0.20 stays visible.
  const [left] = debtsOf(withExpenses([rateless, pending()], [payment(49.8)]))
  assert.equal(`${left.from}->${left.to} ${left.amount}`, 'b->a 0.2')
})

test('L-B: only people of the left-out expense are marked', () => {
  const people3 = [...people, { id: 'c', name: 'Cy', display_name: null }]
  const doc = { ...withExpenses([dinner(), pending()]), participants: people3 }
  const view = buildGuestView(parse(doc))
  assert.deepEqual(
    view.balances.map((b) => `${b.id} ${b.ratePending}`).sort(),
    ['a true', 'b true', 'c false'],
  )
})

test('L-B: a rate tagged with the trip currency stays fixed (no tolerance)', () => {
  const expense = dinner({ amount: 100, currency: 'GBP', rate: 0.8474, rateCurrency: 'EUR' })
  const [left] = debtsOf(document([payment(42.3)], expense))
  assert.ok(Math.abs(left.amount - 0.07) < 1e-9)
  assert.ok(Math.abs(buildGuestView(parse(document([], expense))).expenses[0].convertedAmount - 84.74) < 1e-9)
})

test('L-B: the page shows the rate notes instead of "settled up" or "nobody owes anything"', () => {
  const read = (...parts) => readFileSync(path.join(root, ...parts), 'utf8')
  const balances = read('components', 'guest', 'balances-section.tsx')
  assert.match(balances, /balance\.ratePending \? texts\.ratePendingPerson : texts\.settled/)
  assert.match(balances, /ratePendingExpenses > 0 && <p[^>]*>\{texts\.ratePending\}/)
  const payments = read('components', 'guest', 'payments-section.tsx')
  assert.match(payments, /ratePending \? texts\.payments\.ratePending : texts\.payments\.none/)
  const expenses = read('components', 'guest', 'expenses-section.tsx')
  assert.match(expenses, /expense\.ratePending \? texts\.expenses\.ratePending : texts\.expenses\.notCounted/)
  const view = read('components', 'guest', 'guest-trip-view.tsx')
  assert.match(view, /ratePendingExpenses=\{view\.ratePendingExpenses\}/)
  assert.match(view, /ratePending=\{view\.ratePendingExpenses > 0\}/)
})

test("F2: an expense rate of 0 or below is no rate (the app's validExchangeRate): 1:1, never pending", () => {
  for (const rate of [0, -1]) {
    const expense = dinner({ amount: 100, currency: 'GBP', rate, rateCurrency: 'USD' })
    const parsed = parse(document([], expense))
    const result = computeSettlement(parsed)
    assert.equal(result.debts[0].amount, 50, `rate ${rate}`)
    assert.equal(result.ratePendingExpenses, 0)
    const view = buildGuestView(parsed)
    assert.equal(view.expenses[0].convertedAmount, null)
    assert.equal(view.expenses[0].ratePending, false)
    assert.equal(view.expenses[0].counted, true)
  }
})

test('F4: while an expense waits for its rate, no suggested payment can be marked paid', () => {
  const view = buildGuestView(parse(withExpenses([dinner(), pending()])))
  assert.equal(view.suggestedPayments.length, 1)
  assert.equal(view.suggestedPayments[0].canMarkPaid, false)
  assert.equal(buildGuestView(parse(withExpenses([dinner()]))).suggestedPayments[0].canMarkPaid, true)
  const payments = readFileSync(path.join(root, 'components', 'guest', 'payments-section.tsx'), 'utf8')
  assert.match(payments, /canWrite && ratePending && payments\.length > 0 && \(/)
  assert.match(payments, /\{texts\.payments\.markPaidAfterRate\}/)
})
