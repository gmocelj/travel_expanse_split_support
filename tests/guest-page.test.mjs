// AC-1: the page module reads the token from location.hash, posts it in the
// body (never in the URL) and builds the balances and expense list view model.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadGuestPage } from '../lib/guest/load-page.ts'
import { readTokenFromHash } from '../lib/guest/token.ts'
import { GUEST_FUNCTION_URL } from '../lib/guest/api.ts'
import { createRequestIds } from '../lib/guest/request-id.ts'
import { pollDecision } from '../lib/guest/polling.ts'
import { FUNCTION_URL, TOKEN, mockFetch, tripDocument } from './guest-helpers.mjs'

test('the functions URL is the deployed guest endpoint', () => {
  assert.equal(GUEST_FUNCTION_URL, FUNCTION_URL)
})

test('the token comes from the URL fragment only', () => {
  assert.equal(readTokenFromHash(`#t=${TOKEN}`), TOKEN)
  assert.equal(readTokenFromHash(`#other=1&t=${TOKEN}`), TOKEN)
  assert.equal(readTokenFromHash(''), null)
  assert.equal(readTokenFromHash('#t='), null)
  assert.equal(readTokenFromHash('#t=short'), null)
  assert.equal(readTokenFromHash(`#t=${TOKEN}x`), null)
  assert.equal(readTokenFromHash(`#t=${TOKEN.slice(0, 42)}!`), null)
})

test('loadGuestPage posts the token from the hash in the body, with no query string', async () => {
  const fetchFn = mockFetch({ data: tripDocument })
  const state = await loadGuestPage(`#t=${TOKEN}`, fetchFn)

  assert.equal(fetchFn.calls.length, 1)
  const { url, init } = fetchFn.calls[0]
  assert.equal(url, FUNCTION_URL)
  assert.ok(!url.includes('?') && !url.includes(TOKEN))
  assert.equal(init.method, 'POST')
  assert.deepEqual(JSON.parse(init.body), { action: 'get', token: TOKEN })
  assert.equal(init.referrerPolicy, 'no-referrer')
  assert.equal(init.credentials, 'omit')

  assert.equal(state.kind, 'ready')
})

test('the view model has balances, suggested payments and the expense list, newest first', async () => {
  const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: tripDocument }))
  assert.equal(state.kind, 'ready')
  const { view } = state

  assert.equal(view.tripName, 'Lisbon <b>2026</b>')
  assert.equal(view.currencySymbol, '€')
  assert.equal(view.expiresAt, '2026-12-31T12:00:00Z')
  assert.deepEqual(view.dateRange, { start: '2026-07-01', end: '2026-07-10' })

  // Dinner 90 by Ana (30 each), Taxi 24 by Ben (12 each for Ana and Ben);
  // Cy already paid Ana 10, so the shown balances are after that payment.
  const balance = Object.fromEntries(view.balances.map((b) => [b.name, b.amount]))
  assert.deepEqual(balance, { Ana: 60 - 12 - 10, Ben: -30 + 12, Cy: -30 + 10 })

  // Cy paid Ana 10 already, so 20 is still owed; Ben owes the rest.
  const pay = view.suggestedPayments.map((p) => [p.fromName, p.toName, Math.round(p.amount * 100) / 100])
  assert.ok(pay.some(([from, to]) => from === 'Cy' && to === 'Ana'))
  assert.ok(pay.every(([, , amount]) => amount > 0))

  assert.deepEqual(
    view.expenses.map((e) => e.id),
    ['e2', 'e1'],
  )
  assert.equal(view.expenses[0].viaGuest, true)
  assert.equal(view.expenses[0].payerName, 'Ben')
  assert.equal(view.expenses[1].viaGuest, false)
})

test('a response that is not a trip document is an error, not a half-rendered page', async () => {
  const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: { trip: {} } }))
  assert.equal(state.kind, 'unavailable')
  assert.equal(state.view, undefined)
})

test('the root CSP lets the page reach the functions origin', () => {
  const layout = readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8')
  const csp = layout.match(/content="(default-src[^"]*)"/)?.[1] ?? ''
  assert.match(csp, /connect-src[^;]*https:\/\/nxexkoujinezufylvctc\.supabase\.co/)
})

test('request ids are reused for the same submit and replaced when the content changes', () => {
  let n = 0
  const ids = createRequestIds(() => `id-${++n}`)
  assert.equal(ids.idFor('a'), 'id-1')
  assert.equal(ids.idFor('a'), 'id-1')
  assert.equal(ids.idFor('b'), 'id-2')
  assert.equal(ids.idFor('a'), 'id-3')
  ids.reset()
  assert.equal(ids.idFor('a'), 'id-4')
})

test('polling: every 60 s while visible, paused when hidden, stopped after 30 min idle', () => {
  const MIN = 60_000
  const base = { lastLoadAt: 0, lastInteractionAt: 0, visible: true }
  assert.equal(pollDecision({ ...base, now: 59_000 }), 'wait')
  assert.equal(pollDecision({ ...base, now: MIN }), 'poll')
  assert.equal(pollDecision({ ...base, now: 5 * MIN, visible: false }), 'wait')
  assert.equal(pollDecision({ ...base, now: 29 * MIN, lastLoadAt: 28 * MIN + 30_000 }), 'wait')
  assert.equal(pollDecision({ ...base, now: 29 * MIN }), 'poll')
  assert.equal(pollDecision({ ...base, now: 30 * MIN + 1 }), 'idle')
  assert.equal(pollDecision({ ...base, now: 31 * MIN, lastInteractionAt: 20 * MIN }), 'poll')
})

test('shown balances agree with the suggested payments, within a cent', async () => {
  const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: tripDocument }))
  for (const person of state.view.balances) {
    const net = state.view.suggestedPayments.reduce(
      (sum, p) => sum + (p.toId === person.id ? p.amount : 0) - (p.fromId === person.id ? p.amount : 0),
      0,
    )
    assert.ok(Math.abs(net - person.amount) <= 0.01, `${person.name}: ${net} vs ${person.amount}`)
  }
})

test('pending and cancelled settlements do not change the shown balances', async () => {
  const doc = structuredClone(tripDocument)
  doc.settlements = [
    { ...doc.settlements[0], id: 's2', status: 'pending', amount: 25 },
    { ...doc.settlements[0], id: 's3', status: 'cancelled', amount: 5 },
  ]
  const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: doc }))
  const balance = Object.fromEntries(state.view.balances.map((b) => [b.name, b.amount]))
  assert.deepEqual(balance, { Ana: 48, Ben: -18, Cy: -30 })

  doc.settlements[0].status = 'completed'
  const after = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: doc }))
  const changed = Object.fromEntries(after.view.balances.map((b) => [b.name, b.amount]))
  assert.deepEqual(changed, { Ana: 48 - 25, Ben: -18, Cy: -30 + 25 })
})
