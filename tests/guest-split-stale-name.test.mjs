// App T59 F2 / edge hunt 1.1.4 EH114-2 (app test
// test/utils/split_details_stale_name_test.dart): split_details keys are
// translated through the row's own pairs, participant_names[i] ↔
// participant_ids[i] (when both have the same length), before the trip-wide
// name lookup. A stale name next to the right id keeps charging that person.
//
// guest_get_trip maps split_details keys name → id with every name and display
// name of the trip (deleted people too). A renamed person's old name that
// nobody has any more stays a name; an old name that is still someone's
// name or display name (a profile rename keeps `name`) arrives as an id.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { parseGuestTrip } from '../lib/guest/api.ts'

const cents = (value) => Math.round(value * 100)

/** Phone A renamed Cid to Dan; phone B's older copy of the row won it. */
function staleRowTrip(splitDetails, overrides = {}) {
  return {
    trip: { name: 'Shared', currency_code: 'EUR', currency_symbol: '€', start_date: null, end_date: null },
    participants: [
      { id: 'id-ana', name: 'Ana' },
      { id: 'id-bob', name: 'Bob' },
      { id: 'id-cid', name: 'Dan' },
    ],
    expenses: [
      {
        id: 'tickets',
        name: 'Tickets',
        amount: 90,
        currency_code: 'EUR',
        exchange_rate: null,
        payer_id: 'id-ana',
        participant_ids: ['id-ana', 'id-bob', 'id-cid'],
        payer_name: 'Ana',
        participant_names: ['Ana', 'Bob', 'Cid'],
        split_type: 'exact',
        split_details: JSON.stringify(splitDetails),
        category: null,
        created_at: '2026-12-01T10:00:00Z',
        updated_at: '2026-12-01T10:00:00Z',
        via_guest: false,
        ...overrides,
      },
    ],
    settlements: [],
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  }
}

function balancesOf(document) {
  const parsed = parseGuestTrip(document)
  assert.ok(parsed, 'valid guest_get_trip document')
  return Object.fromEntries(computeSettlement(parsed).balances.map((b) => [b.id, cents(b.amount)]))
}

// The app's result for the EH114-2 row: Ana paid 90 and owes 20, Bob 30, Dan 40.
const APP_BALANCES = { 'id-ana': 7000, 'id-bob': -3000, 'id-cid': -4000 }

test('a stale name key that reaches the site as a name charges the id in its row position', () => {
  // The server translated Ana and Bob; 'Cid' is nobody's name any more.
  assert.deepEqual(balancesOf(staleRowTrip({ 'id-ana': 20, 'id-bob': 30, Cid: 40 })), APP_BALANCES)
})

test('a row keyed only by names (no server translation) gives the same balances', () => {
  assert.deepEqual(balancesOf(staleRowTrip({ Ana: 20, Bob: 30, Cid: 40 })), APP_BALANCES)
})

test('a stale name the server already translated to the id still charges that person', () => {
  // Profile rename: name stays 'Cid', display name becomes 'Dan'.
  assert.deepEqual(balancesOf(staleRowTrip({ 'id-ana': 20, 'id-bob': 30, 'id-cid': 40 })), APP_BALANCES)
})

test('the stale name key works for percentage and shares splits too', () => {
  assert.deepEqual(
    balancesOf(staleRowTrip({ 'id-ana': 20, 'id-bob': 30, Cid: 50 }, { amount: 100, split_type: 'percentage' })),
    { 'id-ana': 8000, 'id-bob': -3000, 'id-cid': -5000 },
  )
  assert.deepEqual(
    balancesOf(staleRowTrip({ 'id-ana': 1, 'id-bob': 1, Cid: 2 }, { amount: 100, split_type: 'shares' })),
    { 'id-ana': 7500, 'id-bob': -2500, 'id-cid': -5000 },
  )
})

test('without paired names and ids the key keeps the name rule (unmatched, the split is scaled)', () => {
  // The app pairs only when both lists have the same length.
  const balances = balancesOf(
    staleRowTrip({ 'id-ana': 20, 'id-bob': 30, Cid: 40 }, { participant_names: ['Ana', 'Bob'] }),
  )
  // Dan's 40 is unmatched: Ana 20 and Bob 30 are scaled to 90 (36 / 54).
  assert.deepEqual(balances, { 'id-ana': 5400, 'id-bob': -5400, 'id-cid': 0 })
})
