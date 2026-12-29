// App T158 (owner decision D7): the guest page keys a removed person like the
// app, by the name their rows store (`_PersonKeyResolver.keyOf`: an id that is
// no current participant's falls back to the stored name). Remove Carl,
// restore him (app T117: a new id), remove him again: rows hold two removed
// ids named "Carl", and the app shows one Carl with one debt. The app's
// fixtures for this case are in tests/fixtures/settlements/
// two_removed_people_with_one_name_*.json; the labels below are the ones the
// app's PersonLabels gives for the same rows.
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

/** [from] and [to] are [name, id]. */
function payment(id, from, to, amount) {
  return {
    id,
    from_person_id: from[1],
    to_person_id: to[1],
    from_person: from[0],
    to_person: to[0],
    amount,
    currency_code: 'EUR',
    payment_date: Date.parse('2026-12-02T10:00:00Z'),
    created_at: '2026-12-02T10:00:00Z',
    via_guest: false,
  }
}

function documentOf(participants, expenses, settlements = [], deleted = []) {
  const parsed = parseGuestTrip({
    trip: { name: 'Trip', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants,
    expenses,
    settlements,
    deleted_expenses: deleted,
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  })
  assert.ok(parsed, 'valid guest_get_trip document')
  return parsed
}

const debtsOf = (debts) => debts.map((debt) => `${debt.from} -> ${debt.to} ${debt.amount}`)
const linesOf = (view) => view.suggestedPayments.map((p) => `${p.fromName} -> ${p.toName} ${p.amount}`)

const bobAndMarko = [person('b', 'Bob'), person('m', 'Marko')]
// Carl's first id (c1) before the restore, his second (c2) after it.
const carlTwice = [
  expense('e1', ['Marko', 'm'], [
    ['Carl', 'c1'],
    ['Marko', 'm'],
  ]),
  expense('e2', ['Marko', 'm'], [
    ['Carl', 'c2'],
    ['Marko', 'm'],
  ]),
]

test('remove, restore, remove again: one Carl with one debt, as in the app', () => {
  const data = documentOf(bobAndMarko, carlTwice)
  assert.deepEqual(debtsOf(computeSettlement(data).debts), ['Carl -> m 60'])
  assert.deepEqual(linesOf(buildGuestView(data)), ['Carl -> Marko 60'])
})

test('a payment by the name closes the one debt; a part payment leaves the rest', () => {
  const full = documentOf(bobAndMarko, carlTwice, [payment('s1', ['Carl', null], ['Marko', 'm'], 60)])
  assert.deepEqual(debtsOf(computeSettlement(full).debts), [])
  const part = documentOf(bobAndMarko, carlTwice, [payment('s1', ['Carl', null], ['Marko', 'm'], 40)])
  assert.deepEqual(debtsOf(computeSettlement(part).debts), ['Carl -> m 20'])
})

test("a payment with either removed id counts against Carl's one balance", () => {
  const data = documentOf(bobAndMarko, carlTwice, [
    payment('s1', ['Carl', 'c1'], ['Marko', 'm'], 25),
    payment('s2', ['Carl', 'c2'], ['Marko', 'm'], 25),
  ])
  assert.deepEqual(debtsOf(computeSettlement(data).debts), ['Carl -> m 10'])
})

test('restored again (a current Carl): the rows of both removed ids are his', () => {
  const data = documentOf([...bobAndMarko, person('c3', 'Carl')], carlTwice)
  assert.deepEqual(debtsOf(computeSettlement(data).debts), ['c3 -> m 60'])
  assert.deepEqual(linesOf(buildGuestView(data)), ['Carl -> Marko 60'])
})

test('no mark-paid button for the removed Carl (the server records payments between participants)', () => {
  const [line] = buildGuestView(documentOf(bobAndMarko, carlTwice)).suggestedPayments
  assert.equal(line.canMarkPaid, false)
})

test('an older server (payment ids only): a removed id is read by the name its rows store', () => {
  const settlement = { ...payment('s1', ['Carl', 'c1'], ['Marko', 'm'], 60) }
  delete settlement.from_person
  delete settlement.to_person
  const data = documentOf(bobAndMarko, carlTwice, [settlement])
  assert.deepEqual(debtsOf(computeSettlement(data).debts), [])
})

// Carl (c1) paid 20 EUR for himself and Marko; Marko paid 100 USD (no stored
// rate: it drifts) for Carl (c2) and himself. Carl, by name, pays back 39.90:
// 0.10 is left, within 0.5% of the 50 that drifts, so it is absorbed.
const drifting = [
  expense(
    'e1',
    ['Carl', 'c1'],
    [
      ['Carl', 'c1'],
      ['Marko', 'm'],
    ],
    20,
  ),
  {
    ...expense(
      'e2',
      ['Marko', 'm'],
      [
        ['Carl', 'c2'],
        ['Marko', 'm'],
      ],
      100,
    ),
    currency_code: 'USD',
  },
]
const paidBack = [payment('s1', ['Carl', null], ['Marko', 'm'], 39.9)]

test('rate drift after a payment by the name is absorbed for the one Carl', () => {
  assert.deepEqual(debtsOf(computeSettlement(documentOf(bobAndMarko, drifting, paidBack, [])).debts), [])
})

test("a deletion after the payment naming a removed id is a change for that name (the app's deleted row stores it)", () => {
  const deleted = [{ id: 'gone', payer_id: 'c1', participant_ids: ['c1', 'm'], updated_at: '2026-12-03T10:00:00Z' }]
  const data = documentOf(bobAndMarko, drifting, paidBack, deleted)
  assert.deepEqual(debtsOf(computeSettlement(data).debts), ['Carl -> m 0.1'])
})

// Labels (app PersonLabels for the same rows): removed people are labelled in
// key order (the stored name), numbered when a current participant's name or
// label, or an earlier removed person's label, has that name key.
const anas = [person('a1', 'Ana'), person('m', 'Marko'), person('a2', 'Ana')]

test('two removed ids stored as a current label are one person with one numbered label', () => {
  const rows = [
    expense('e1', ['Marko', 'm'], [
      ['Ana (2)', 'old1'],
      ['Marko', 'm'],
    ]),
    expense('e2', ['Marko', 'm'], [
      ['Ana (2)', 'old2'],
      ['Marko', 'm'],
    ]),
    expense('e3', ['Marko', 'm'], [
      ['Ana', 'a2'],
      ['Marko', 'm'],
    ]),
  ]
  const view = buildGuestView(documentOf(anas, rows))
  const labels = view.suggestedPayments.map((p) => `${p.fromId}=${p.fromName} ${p.amount}`).sort()
  assert.deepEqual(labels, ['Ana (2)=Ana (2) (2) 60', 'a2=Ana (2) 30'])
})

test('removed names that differ only in case stay two people, labelled as in the app', () => {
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
  const view = buildGuestView(documentOf(anas, rows))
  const labels = view.suggestedPayments.map((p) => `${p.fromId}=${p.fromName}`).sort()
  assert.deepEqual(labels, ['Bob=Bob', 'bob=bob (2)'])
})

test('a row whose names and ids differ in length lends no stored name to an id', () => {
  // e2 stores one name for two ids, so "Carl" cannot be paired with zz: an
  // ids-only payment (older server) from zz is no one with a balance.
  const rows = [
    carlTwice[0],
    { ...expense('e2', ['Marko', 'm'], [['Carl', 'zz']]), participant_ids: ['zz', 'm'] },
  ]
  const settlement = { ...payment('s1', ['Carl', 'zz'], ['Marko', 'm'], 30) }
  delete settlement.from_person
  delete settlement.to_person
  const withPayment = computeSettlement(documentOf(bobAndMarko, rows, [settlement])).debts
  const without = computeSettlement(documentOf(bobAndMarko, rows)).debts
  assert.deepEqual(debtsOf(withPayment), debtsOf(without))
})

test('a fallback label is remembered, so two people without a balance never share one (app T127)', () => {
  // Two payers with no name and no balance (zero-amount expenses): their keys
  // are the ids "Ana" and "Ana (2)". The first takes "Ana (2)" (Ana is a
  // current name), so the second must get "Ana (2) (2)", as in the app.
  const zero = (id, payerId, createdAt) => ({
    ...expense(id, ['', payerId], [['Marko', 'm']], 0),
    created_at: createdAt,
    updated_at: createdAt,
  })
  const rows = [zero('e1', 'Ana', '2026-12-02T10:00:00Z'), zero('e2', 'Ana (2)', '2026-12-01T10:00:00Z')]
  const view = buildGuestView(documentOf([person('a1', 'Ana'), person('m', 'Marko')], rows))
  assert.deepEqual(
    view.expenses.map((e) => e.payerName),
    ['Ana (2)', 'Ana (2) (2)'],
  )
})
