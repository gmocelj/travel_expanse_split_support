// App T130 (T126-F1): guest_get_trip sends a payment's stored side names
// (from_person / to_person, app migration 20261228130000). The app records a
// payment of a removed person's name-keyed debt with the name only (no id,
// app T123) and keys that person by the stored name; the page keys them by
// the id their expense rows carry. A side resolves like the app's keyOf(name,
// id); a name the app reads as a removed person is matched to the removed
// key(s) whose rows store exactly that name. An older server sends ids only:
// then nothing changes (a side without an id is dropped, as before).
// Expected debts follow the app's computation for the same rows (Carl -60 as
// one key in the app is c1 -30 and c2 -30 here; the sums agree).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'

const person = (id, name) => ({ id, name, display_name: null })

function expense(id, payer, people, amount = 60) {
  return {
    id,
    name: `Dinner ${id}`,
    amount,
    currency_code: 'EUR',
    exchange_rate: null,
    exchange_rate_currency: null,
    payer_id: payer[1],
    payer_name: payer[0],
    participant_ids: people.map(([, pid]) => pid),
    participant_names: people.map(([name]) => name),
    split_type: 'equal',
    split_details: null,
    category: null,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    via_guest: false,
  }
}

/** [from] and [to] are [name, id]; a name of undefined is an older server's answer. */
function payment(id, from, to, amount) {
  return {
    id,
    from_person_id: from[1],
    to_person_id: to[1],
    ...(from[0] === undefined ? {} : { from_person: from[0] }),
    ...(to[0] === undefined ? {} : { to_person: to[0] }),
    amount,
    currency_code: 'EUR',
    payment_date: Date.parse('2026-12-02T10:00:00Z'),
    created_at: '2026-12-02T10:00:00Z',
    via_guest: false,
  }
}

function documentOf(participants, expenses, settlements = []) {
  const parsed = parseGuestTrip({
    trip: { name: 'Trip', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants,
    expenses,
    settlements,
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  })
  assert.ok(parsed, 'valid guest_get_trip document')
  return parsed
}

const debtsOf = (data) => computeSettlement(data).debts.map((debt) => `${debt.from} -> ${debt.to} ${debt.amount}`)

// Carl (id carl) was removed; a dinner Marko paid for Carl and himself still
// names him: "Carl owes Marko 30" (app T123 test removed_person_debt_mark_paid).
const bobAndMarko = [person('b', 'Bob'), person('m', 'Marko')]
const dinner = expense('e', ['Marko', 'm'], [
  ['Carl', 'carl'],
  ['Marko', 'm'],
])

test('the app Mark as Paid of a removed person by name closes the debt (T126-F1)', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', ['Carl', null], ['Marko', 'm'], 30)])
  assert.equal(data.settlements.length, 1, 'a side without an id is kept when it has a name')
  assert.equal(data.settlements[0].from_person, 'Carl')
  assert.equal(data.settlements[0].from_person_id, null)
  assert.deepEqual(debtsOf(data), [])
  assert.deepEqual(buildGuestView(data).suggestedPayments, [])
})

test('a payment to the removed person by name counts against their balance', () => {
  const lunch = expense('e', ['Carl', 'carl'], [
    ['Carl', 'carl'],
    ['Marko', 'm'],
  ])
  const data = documentOf(bobAndMarko, [lunch], [payment('s1', ['Marko', 'm'], ['Carl', null], 30)])
  assert.deepEqual(debtsOf(data), [])
})

test('an older server (ids only) behaves as before: the id-less side is dropped', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', [undefined, null], [undefined, 'm'], 30)])
  assert.equal(data.settlements.length, 0)
  assert.deepEqual(debtsOf(data), ['carl -> m 30'])
})

test('an older server: payments with both ids still count', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', [undefined, 'carl'], [undefined, 'm'], 30)])
  assert.deepEqual(debtsOf(data), [])
})

test('a side with neither an id nor a name is dropped', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', ['  ', null], ['Marko', 'm'], 30)])
  assert.equal(data.settlements.length, 0)
})

test('a name nobody with a balance has stays ignored (T50)', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', ['Zed', null], ['Marko', 'm'], 30)])
  assert.deepEqual(debtsOf(data), ['carl -> m 30'])
})

test('the name is matched exactly, like the app (no trimming or case folding)', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', ['CARL', null], ['Marko', 'm'], 30)])
  assert.deepEqual(debtsOf(data), ['carl -> m 30'])
})

test('a removed id no expense carries, next to the removed name, is read by the name (app keyOf)', () => {
  const data = documentOf(bobAndMarko, [dinner], [payment('s1', ['Carl', 'gone'], ['Marko', 'm'], 30)])
  assert.deepEqual(debtsOf(data), [])
})

test('a current participant named on a side without an id resolves to them', () => {
  const shared = expense('e2', ['Marko', 'm'], [
    ['Bob', 'b'],
    ['Marko', 'm'],
  ])
  const data = documentOf(bobAndMarko, [shared], [payment('s1', ['Bob', null], ['Marko', 'm'], 30)])
  assert.deepEqual(debtsOf(data), [])
})

test("a current participant's stale id next to another participant's name is read by the name (app T48 B3)", () => {
  const people = [person('a', 'Ana'), person('b', 'Bob'), person('m', 'Marko')]
  const shared = expense('e', ['Marko', 'm'], [
    ['Ana', 'a'],
    ['Bob', 'b'],
    ['Marko', 'm'],
  ])
  const data = documentOf(people, [shared], [payment('s1', ['Ana', 'b'], ['Marko', 'm'], 20)])
  assert.deepEqual(debtsOf(data), ['b -> m 20'])
})

// Two removed people both stored as "Carl" (c1, c2), each in their own
// dinner: the app keys them as one "Carl" owing 60; here c1 and c2 owe 30
// each. A payment by "Carl" is spread over them in id order.
const twoCarls = [
  expense('e1', ['Marko', 'm'], [
    ['Carl', 'c1'],
    ['Marko', 'm'],
  ]),
  expense('e2', ['Marko', 'm'], [
    ['Carl', 'c2'],
    ['Marko', 'm'],
  ]),
]

test('two removed people with one stored name: a full payment by the name closes both', () => {
  const data = documentOf(bobAndMarko, twoCarls, [payment('s1', ['Carl', null], ['Marko', 'm'], 60)])
  assert.deepEqual(debtsOf(data), [])
})

test('two removed people with one stored name: a part payment leaves what the app leaves', () => {
  // App: "Carl" owes 60, pays 40, owes 20. Here: c1 is paid first (30), c2 owes 20.
  const data = documentOf(bobAndMarko, twoCarls, [payment('s1', ['Carl', null], ['Marko', 'm'], 40)])
  assert.deepEqual(debtsOf(data), ['c2 -> m 20'])
})
