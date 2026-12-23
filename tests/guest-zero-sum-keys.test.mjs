// App T66b (balances sum to zero when two positions of an expense row resolve
// to the same person key), ported from the app's
// test/utils/zero_sum_person_keys_test.dart with the same numbers. The
// participants are listed in the order guest_get_trip sends them (created_at,
// then id), which is the app's label order: Bob (500), the older Ana a1
// (1000), the younger Ana a2 (2000).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { computeSettlement } from '../lib/guest/settlement.ts'

const bob = { id: 'b', name: 'Bob', display_name: null }
const ana1 = { id: 'a1', name: 'Ana', display_name: null }
const ana2 = { id: 'a2', name: 'Ana', display_name: null }
const people = [bob, ana1, ana2]
// One Ana only: ["Ana", "Ana", "Bob"] cannot be spread.
const oneAna = [bob, ana1]

function row(names, ids, { splitType = 'equal', splitDetails = null, amount = 100 } = {}) {
  return {
    id: 'e1',
    name: 'e1',
    amount,
    currency_code: 'EUR',
    exchange_rate: null,
    exchange_rate_currency: null,
    payer_id: 'b',
    participant_ids: ids,
    payer_name: 'Bob',
    participant_names: names,
    split_type: splitType,
    split_details: splitDetails,
    category: null,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    via_guest: false,
  }
}

function compute(expenses, participants = people, settlements = []) {
  const parsed = parseGuestTrip({
    trip: { name: 'Trip', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants,
    expenses,
    settlements,
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  })
  assert.ok(parsed, 'valid guest_get_trip document')
  return computeSettlement(parsed)
}

const sumOf = (result) => result.balances.reduce((sum, balance) => sum + balance.amount, 0)
const debtsOf = (debts) => debts.map((debt) => `${debt.from} -> ${debt.to} ${debt.amount}`)

test('paired row, removed id x next to a1: each Ana owes 50, sum 0', () => {
  const result = compute([row(['Ana', 'Ana'], ['x', 'a1'])])
  assert.ok(Math.abs(sumOf(result)) < 1e-9)
  assert.deepEqual(debtsOf(result.debts), ['a1 -> b 50', 'a2 -> b 50'])
})

test('paired row, stale id b (Bob) next to a1: each Ana owes 50, sum 0', () => {
  const result = compute([row(['Ana', 'Ana'], ['b', 'a1'])])
  assert.ok(Math.abs(sumOf(result)) < 1e-9)
  assert.deepEqual(debtsOf(result.debts), ['a1 -> b 50', 'a2 -> b 50'])
})

test('a2 pays Bob her 50: only a1 still owes (no overpayment)', () => {
  const payment = {
    id: 'p1',
    from_person_id: 'a2',
    to_person_id: 'b',
    amount: 50,
    currency_code: 'EUR',
    payment_date: '2026-12-02T00:00:00Z',
    status: 'completed',
    original_debt_amount: 50,
    exchange_rate: null,
    exchange_rate_currency: null,
    created_at: '2026-12-02T00:00:00Z',
    via_guest: false,
  }
  const result = compute([row(['Ana', 'Ana'], ['x', 'a1'])], people, [payment])
  assert.deepEqual(debtsOf(result.debts), ['a1 -> b 50'])
})

const modes = [
  ['equal', null],
  ['exact', JSON.stringify({ Ana: 60, Bob: 40 })],
  ['percentage', JSON.stringify({ Ana: 60, Bob: 40 })],
  ['shares', JSON.stringify({ Ana: 2, Bob: 1 })],
  ['shares', JSON.stringify({ Ana: 0, Bob: 0 })],
  ['exact', JSON.stringify({ Zoe: 100 })],
  ['exact', '{not json'],
  ['custom-unknown', null],
]

for (const [mode, details] of modes) {
  const repeated = () =>
    row(['Ana', 'Ana', 'Bob'], ['x', 'a1', 'b'], { splitType: mode, splitDetails: details, amount: 90 })

  test(`${mode} ${details}, spreadable (two Anas): sum 0`, () => {
    assert.ok(Math.abs(sumOf(compute([repeated()]))) < 1e-9)
  })

  test(`${mode} ${details}, not spreadable (one Ana): sum 0`, () => {
    assert.ok(Math.abs(sumOf(compute([repeated()], oneAna))) < 1e-9)
  })
}

test('a removed person named twice (pinned with ""): sum 0', () => {
  const ghost = row(['Ghost', 'Ghost', 'Bob'], ['', '', 'b'], { amount: 90 })
  assert.ok(Math.abs(sumOf(compute([ghost]))) < 1e-9)
})

test('one Ana named twice: she is in the expense once', () => {
  const result = compute([row(['Ana', 'Ana', 'Bob'], ['x', 'a1', 'b'], { amount: 90 })], oneAna)
  assert.deepEqual(debtsOf(result.debts), ['a1 -> b 45'])
})
