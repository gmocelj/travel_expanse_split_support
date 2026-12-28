// App T120 item 3 (T66b residual): the spread of repeated person keys works
// per name-key group, keeping every key a split entry is read as. Same cases
// as the app's test/utils/spread_repeated_keys_groups_test.dart and pgTAP 393.
// The participants are listed in the order guest_get_trip sends them
// (created_at, then id), which is the app's label order: Bob (500), then the
// case twins p0 "Ana" (1000), p1 "Ana" (2000), p2 "ana" (3000), p3 "ANA" (4000).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { keyResolver } from '../lib/guest/person-keys.ts'
import { computeSettlement } from '../lib/guest/settlement.ts'

const person = (id, name) => ({ id, name, display_name: null })
const twins = ({ fourth = false } = {}) => [
  person('b', 'Bob'),
  person('p0', 'Ana'),
  person('p1', 'Ana'),
  person('p2', 'ana'),
  ...(fourth ? [person('p3', 'ANA')] : []),
]

const keys = (participants, names, ids) => keyResolver(participants).keysOf(names, ids)

test('[p1, p2, p1, p2] with three twins keeps p1 and p2 (before: p0, p0, p1, p1)', () => {
  assert.deepEqual(keys(twins(), ['Ana', 'ana', 'Ana', 'ana'], ['p1', 'p2', 'p1', 'p2']), ['p1', 'p2', 'p1', 'p2'])
})

test('[p1, p2, p1, p2] with four twins spreads to four people', () => {
  assert.deepEqual(keys(twins({ fourth: true }), ['Ana', 'ana', 'Ana', 'ana'], ['p1', 'p2', 'p1', 'p2']), [
    'p0',
    'p1',
    'p2',
    'p3',
  ])
})

test('[p3, p3] keeps p3 and adds the first other twin (before: p0, p1)', () => {
  assert.deepEqual(keys(twins({ fourth: true }), ['ANA', 'ANA'], ['p3', 'p3']), ['p0', 'p3'])
})

test('a twin named once elsewhere in the row is not a candidate', () => {
  assert.deepEqual(keys(twins({ fourth: true }), ['ANA', 'ANA', 'Ana'], ['p3', 'p3', 'p0']), ['p1', 'p3', 'p0'])
})

test('rows the T66 rule already spread stay the same', () => {
  // "ana" (older) and "Ana" (younger, the exact name) named twice.
  const people = [person('z', 'Zoe'), person('c3', 'ana'), person('c4', 'Ana')]
  assert.deepEqual(keys(people, ['Ana', 'Ana', 'Zoe'], ['', '', '']), ['c3', 'c4', 'z'])
  const anas = [person('a1', 'Ana'), person('a2', 'Ana')]
  assert.deepEqual(keys(anas, ['Ana', 'Ana'], ['x', 'a1']), ['a1', 'a2'])
  assert.deepEqual(keys(anas, ['Ana', 'Ana', 'Ana'], ['', '', '']), ['a1', 'a1', 'a1'])
})

test('a settlement over [p1, p2, p1, p2] charges p1 and p2, not p0', () => {
  const parsed = parseGuestTrip({
    trip: { name: 'Trip', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants: twins(),
    expenses: [
      {
        id: 'e1',
        name: 'e1',
        amount: 100,
        currency_code: 'EUR',
        exchange_rate: null,
        exchange_rate_currency: null,
        payer_id: 'b',
        participant_ids: ['p1', 'p2', 'p1', 'p2'],
        payer_name: 'Bob',
        participant_names: ['Ana', 'ana', 'Ana', 'ana'],
        split_type: 'equal',
        split_details: null,
        category: null,
        created_at: '2026-12-01T10:00:00Z',
        updated_at: '2026-12-01T10:00:00Z',
        via_guest: false,
      },
    ],
    settlements: [],
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  })
  assert.ok(parsed)
  const debts = computeSettlement(parsed).debts.map((d) => `${d.from} -> ${d.to} ${d.amount}`)
  assert.deepEqual(debts.sort(), ['p1 -> b 50', 'p2 -> b 50'])
})
