// App T79 (C3-NAMES-1), ported from the app's
// test/utils/twin_rename_race_test.dart and the isExtendedPersonName group of
// test/utils/person_name_key_test.dart with the same numbers.
//
// Two participants are called "Ana" (a1 older, a2 newer); one phone renames
// a2 to "Ana B" while another, offline, records rows that store the name
// "Ana" next to a2's id. A current id wins when its person's name extends
// the row's name ("Ana B" extends "Ana"); unrelated names keep the T48 B3
// rule (the row goes by its name). The app's fourth case (expense dialog and
// a later rename, ParticipantRowMatcher) has no guest counterpart: the page
// cannot rename people.
//
// Also T79: lists of people are ordered by name key, and people with the
// same name in label order ("Ana" before "Ana (2)"), the app's
// inPersonListOrder.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { isExtendedPersonName } from '../lib/guest/person-keys.ts'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'

// guest_get_trip sends the participants in label order (created_at, then id):
// Bob 500, a1 1000, a2 2000.
const people = (a2Name = 'Ana') => [
  { id: 'b', name: 'Bob', display_name: null },
  { id: 'a1', name: 'Ana', display_name: null },
  { id: 'a2', name: a2Name, display_name: null },
]

function expense(id, amount, payer, payerId, names, ids, createdAt) {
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
    created_at: createdAt,
    updated_at: createdAt,
    via_guest: false,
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

function parsed(doc) {
  const data = parseGuestTrip(doc)
  assert.ok(data, 'valid guest_get_trip document')
  return data
}

const debtsById = (doc) =>
  computeSettlement(parsed(doc))
    .debts.map((d) => `${d.from}->${d.to} ${d.amount.toFixed(2)}`)
    .sort()

// Phone B's offline expense, paid by "Ana (2)" (a2, still named "Ana") for Bob.
const phoneBExpense = expense('e-b', 100, 'Ana', 'a2', ['Bob'], ['b'], '2026-12-01T10:00:03Z')

test('an expense paid by "Ana (2)" on an offline phone still credits a2 after a2 was renamed elsewhere', () => {
  // Before the rename reaches phone B, B's own settlement: Bob owes a2.
  assert.deepEqual(debtsById(document(people(), [phoneBExpense])), ['b->a2 100.00'])
  // Phone A saw the rename first and receives B's row afterwards.
  assert.deepEqual(
    debtsById(document(people('Ana B'), [phoneBExpense])),
    ['b->a2 100.00'],
    'the row stores a2 as payer_id; renaming a2 must not move the credit to a1',
  )
})

test('the renamed twin is the payer the expense list shows', () => {
  const view = buildGuestView(parsed(document(people('Ana B'), [phoneBExpense])))
  assert.equal(view.expenses[0].payerName, 'Ana B')
})

test('a payment to "Ana (2)" recorded on an offline phone still pays a2 after a2 was renamed elsewhere', () => {
  // Bob owes each Ana 50 (expense with ids, unaffected by the rename).
  const hotel = expense('e-a', 100, 'Bob', 'b', ['Ana', 'Ana'], ['a1', 'a2'], '2026-12-01T10:00:01Z')
  assert.deepEqual(debtsById(document(people(), [hotel])), ['a1->b 50.00', 'a2->b 50.00'])
  // Phone B recorded a2 paying Bob 50; guest payments carry ids only.
  const payment = {
    id: 's-b',
    from_person_id: 'a2',
    to_person_id: 'b',
    amount: 50,
    currency_code: 'EUR',
    payment_date: '2026-12-01T10:00:04Z',
    status: 'completed',
    original_debt_amount: null,
    exchange_rate: null,
    exchange_rate_currency: null,
    created_at: '2026-12-01T10:00:04Z',
    via_guest: false,
  }
  assert.deepEqual(
    debtsById(document(people('Ana B'), [hotel], [payment])),
    ['a1->b 50.00'],
    'a2 paid their 50 (from_person_id a2); a1 still owes 50',
  )
})

test('a rename to an unrelated name keeps the T48 B3 rule: the row goes by its name (known limit)', () => {
  assert.deepEqual(debtsById(document(people('Jovana'), [phoneBExpense])), ['b->a1 100.00'])
})

test("a display name that extends the row's name also keeps the id", () => {
  const participants = people('Jovana')
  participants[2].display_name = 'Ana B'
  assert.deepEqual(debtsById(document(participants, [phoneBExpense])), ['b->a2 100.00'])
})

test('isExtendedPersonName: a name that adds to the base after a separator extends it', () => {
  for (const name of ['Ana B', 'Ana (2)', 'Ana-Marija', 'Ana P.', 'ana b']) {
    assert.equal(isExtendedPersonName(name, 'Ana'), true, name)
  }
})

test('isExtendedPersonName: a longer word, the same name or another name does not', () => {
  for (const name of ['Anastasia', 'Ana', ' ANA ', 'Jovana', 'An', '']) {
    assert.equal(isExtendedPersonName(name, 'Ana'), false, name)
  }
})

test('isExtendedPersonName: letters of other scripts are not separators', () => {
  assert.equal(isExtendedPersonName('Анаа', 'Ана'), false)
  assert.equal(isExtendedPersonName('Ана Б', 'Ана'), true)
  assert.equal(isExtendedPersonName('Anač', 'Ana'), false)
  assert.equal(isExtendedPersonName('Ana2', 'Ana'), false)
})

test('isExtendedPersonName: an empty base is extended by nothing', () => {
  assert.equal(isExtendedPersonName(' B', ''), false)
})

test('people lists: by name, the same names in label order (app inPersonListOrder)', () => {
  const view = buildGuestView(parsed(document(people(), [])))
  assert.deepEqual(
    view.participants.map((p) => `${p.id}=${p.name}`),
    ['a1=Ana', 'a2=Ana (2)', 'b=Bob'],
  )
})

test('people lists: names equal by the name key stay in label order; the key orders by code unit', () => {
  const view = buildGuestView(
    parsed(
      document(
        [
          { id: 'z', name: 'zoe', display_name: null },
          { id: 'b', name: 'Bob', display_name: null },
          { id: 'x', name: 'ana ', display_name: null },
          { id: 'y', name: 'Ana', display_name: null },
          { id: 'w', name: 'Ana B', display_name: null },
        ],
        [],
      ),
    ),
  )
  assert.deepEqual(
    view.participants.map((p) => `${p.id}=${p.name}`),
    ['x=ana', 'y=Ana (2)', 'w=Ana B', 'b=Bob', 'z=zoe'],
  )
})
