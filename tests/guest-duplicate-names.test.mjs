// App T66 (duplicate display names "Ana (2)", guest_get_trip G1/G2 after
// migration 20261220125000), ported from the app's
// test/utils/person_labels_test.dart, test/utils/duplicate_name_labels_test.dart
// and test/utils/duplicate_name_rename_test.dart with the same numbers. The
// participants are listed in the order guest_get_trip sends them (created_at
// to the ms, then id), which is the app's label order.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { personLabels, personNameKey } from '../lib/guest/person-keys.ts'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'

const labelsOf = (people) => Object.fromEntries(personLabels(people))

test('labels: without duplicates every label is the name', () => {
  assert.deepEqual(
    labelsOf([
      { id: 'b', name: 'Bob' },
      { id: 'a', name: 'Ana' },
    ]),
    { a: 'Ana', b: 'Bob' },
  )
})

test('labels: the first in server order keeps the name, the next get (2), (3)', () => {
  assert.deepEqual(
    labelsOf([
      { id: 'y', name: 'Ana' },
      { id: 'z', name: 'Ana' },
      { id: 'x', name: 'Ana' },
    ]),
    { y: 'Ana', z: 'Ana (2)', x: 'Ana (3)' },
  )
})

test('labels: names equal by the name key are one group (case, spaces, NFC)', () => {
  assert.deepEqual(
    labelsOf([
      { id: '1', name: 'Ana' },
      { id: '2', name: 'ana ' },
      { id: '3', name: 'Jos\u00e9' },
      { id: '4', name: 'Jose\u0301' },
    ]),
    { 1: 'Ana', 2: 'ana (2)', 3: 'Jos\u00e9', 4: 'Jose\u0301 (2)' },
  )
})

test('labels: the name key trims like Dart (U+0085) and lowers U+0130 like Dart', () => {
  assert.equal(personNameKey('\u0085Ana\u0085'), 'ana')
  assert.equal(personNameKey('\u0130rem'), personNameKey('Irem'))
  assert.deepEqual(
    labelsOf([
      { id: '1', name: 'Irem' },
      { id: '2', name: '\u0130rem' },
    ]),
    { 1: 'Irem', 2: '\u0130rem (2)' },
  )
})

test('labels: participants without a name get no label', () => {
  assert.deepEqual(labelsOf([{ id: 'a', name: '  ' }]), {})
})

test("labels: a label never equals another participant's name", () => {
  assert.deepEqual(
    labelsOf([
      { id: '1', name: 'Ana' },
      { id: '2', name: 'Ana' },
      { id: '3', name: 'Ana (2)' },
    ]),
    { 1: 'Ana', 2: 'Ana (3)', 3: 'Ana (2)' },
  )
})

function expense(id, amount, payer, payerId, names, ids, extra = {}) {
  return {
    id,
    name: id,
    amount,
    currency_code: 'EUR',
    exchange_rate: null,
    exchange_rate_currency: null,
    payer_id: payerId,
    participant_ids: ids,
    payer_name: payer,
    participant_names: names,
    split_type: 'equal',
    split_details: null,
    category: null,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    via_guest: false,
    ...extra,
  }
}

function document(participants, expenses, settlements = []) {
  return {
    trip: { name: 'Trip', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants,
    expenses,
    settlements,
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  }
}

function viewOf(doc) {
  const parsed = parseGuestTrip(doc)
  assert.ok(parsed, 'valid guest_get_trip document')
  return buildGuestView(parsed)
}

const lines = (view) => view.suggestedPayments.map((p) => `${p.fromName} -> ${p.toName} ${p.amount}`)
const byId = (doc) => {
  const parsed = parseGuestTrip(doc)
  assert.ok(parsed)
  return computeSettlement(parsed)
    .debts.map((d) => `${d.from}->${d.to} ${d.amount.toFixed(2)}`)
    .sort()
}

// duplicate_name_labels_test.dart: the older Ana (a1) paid 100 for both.
const twoAnas = [
  { id: 'a1', name: 'Ana', display_name: null },
  { id: 'a2', name: 'Ana', display_name: null },
]
const dinner = expense('e1', 100, 'Ana', 'a1', ['Ana', 'Ana'], ['a1', 'a2'])
const partPayment = {
  id: 'p1',
  from_person_id: 'a2',
  to_person_id: 'a1',
  amount: 20,
  currency_code: 'EUR',
  payment_date: '2026-12-02T00:00:00Z',
  status: 'completed',
  original_debt_amount: 50,
  exchange_rate: null,
  exchange_rate_currency: null,
  created_at: '2026-12-02T00:00:00Z',
  via_guest: false,
}

test('two Anas: the debt reads "Ana (2) -> Ana 50"; the payment form keeps the ids', () => {
  const view = viewOf(document(twoAnas, [dinner]))
  assert.deepEqual(lines(view), ['Ana (2) -> Ana 50'])
  const [debt] = view.suggestedPayments
  assert.equal(`${debt.fromId}->${debt.toId}`, 'a2->a1')
  assert.equal(debt.canMarkPaid, true)
  assert.deepEqual(
    view.balances.map((b) => `${b.name} ${b.amount}`),
    ['Ana 50', 'Ana (2) -50'],
  )
  assert.deepEqual(
    view.participants.map((p) => `${p.id}=${p.name}`),
    ['a1=Ana', 'a2=Ana (2)'],
  )
  assert.equal(view.expenses[0].payerName, 'Ana')
})

test('two Anas: after a part payment of 20 the labels stay, 30 is left', () => {
  const view = viewOf(document(twoAnas, [dinner], [partPayment]))
  assert.deepEqual(lines(view), ['Ana (2) -> Ana 30'])
})

test('an expense paid by the younger Ana is labelled "Ana (2)"', () => {
  const view = viewOf(document(twoAnas, [expense('e2', 10, 'Ana', 'a2', ['Ana', 'Ana'], ['a1', 'a2'])]))
  assert.equal(view.expenses[0].payerName, 'Ana (2)')
})

// The verifier finding: an old row without ids names "Ana" twice. The app
// gives the occurrences to the Anas in label order; guest_get_trip resolves
// both names to the first Ana's id, so the site spreads them the same way.
const trio = [{ id: 'b', name: 'Bob', display_name: null }, ...twoAnas]

test('an id-less row naming two Anas charges each her share; 90 sums to the cent', () => {
  const oldRow = expense('e-old', 90, 'Bob', 'b', ['Ana', 'Ana', 'Bob'], ['a1', 'a1', 'b'])
  const view = viewOf(document(trio, [oldRow]))
  assert.deepEqual(lines(view), ['Ana -> Bob 30', 'Ana (2) -> Bob 30'])
  const total = view.balances.reduce((sum, b) => sum + b.amount, 0)
  assert.equal(Math.round(total * 100), 0)
})

test('more occurrences than people: that person is in the expense once (app T66b)', () => {
  const people = [
    { id: 'b', name: 'Bob' },
    { id: 'a1', name: 'Ana' },
  ]
  const oldRow = expense('e-old', 90, 'Bob', 'b', ['Ana', 'Ana', 'Bob'], ['a1', 'a1', 'b'])
  // As in the app: split by distinct keys, Ana carries half and the sum is zero.
  assert.deepEqual(byId(document(people, [oldRow])), ['a1->b 45.00'])
})

// H2: a name without id goes to the older Ana (the server resolves it to the
// oldest participant with that name, the first in label order).
test('a payer "Ana" without id is the older Ana: Bob owes her 45', () => {
  const row = expense('e', 90, 'Ana', 'a1', ['Ana', 'Bob'], ['a1', 'b'])
  const view = viewOf(document(trio, [row]))
  assert.deepEqual(
    view.suggestedPayments.map((p) => `${p.fromName}[${p.fromId}]->${p.toName}[${p.toId}] ${p.amount}`),
    ['Bob[b]->Ana[a1] 45'],
  )
  assert.equal(view.expenses[0].payerName, 'Ana')
})

// duplicate_name_rename_test.dart, verifier G1: a pinned row with '' at the
// position of someone who is no participant ("Ghost"). The app counts Ghost
// by name; so does the site now.
for (const renamed of ['a1', 'a2']) {
  test(`a pinned row with "" for a non-participant: after renaming ${renamed} every debt stays`, () => {
    const people = trio.map((p) => (p.id === renamed ? { ...p, name: 'Anna' } : p))
    const names = ['a1', 'a2'].map((id) => (id === renamed ? 'Anna' : 'Ana'))
    const row = expense('e', 90, 'Bob', 'b', [...names, 'Ghost'], ['a1', 'a2', ''])
    const doc = document(people, [row])
    assert.deepEqual(byId(doc), ['Ghost->b 30.00', 'a1->b 30.00', 'a2->b 30.00'])

    const view = viewOf(doc)
    assert.equal(view.uncountedExpenses, 0)
    assert.equal(view.expenses[0].counted, true)
    const ghost = view.suggestedPayments.find((p) => p.fromId === 'Ghost')
    assert.ok(ghost)
    assert.equal(ghost.fromName, 'Ghost')
    assert.equal(ghost.toName, 'Bob')
    // The server records payments between participants only.
    assert.equal(ghost.canMarkPaid, false)
    assert.ok(view.suggestedPayments.filter((p) => p.fromId !== 'Ghost').every((p) => p.canMarkPaid))
  })
}

test('the same row before pinning (the server sends null for Ghost) stays listed and not counted', () => {
  const row = expense('e', 90, 'Bob', 'b', ['Ana', 'Ana', 'Ghost'], ['a1', 'a1', null])
  const view = viewOf(document(trio, [row]))
  assert.equal(view.uncountedExpenses, 1)
  assert.deepEqual(view.suggestedPayments, [])
})

// G2: the in-trip name is shown (Q-D2) and a row's display name still
// matches its person (the app's ParticipantRowMatcher).
test('a stale payer id next to a display name goes to the person with that display name', () => {
  const people = [
    { id: 'm', name: 'Marko', display_name: 'Marko M' },
    { id: 'b', name: 'Bob', display_name: null },
  ]
  // A guest row stores the display name; its payer_id is stale (Bob's).
  const row = expense('e', 100, 'Marko M', 'b', ['Marko M', 'Bob'], ['m', 'b'])
  const view = viewOf(document(people, [row]))
  assert.deepEqual(lines(view), ['Bob -> Marko 50'])
  assert.equal(view.expenses[0].payerName, 'Marko')
})

test('old guest_get_trip (before 20261220125000): name is the display name, no display_name, same money', () => {
  const people = [
    { id: 'm', name: 'Marko M' },
    { id: 'b', name: 'Bob' },
  ]
  const row = expense('e', 100, 'Marko M', 'm', ['Marko M', 'Bob'], ['m', 'b'])
  delete row.exchange_rate_currency
  const doc = document(people, [row])
  const parsed = parseGuestTrip(doc)
  assert.ok(parsed)
  assert.equal('display_name' in parsed.participants[0], false)
  const view = buildGuestView(parsed)
  assert.deepEqual(lines(view), ['Bob -> Marko M 50'])
  assert.equal(view.expenses[0].payerName, 'Marko M')
})

test('new guest_get_trip: the in-trip name is shown, the display name is kept for matching', () => {
  const parsed = parseGuestTrip(document([{ id: 'm', name: 'Marko', display_name: 'Marko M' }], []))
  assert.ok(parsed)
  assert.deepEqual(parsed.participants, [{ id: 'm', name: 'Marko', display_name: 'Marko M' }])
  assert.deepEqual(buildGuestView(parsed).participants, [{ id: 'm', name: 'Marko' }])
})

// T66b (app): a key that comes out twice is spread also when the second id
// is a removed person's or a stale one next to a current participant's name.
for (const [label, ids] of [
  ['a removed id', ['x', 'a1']],
  ['a stale id of another participant', ['b', 'a1']],
]) {
  test(`"Ana, Ana" with ${label} next to the first Ana: each Ana owes 50, Bob is owed 100`, () => {
    const row = expense('e', 100, 'Bob', 'b', ['Ana', 'Ana'], ids)
    const parsed = parseGuestTrip(document(trio, [row]))
    assert.ok(parsed)
    const balances = Object.fromEntries(computeSettlement(parsed).balances.map((b) => [b.id, b.amount]))
    assert.deepEqual(balances, { b: 100, a1: -50, a2: -50 })
  })
}
