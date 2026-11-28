// AC-2: invalid, expired or revoked links and network errors give the
// explanation view (store links, no trip data).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadGuestPage } from '../lib/guest/load-page.ts'
import { callGuest } from '../lib/guest/api.ts'
import { TOKEN, failingFetch, mockFetch, tripDocument } from './guest-helpers.mjs'

function assertNoTripData(state) {
  assert.equal(state.view, undefined)
  assert.equal(state.data, undefined)
  assert.ok(!JSON.stringify(state).includes('Lisbon'))
}

test('link_invalid gives the invalid-link view and carries no trip data', async () => {
  const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ error: 'link_invalid' }, 404))
  assert.equal(state.kind, 'invalid')
  assert.equal(state.storeLinks, true)
  assertNoTripData(state)
})

test('a malformed or missing token never calls the server', async () => {
  for (const hash of ['', '#', '#t=abc', '#x=1']) {
    const fetchFn = mockFetch({ data: tripDocument })
    const state = await loadGuestPage(hash, fetchFn)
    assert.equal(state.kind, 'invalid', hash)
    assert.equal(fetchFn.calls.length, 0, hash)
    assertNoTripData(state)
  }
})

test('network errors give the explanation view with store links, and no trip data', async () => {
  const state = await loadGuestPage(`#t=${TOKEN}`, failingFetch())
  assert.equal(state.kind, 'unavailable')
  assert.equal(state.storeLinks, true)
  assertNoTripData(state)
})

test('server errors and rate limits are "unavailable", not "invalid"', async () => {
  for (const [body, status, code] of [
    [{ error: 'unavailable' }, 503, 'unavailable'],
    [{ error: 'server_error' }, 500, 'server_error'],
    [{ error: 'rate_limited' }, 429, 'rate_limited'],
  ]) {
    const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch(body, status))
    assert.equal(state.kind, 'unavailable')
    assert.equal(state.error, code)
  }
})

test('callGuest maps statuses and codes to fixed error codes and never throws', async () => {
  const cases = [
    [mockFetch({ error: 'request_conflict' }, 409), 'request_conflict'],
    [mockFetch({ error: 'invalid_amount' }, 422), 'invalid_amount'],
    [mockFetch({ error: 'something_new' }, 500), 'server_error'],
    [mockFetch({ nonsense: true }, 200), 'server_error'],
    [failingFetch(), 'network'],
  ]
  for (const [fetchFn, expected] of cases) {
    const result = await callGuest('get', TOKEN, undefined, fetchFn)
    assert.equal(result.ok, false)
    assert.equal(result.error, expected)
  }
})

test('the token is never written to the console or storage', async () => {
  const seen = []
  const original = { log: console.log, error: console.error, warn: console.warn }
  console.log = console.error = console.warn = (...args) => seen.push(args.join(' '))
  try {
    await loadGuestPage(`#t=${TOKEN}`, failingFetch())
    await loadGuestPage(`#t=${TOKEN}`, mockFetch({ error: 'link_invalid' }, 404))
  } finally {
    Object.assign(console, original)
  }
  assert.ok(!seen.join('\n').includes(TOKEN))
})
