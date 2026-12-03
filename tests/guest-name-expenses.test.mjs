// T22 AC-2: documents shaped like production. Expenses made in the app store
// names; the server resolves them to ids and also returns the names. One bad
// item never hides the page; unresolved expenses are listed but not counted.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { loadGuestPage } from '../lib/guest/load-page.ts'
import { guestTexts } from '../lib/i18n/guest.ts'
import { TOKEN, mockFetch, tripDocument } from './guest-helpers.mjs'

// Trip dates as the app stores them: local midnight (Belgrade, UTC+2 in
// summer) in epoch milliseconds, bigint in Postgres.
const BELGRADE_JULY_1 = Date.UTC(2026, 6, 1) - 2 * 3_600_000
const BELGRADE_JULY_10 = Date.UTC(2026, 6, 10) - 2 * 3_600_000

/** tripDocument as guest_get_trip returns it after T22. */
function productionDocument() {
  const doc = structuredClone(tripDocument)
  doc.trip.start_date = BELGRADE_JULY_1
  doc.trip.end_date = String(BELGRADE_JULY_10)
  doc.expenses[0].payer_name = 'Ana'
  doc.expenses[0].participant_names = ['Ana', 'Ben', 'Cy']
  doc.expenses[1].payer_name = 'Ben'
  doc.expenses[1].participant_names = ['Ana', 'Ben']
  return doc
}

const unresolvedExpense = {
  id: 'e3',
  name: 'Museum',
  amount: 40,
  currency_code: 'EUR',
  exchange_rate: null,
  payer_id: null,
  participant_ids: [null, 'p-ana'],
  payer_name: 'Ghost',
  participant_names: ['Ghost', 'Ana'],
  split_type: 'equal',
  split_details: null,
  category: 'other',
  created_at: '2026-07-04T10:00:00Z',
  via_guest: false,
}

async function load(doc) {
  return loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: doc }))
}

const balanceByName = (view) => Object.fromEntries(view.balances.map((b) => [b.name, b.amount]))

test('an expense with payer_id null no longer fails the whole document (the production failure)', () => {
  const doc = productionDocument()
  doc.expenses.push(unresolvedExpense)
  assert.ok(parseGuestTrip(doc), 'parseGuestTrip rejected the document')
})

test('a production-shaped document renders, with the same balances as the id-only one', async () => {
  const state = await load(productionDocument())
  assert.equal(state.kind, 'ready')
  const reference = await load(tripDocument)
  assert.deepEqual(balanceByName(state.view), balanceByName(reference.view))
  assert.equal(state.view.uncountedExpenses, 0)
  assert.ok(state.view.expenses.every((e) => e.counted))
})

test('an expense with an unresolved payer is listed with its name, left out of balances, and noted', async () => {
  const doc = productionDocument()
  doc.expenses.push(unresolvedExpense)
  const state = await load(doc)
  assert.equal(state.kind, 'ready')
  const { view } = state

  const museum = view.expenses.find((e) => e.id === 'e3')
  assert.ok(museum, 'the unresolved expense is listed')
  assert.equal(museum.payerName, 'Ghost')
  assert.equal(museum.participantCount, 2)
  assert.equal(museum.counted, false)

  const reference = await load(productionDocument())
  assert.deepEqual(balanceByName(view), balanceByName(reference.view), 'balances ignore the unresolved expense')
  assert.deepEqual(view.suggestedPayments, reference.view.suggestedPayments)
  assert.equal(view.uncountedExpenses, 1)
})

test('an expense with one unresolved participant is not counted either', async () => {
  const doc = productionDocument()
  doc.expenses.push({ ...unresolvedExpense, payer_id: 'p-ana', payer_name: 'Ana' })
  const state = await load(doc)
  const reference = await load(productionDocument())
  assert.deepEqual(balanceByName(state.view), balanceByName(reference.view))
  assert.equal(state.view.uncountedExpenses, 1)
  assert.equal(state.view.expenses.find((e) => e.id === 'e3').payerName, 'Ana')
})

test('a payer who is no longer a participant is shown by the stored name', async () => {
  const doc = productionDocument()
  doc.expenses.push({
    ...unresolvedExpense,
    payer_id: 'p-removed',
    participant_ids: ['p-removed', 'p-ana'],
    payer_name: 'Zoran',
    participant_names: ['Zoran', 'Ana'],
  })
  const state = await load(doc)
  assert.equal(state.view.expenses.find((e) => e.id === 'e3').payerName, 'Zoran')
  assert.equal(state.view.uncountedExpenses, 0)
  assert.ok(state.view.suggestedPayments.every((p) => p.fromName !== '' && p.toName !== ''))
})

test('a malformed settlement, expense or participant is skipped without failing the page', async () => {
  const doc = productionDocument()
  doc.settlements.push({ id: 's-bad', amount: 5 })
  doc.settlements.push('nonsense')
  doc.expenses.push({ id: 'e-bad', name: 'No amount', currency_code: 'EUR' })
  doc.expenses.push(null)
  doc.participants.push({ id: 42 })
  const state = await load(doc)
  assert.equal(state.kind, 'ready')
  const reference = await load(productionDocument())
  assert.deepEqual(balanceByName(state.view), balanceByName(reference.view))
  assert.deepEqual(
    state.view.expenses.map((e) => e.id),
    reference.view.expenses.map((e) => e.id),
  )
  assert.equal(state.view.participants.length, 3)
})

test('the page still fails when trip, link or a top-level list is missing', () => {
  for (const key of ['trip', 'link', 'participants', 'expenses', 'settlements']) {
    const doc = productionDocument()
    delete doc[key]
    assert.equal(parseGuestTrip(doc), null, `without ${key}`)
  }
  const doc = productionDocument()
  doc.expenses = { not: 'a list' }
  assert.equal(parseGuestTrip(doc), null, 'expenses not a list')
})

test('epoch trip dates (number or numeric string) become the local calendar day', async () => {
  const state = await load(productionDocument())
  assert.deepEqual(state.view.dateRange, { start: '2026-07-01', end: '2026-07-10' })
})

test('ISO date strings are still accepted', async () => {
  const doc = productionDocument()
  doc.trip.start_date = '2026-07-01'
  doc.trip.end_date = '2026-07-10T00:00:00.000'
  const state = await load(doc)
  assert.deepEqual(state.view.dateRange, { start: '2026-07-01', end: '2026-07-10T00:00:00.000' })
})

test('a date that is neither is dropped, not fatal', async () => {
  const doc = productionDocument()
  doc.trip.start_date = { bad: true }
  doc.trip.end_date = null
  const state = await load(doc)
  assert.equal(state.kind, 'ready')
  assert.equal(state.view.dateRange, null)
})

test('every language has the note and the row label for uncounted expenses', () => {
  for (const [locale, texts] of Object.entries(guestTexts)) {
    assert.ok(texts.balances.uncounted?.trim(), `${locale}.balances.uncounted`)
    assert.ok(texts.expenses.notCounted?.trim(), `${locale}.expenses.notCounted`)
  }
  assert.equal(guestTexts.en.balances.uncounted, 'Some expenses can’t be counted in balances.')
})
