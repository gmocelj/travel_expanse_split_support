// App T123 (edge hunt round 13, C3-NAMES-R13-1/2), ported from the app's
// test/utils/removed_person_debt_mark_paid_test.dart,
// removed_person_label_collision_test.dart and person_labels_removed_test.dart.
// 1. A payment's sides resolve like expense sides and count when both have a
//    balance: a removed person still in an expense has one (their own key).
//    A payment naming someone with no balance stays ignored (T50).
// 2. A person who is not a current participant gets a label that never equals
//    a current participant's name or label ("Ana (2) (2)"); two removed people
//    with one name key are numbered in name order.
// Participants are listed in guest_get_trip's order (the app's label order).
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

function payment(id, from, to, amount) {
  return {
    id,
    from_person_id: from,
    to_person_id: to,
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

const debtsOf = (debts) => debts.map((debt) => `${debt.from} -> ${debt.to} ${debt.amount}`)

// Carl (id carl) was removed; a dinner Marko paid for Carl and himself still
// names him: the Debts tab lists "Carl owes Marko 30".
const bobAndMarko = [person('b', 'Bob'), person('m', 'Marko')]
const dinner = expense('e', ['Marko', 'm'], [
  ['Carl', 'carl'],
  ['Marko', 'm'],
])

test('a removed person still in an expense owes their share', () => {
  const view = buildGuestView(documentOf(bobAndMarko, [dinner]))
  assert.deepEqual(
    view.suggestedPayments.map((p) => `${p.fromName} -> ${p.toName} ${p.amount}`),
    ['Carl -> Marko 30'],
  )
})

test('a payment by the removed person closes their debt (C3-NAMES-R13-1)', () => {
  const result = computeSettlement(documentOf(bobAndMarko, [dinner], [payment('s1', 'carl', 'm', 30)]))
  assert.deepEqual(debtsOf(result.debts), [])
  assert.deepEqual(debtsOf(result.debtsBeforePayments), ['Carl -> m 30'])
})

test('a payment to the removed person counts against their balance too', () => {
  // Carl paid for Marko: Marko owes the removed Carl, and pays him.
  const lunch = expense('e', ['Carl', 'carl'], [
    ['Carl', 'carl'],
    ['Marko', 'm'],
  ])
  const result = computeSettlement(documentOf(bobAndMarko, [lunch], [payment('s1', 'm', 'carl', 30)]))
  assert.deepEqual(debtsOf(result.debts), [])
})

test('a payment naming someone without a balance is still ignored (T50)', () => {
  const result = computeSettlement(documentOf(bobAndMarko, [dinner], [payment('s1', 'zed', 'm', 30)]))
  assert.deepEqual(debtsOf(result.debts), ['Carl -> m 30'])
})

// "Ana (2)" (id old) was removed; Ana (a1) and a second Ana (a2, labelled
// "Ana (2)") are current. Both "Ana (2)" people owe Marko 30.
const anas = [person('a1', 'Ana'), person('m', 'Marko'), person('a2', 'Ana')]
const anaExpenses = [
  expense('e1', ['Marko', 'm'], [
    ['Ana (2)', 'old'],
    ['Marko', 'm'],
  ]),
  expense('e2', ['Marko', 'm'], [
    ['Ana', 'a2'],
    ['Marko', 'm'],
  ]),
]

test('two different debtors never get the same label (C3-NAMES-R13-2)', () => {
  const view = buildGuestView(documentOf(anas, anaExpenses))
  const labels = view.suggestedPayments.map((p) => `${p.fromId}=${p.fromName}`).sort()
  assert.deepEqual(labels, ['Ana (2)=Ana (2) (2)', 'a2=Ana (2)'])
})

test('a removed payer is labelled like the app expense list: numbered when taken', () => {
  const paidByRemoved = expense('e3', ['Ana (2)', 'old'], [
    ['Ana (2)', 'old'],
    ['Marko', 'm'],
  ])
  const view = buildGuestView(documentOf(anas, [paidByRemoved]))
  assert.equal(view.expenses[0].payerName, 'Ana (2) (2)')
})

test('two removed people with one name key but different names are kept apart, in name order', () => {
  const rows = [
    expense('e1', ['Marko', 'm'], [
      ['bob', 'x1'],
      ['Marko', 'm'],
    ]),
    expense('e2', ['Marko', 'm'], [
      ['Bob', 'x2'],
      ['Marko', 'm'],
    ]),
  ]
  const view = buildGuestView(documentOf([person('a1', 'Ana'), person('m', 'Marko')], rows))
  const labels = view.suggestedPayments.map((p) => `${p.fromId}=${p.fromName}`).sort()
  // Keyed by the stored names (T158), labelled in key order: "Bob" < "bob".
  assert.deepEqual(labels, ['Bob=Bob', 'bob=bob (2)'])
})

test('a removed name that is free keeps its stored name', () => {
  const view = buildGuestView(documentOf(bobAndMarko, [dinner]))
  assert.equal(view.suggestedPayments[0].fromName, 'Carl')
})

test('a removed debtor is ordered by the stored name, as the app keys them', () => {
  // Equal debts: the debtor whose name comes first pays first (T50). The app
  // and the page (T158) key the removed Aaron by his stored name.
  const rows = [
    expense('e1', ['Marko', 'm'], [
      ['Aaron', 'x9'],
      ['Marko', 'm'],
    ]),
    expense('e2', ['Marko', 'm'], [
      ['Zed', 'z'],
      ['Marko', 'm'],
    ]),
  ]
  const result = computeSettlement(documentOf([person('m', 'Marko'), person('z', 'Zed')], rows))
  assert.deepEqual(debtsOf(result.debts), ['Aaron -> m 30', 'z -> m 30'])
})
