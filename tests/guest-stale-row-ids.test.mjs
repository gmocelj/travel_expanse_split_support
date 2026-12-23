// App T48 B3 (test/utils/settlement_person_resolution_test.dart, the app's
// _PersonKeyResolver.keyOf / keysOf): the settlement credits and debits the
// people the expense list shows (payer_name / participant_names). A stored
// payer_id or participant id is ignored when the row's name at that position
// belongs to a different current participant (a stale id: the name was
// corrected later); a name nobody has now falls back to a valid id.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { parseGuestTrip } from '../lib/guest/api.ts'

const PEOPLE = ['Dragana', 'Marica', 'Olja', 'Tijana']
const idOf = (name) => `id-${name}`

function expense(id, amount, payer, among, extra = {}) {
  return {
    id,
    name: id,
    amount,
    currency_code: 'RSD',
    exchange_rate: null,
    payer_id: idOf(payer),
    participant_ids: among.map(idOf),
    payer_name: payer,
    participant_names: among,
    split_type: 'equal',
    split_details: null,
    category: null,
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
    via_guest: false,
    ...extra,
  }
}

/** The app's production trip (T48), as guest_get_trip sends it. */
function productionTrip(participants = PEOPLE.map((name) => ({ id: idOf(name), name }))) {
  return {
    trip: { name: 'Trip', currency_code: 'RSD', currency_symbol: 'RSD', start_date: null, end_date: null },
    participants,
    expenses: [
      expense('Smestaj', 7200, 'Dragana', PEOPLE),
      expense('Dzin tonik', 400, 'Dragana', ['Dragana', 'Tijana']),
      expense('Prevoz za Bg', 1900, 'Marica', PEOPLE),
      expense('Prevoz iz Bg', 1900, 'Marica', ['Marica', 'Tijana']),
    ],
    settlements: [],
    deleted_expenses: [],
    link: { expires_at: '2030-01-01T00:00:00Z', can_write: true },
  }
}

function debtsOf(document) {
  const parsed = parseGuestTrip(document)
  assert.ok(parsed, 'valid guest_get_trip document')
  return Object.fromEntries(
    computeSettlement(parsed).debts.map((d) => [`${d.from}->${d.to}`, Math.round(d.amount * 100) / 100]),
  )
}

// Balances Dragana +5125, Marica +575, Olja -2275, Tijana -3425.
const CORRECT_DEBTS = {
  'id-Tijana->id-Dragana': 3425,
  'id-Olja->id-Dragana': 1700,
  'id-Olja->id-Marica': 575,
}

test('the production trip gives the three correct debts', () => {
  assert.deepEqual(debtsOf(productionTrip()), CORRECT_DEBTS)
})

test('a stale payer_id does not override the payer name', () => {
  const doc = productionTrip()
  // First saved as paid by Dragana, then corrected to Marica.
  doc.expenses[2].payer_id = 'id-Dragana'
  doc.expenses[3].payer_id = 'id-Dragana'
  assert.deepEqual(debtsOf(doc), CORRECT_DEBTS)
})

test('stale participant_ids do not override the participant names', () => {
  const doc = productionTrip()
  doc.expenses[3].participant_ids = ['id-Marica', 'id-Olja']
  assert.deepEqual(debtsOf(doc), CORRECT_DEBTS)
})

test('participant_ids of another length do not override the participant names', () => {
  const doc = productionTrip()
  doc.expenses[3].participant_ids = ['id-Marica', 'id-Tijana', 'id-Olja', 'id-Dragana']
  assert.deepEqual(debtsOf(doc), CORRECT_DEBTS)
})

test('a payer name nobody has now falls back to a valid payer_id', () => {
  // A guest row keeps the display name of its time after a profile rename.
  const doc = productionTrip()
  doc.expenses[2].payer_name = 'Mara'
  doc.expenses[3].participant_names = ['Mara', 'Tijana']
  assert.deepEqual(debtsOf(doc), CORRECT_DEBTS)
})

test('a row without names keeps its ids', () => {
  const doc = productionTrip()
  for (const row of doc.expenses) {
    row.payer_name = null
    row.participant_names = []
  }
  assert.deepEqual(debtsOf(doc), CORRECT_DEBTS)
})
