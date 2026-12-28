// T50 (app repo, docs/plans/growth-2026-11/tasks/T50-fewest-payments.md,
// "Website port"): the guest page suggests the fewest payments, applies
// recorded payments as balance changes and absorbs exchange-rate drift only
// when the server sends the change times. Parity with the app comes from the
// fixtures exported by the app (tests/guest-balances.test.mjs); these tests
// pin the spot checks of § 8 and the site-only rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { computeSettlement } from '../lib/guest/settlement.ts'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'settlements')
const LINK = { expires_at: '2030-01-01T00:00:00Z' }

function fixtureInput(name) {
  return JSON.parse(readFileSync(path.join(dir, `${name}.json`), 'utf8')).input
}

function parse(input) {
  const parsed = parseGuestTrip({ ...input, link: LINK })
  assert.ok(parsed, 'valid guest_get_trip document')
  return parsed
}

const short = (id) => id.replace(/^p-/, '')
const debtsOf = (input) =>
  computeSettlement(parse(input)).debts.map((d) => `${short(d.from)}>${short(d.to)} ${d.amount}`)

/** The document an older server sends (before 20261219120000): no change times. */
function without(row, key) {
  const copy = { ...row }
  delete copy[key]
  return copy
}

function withoutChangeTimes(input) {
  return {
    ...without(input, 'deleted_expenses'),
    expenses: input.expenses.map((expense) => without(expense, 'updated_at')),
    settlements: input.settlements.map((settlement) => without(settlement, 'created_at')),
  }
}

const SPOT_CHECKS = {
  fewest_payments_production_trip: ['tijana>dragana 3425', 'olja>dragana 1700', 'olja>marica 575'],
  fewest_payments_after_one_payment: ['tijana>dragana 3425', 'olja>dragana 1700'],
  old_proportional_payments_settle_the_trip: [],
  old_proportional_payment_is_a_balance_change: [
    'tijana>dragana 3079.5',
    'tijana>marica 345.5',
    'olja>marica 229.5',
  ],
  payment_in_another_currency_is_ignored: ['tijana>dragana 3425', 'olja>dragana 1700', 'olja>marica 575'],
  equal_amounts_are_ordered_by_name: ['carol>alice 10', 'dave>bob 10'],
  payment_counts_its_amount_not_the_recorded_debt: ['bob>alice 5'],
  small_rate_move_after_full_payment_is_settled: [],
  new_expense_after_full_payment_is_owed: ['bob>alice 2.65'],
  stored_rate_difference_is_owed: ['bob>alice 0.15'],
  drift_with_two_receivers_is_settled: [],
  payment_with_a_removed_person_is_ignored: ['bob>alice 50'],
  // App T123: a removed person still in an expense has a balance; their payment counts.
  payment_by_a_removed_person_with_a_debt_counts: ['bob>alice 30'],
  unpaid_debt_stays_when_someone_else_pays: ['bob>ana 4'],
  new_expense_after_payments_stays: ['bob>alice 5'],
  expense_deleted_after_payments_is_owed: ['bob>alice 2', 'bob>carol 2'],
  payment_date_after_recording_counts_as_recorded: ['bob>alice 4'],
  settlement_in_the_wrong_direction_adds_to_the_debt: ['bob>alice 70'],
}

for (const [name, expected] of Object.entries(SPOT_CHECKS)) {
  test(`spot check (Website port § 8): ${name}`, () => {
    assert.deepEqual(debtsOf(fixtureInput(name)), expected)
  })
}

test('production trip: three payments in the app order, names on every suggestion', () => {
  const view = buildGuestView(parse(fixtureInput('fewest_payments_production_trip')))
  assert.deepEqual(
    view.suggestedPayments.map((p) => `${p.fromName} → ${p.toName} ${p.amount.toFixed(2)}`),
    ['Tijana → Dragana 3425.00', 'Olja → Dragana 1700.00', 'Olja → Marica 575.00'],
  )
})

test('every fixture: suggested payments have names, add up to the balances, n − 1 at most', () => {
  for (const file of ['fewest_payments_production_trip', 'equal_amounts_are_ordered_by_name', 'rounding_thirds']) {
    const data = parse(fixtureInput(file))
    const view = buildGuestView(data)
    for (const p of view.suggestedPayments) {
      assert.notEqual(p.fromName, '', `${file}: from name`)
      assert.notEqual(p.toName, '', `${file}: to name`)
    }
    assert.ok(view.suggestedPayments.length <= Math.max(0, data.participants.length - 1), file)
    const net = new Map()
    for (const p of view.suggestedPayments) {
      net.set(p.fromId, (net.get(p.fromId) ?? 0) - Math.round(p.amount * 100))
      net.set(p.toId, (net.get(p.toId) ?? 0) + Math.round(p.amount * 100))
    }
    for (const b of computeSettlement(data).balancesAfterPayments) {
      const owed = Math.round(b.amount * 100)
      // The zero-sum correction may move one cent per person.
      assert.ok(Math.abs((net.get(b.id) ?? 0) - owed) <= 1, `${file}: ${b.id}`)
    }
  }
})

test('the result does not depend on the order of expenses or payments', () => {
  for (const name of Object.keys(SPOT_CHECKS)) {
    const input = fixtureInput(name)
    const reversed = { ...input, expenses: [...input.expenses].reverse(), settlements: [...input.settlements].reverse() }
    assert.deepEqual(debtsOf(reversed), debtsOf(input), name)
  }
})

test('a guest payment in another currency than the trip changes no balance or debt', () => {
  const input = fixtureInput('fewest_payments_production_trip')
  const withForeignPayment = {
    ...input,
    settlements: [
      {
        id: 's-foreign',
        from_person_id: 'p-tijana',
        to_person_id: 'p-dragana',
        amount: 3425,
        currency_code: 'EUR',
        payment_date: 1783000000000,
        created_at: '2026-07-02T13:46:40Z',
        via_guest: true,
      },
    ],
  }
  const before = computeSettlement(parse(input))
  const after = computeSettlement(parse(withForeignPayment))
  assert.deepEqual(after.debts, before.debts)
  assert.deepEqual(after.balancesAfterPayments, before.balancesAfterPayments)
})

// Production guest_get_trip has no change times yet (app migration
// 20261219120000 not applied): drift is never absorbed, a debt never hidden.
test('older server without change times: drift is owed, not absorbed', () => {
  assert.deepEqual(debtsOf(withoutChangeTimes(fixtureInput('small_rate_move_after_full_payment_is_settled'))), [
    'bob>alice 0.15',
  ])
  assert.notDeepEqual(debtsOf(withoutChangeTimes(fixtureInput('drift_with_two_receivers_is_settled'))), [])
})

test('older server without change times: an expense deleted after payments is owed', () => {
  const input = withoutChangeTimes(fixtureInput('expense_deleted_after_payments_is_owed'))
  assert.deepEqual(debtsOf(input), ['bob>alice 2', 'bob>carol 2'])
})

test('older server without change times: exact payments still settle, the rest is unchanged', () => {
  assert.deepEqual(debtsOf(withoutChangeTimes(fixtureInput('old_proportional_payments_settle_the_trip'))), [])
  for (const name of Object.keys(SPOT_CHECKS)) {
    const expected = SPOT_CHECKS[name]
    if (expected.length === 0 && name !== 'old_proportional_payments_settle_the_trip') continue
    assert.deepEqual(debtsOf(withoutChangeTimes(fixtureInput(name))), expected, name)
  }
})

test('the parser keeps the change times and treats missing ones as absent', () => {
  const extended = parse(fixtureInput('expense_deleted_after_payments_is_owed'))
  assert.equal(extended.expenses[0].updated_at, '2026-07-02T10:00:00Z')
  assert.equal(extended.settlements[0].created_at, '2026-07-02T13:46:40Z')
  assert.equal(extended.deleted_expenses?.length, 1)
  assert.ok(typeof extended.deleted_expenses[0].id === 'string')

  const older = parse(withoutChangeTimes(fixtureInput('expense_deleted_after_payments_is_owed')))
  assert.equal(older.expenses[0].updated_at, undefined)
  assert.equal(older.settlements[0].created_at, undefined)
  assert.equal(older.deleted_expenses, undefined)

  const malformed = parse({ ...fixtureInput('equal_basic'), deleted_expenses: 'nope' })
  assert.equal(malformed.deleted_expenses, undefined, 'a malformed list counts as missing')
})
