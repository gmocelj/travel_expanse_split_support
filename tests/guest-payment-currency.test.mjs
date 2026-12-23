// App T64 (payments in another currency with a stored rate) and T62 L-A/L-B,
// ported from the app's test/utils/travel_utils_settlement_currency_test.dart
// with the same numbers: Ana paid 84.74 € for Ana and Bob, Bob owes 42.37 €.
// Both shapes of guest_get_trip are covered: after migration 20261220130000
// (settlements[].exchange_rate / exchange_rate_currency,
// expenses[].exchange_rate_currency) and before it (none of them).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { computeSettlement, countsPayment, paymentInTripCurrency } from '../lib/guest/settlement.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'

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

// L-B: a stored rate that converts to a previous trip currency (USD) needs the
// app's device rate onward; the page has none, so it counts 1:1 (the app's
// fallback without a rate) and is rate exposure: a payment close to the debt
// is drift, not a debt.
test('L-B: an expense with a rate tagged for another trip currency counts 1:1 and is rate exposure', () => {
  const expense = dinner({ amount: 100, currency: 'GBP', rate: 0.8474, rateCurrency: 'USD' })
  const parsed = parse(document([], expense))
  assert.equal(computeSettlement(parsed).debts[0].amount, 50)
  assert.equal(buildGuestView(parsed).expenses[0].convertedAmount, null)
  // 49.80 of 50: within 0.5% of Bob's rate-dependent balance.
  assert.deepEqual(debtsOf(document([payment(49.8)], expense)), [])
})

test('L-B: a rate tagged with the trip currency stays fixed (no tolerance)', () => {
  const expense = dinner({ amount: 100, currency: 'GBP', rate: 0.8474, rateCurrency: 'EUR' })
  const [left] = debtsOf(document([payment(42.3)], expense))
  assert.ok(Math.abs(left.amount - 0.07) < 1e-9)
  assert.ok(Math.abs(buildGuestView(parse(document([], expense))).expenses[0].convertedAmount - 84.74) < 1e-9)
})
