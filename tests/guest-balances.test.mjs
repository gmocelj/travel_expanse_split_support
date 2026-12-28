// AC-4: the TypeScript balance port gives the app's results (cents-exact) for
// every fixture exported from the app's own settlement computation
// (test/tool/export_settlement_fixtures_test.dart in the Flutter repo).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { parseGuestTrip } from '../lib/guest/api.ts'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'settlements')
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort()

const cents = (value) => Math.round(value * 100)

function assertSameDebts(actual, expected, label) {
  assert.equal(actual.length, expected.length, `${label}: number of debts`)
  expected.forEach((want, i) => {
    assert.equal(actual[i].from, want.from, `${label}[${i}].from`)
    assert.equal(actual[i].to, want.to, `${label}[${i}].to`)
    assert.equal(cents(actual[i].amount), cents(want.amount), `${label}[${i}].amount (cents)`)
    assert.ok(Math.abs(actual[i].amount - want.amount) < 1e-9, `${label}[${i}].amount (raw)`)
  })
}

test('there are fixtures for every split type, settlement status and foreign currency', () => {
  assert.ok(files.length >= 20, `only ${files.length} fixtures`)
  const all = files.map((f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8')))
  const splitTypes = new Set(all.flatMap((f) => f.input.expenses.map((e) => e.split_type)))
  for (const type of ['equal', 'exact', 'percentage', 'shares']) assert.ok(splitTypes.has(type), type)
  const statuses = new Set(all.flatMap((f) => f.input.settlements.map((s) => s.status ?? 'completed')))
  for (const status of ['completed', 'pending', 'cancelled']) assert.ok(statuses.has(status), status)
  assert.ok(all.some((f) => f.input.expenses.some((e) => e.exchange_rate !== null)))
})

for (const file of files) {
  test(`balances and suggested payments match the app: ${file}`, () => {
    const fixture = JSON.parse(readFileSync(path.join(dir, file), 'utf8'))
    // Through the response parser, as the page does, with the participants in
    // the order guest_get_trip sends them (created_at, then id; the page reads
    // that order as the app's label order). The fixtures carry no created_at,
    // so the app orders them by key (id), and so would the server.
    const participants = [...fixture.input.participants].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    const parsed = parseGuestTrip({ ...fixture.input, participants, link: { expires_at: '2030-01-01T00:00:00Z' } })
    assert.ok(parsed, 'fixture input is a valid guest_get_trip document')

    const result = computeSettlement(parsed)

    const expectedBalances = Object.entries(fixture.expected.balances)
    assert.deepEqual(
      result.balances.map((b) => b.id),
      expectedBalances.map(([id]) => id),
      'same people in the same order',
    )
    expectedBalances.forEach(([id, want], i) => {
      assert.equal(cents(result.balances[i].amount), cents(want), `balance of ${id} (cents)`)
      assert.ok(Math.abs(result.balances[i].amount - want) < 1e-9, `balance of ${id} (raw)`)
    })
    assertSameDebts(result.debtsBeforePayments, fixture.expected.debts_before_settlements, 'debts before payments')
    assertSameDebts(result.debts, fixture.expected.debts, 'debts')
  })
}

test('the balances of a trip add up to zero', () => {
  for (const file of files) {
    const fixture = JSON.parse(readFileSync(path.join(dir, file), 'utf8'))
    const { balances } = computeSettlement(fixture.input)
    const sum = balances.reduce((s, b) => s + b.amount, 0)
    assert.ok(Math.abs(sum) < 1e-6 || fixture.input.expenses.every((e) => e.participant_ids.length === 0), file)
  }
})
