// AC-3: the add-expense and mark-paid validators give one inline message key
// per field, and canSubmit stays false until the form is valid.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateExpenseForm, validatePaymentForm, parseAmount } from '../lib/guest/validation.ts'

const IDS = ['p-ana', 'p-ben', 'p-cy']
const validExpense = {
  name: 'Dinner',
  amount: '42,50',
  payerId: 'p-ana',
  participantIds: ['p-ana', 'p-ben'],
  category: 'food',
  notes: '',
}

test('a valid expense can be submitted and yields the exact payload', () => {
  const result = validateExpenseForm(validExpense, IDS)
  assert.equal(result.canSubmit, true)
  assert.deepEqual(result.errors, {})
  assert.deepEqual(result.payload, {
    name: 'Dinner',
    amount: 42.5,
    payer_id: 'p-ana',
    participant_ids: ['p-ana', 'p-ben'],
    category: 'food',
  })
})

test('an empty form has a message for every required field and cannot be submitted', () => {
  const result = validateExpenseForm(
    { name: '  ', amount: '', payerId: '', participantIds: [], category: 'other', notes: '' },
    IDS,
  )
  assert.equal(result.canSubmit, false)
  assert.equal(result.payload, null)
  assert.deepEqual(Object.keys(result.errors).sort(), ['amount', 'name', 'participantIds', 'payerId'])
})

test('each rule rejects on its own field only', () => {
  const only = (patch) => validateExpenseForm({ ...validExpense, ...patch }, IDS)
  assert.deepEqual(Object.keys(only({ name: '' }).errors), ['name'])
  assert.deepEqual(Object.keys(only({ name: 'x'.repeat(101) }).errors), ['name'])
  assert.deepEqual(Object.keys(only({ name: 'a\u0007b' }).errors), ['name'])
  assert.deepEqual(Object.keys(only({ amount: '0' }).errors), ['amount'])
  assert.deepEqual(Object.keys(only({ amount: '-5' }).errors), ['amount'])
  assert.deepEqual(Object.keys(only({ amount: 'abc' }).errors), ['amount'])
  assert.deepEqual(Object.keys(only({ amount: '0.001' }).errors), ['amount'])
  assert.deepEqual(Object.keys(only({ amount: '1000000001' }).errors), ['amount'])
  assert.deepEqual(Object.keys(only({ payerId: '' }).errors), ['payerId'])
  assert.deepEqual(Object.keys(only({ payerId: 'p-unknown' }).errors), ['payerId'])
  assert.deepEqual(Object.keys(only({ participantIds: [] }).errors), ['participantIds'])
  assert.deepEqual(Object.keys(only({ participantIds: ['p-nobody'] }).errors), ['participantIds'])
  assert.deepEqual(Object.keys(only({ notes: 'n'.repeat(501) }).errors), ['notes'])
})

test('boundaries that are allowed', () => {
  const ok = (patch) => validateExpenseForm({ ...validExpense, ...patch }, IDS).canSubmit
  assert.equal(ok({ name: 'x'.repeat(100) }), true)
  assert.equal(ok({ amount: '0.01' }), true)
  assert.equal(ok({ amount: '1000000000' }), true)
  assert.equal(ok({ notes: 'n'.repeat(500) }), true)
})

test('more than 50 participants is rejected', () => {
  const many = Array.from({ length: 51 }, (_, i) => `p${i}`)
  const result = validateExpenseForm({ ...validExpense, payerId: 'p0', participantIds: many }, many)
  assert.deepEqual(Object.keys(result.errors), ['participantIds'])
})

test('amounts: comma or dot decimals, rounded to 2 decimals, nothing else', () => {
  assert.equal(parseAmount('12,5'), 12.5)
  assert.equal(parseAmount(' 12.345 '), 12.35)
  assert.equal(parseAmount('1e3'), null)
  assert.equal(parseAmount('1,2,3'), null)
  assert.equal(parseAmount('Infinity'), null)
  assert.equal(parseAmount(''), null)
})

test('mark paid: same person, amount <= 0 and missing people are rejected', () => {
  const valid = { fromId: 'p-ben', toId: 'p-ana', amount: '20', notes: '' }
  const ok = validatePaymentForm(valid, IDS)
  assert.equal(ok.canSubmit, true)
  assert.deepEqual(ok.payload, { from_person_id: 'p-ben', to_person_id: 'p-ana', amount: 20 })

  const same = validatePaymentForm({ ...valid, toId: 'p-ben' }, IDS)
  assert.equal(same.canSubmit, false)
  assert.deepEqual(Object.keys(same.errors), ['toId'])

  assert.deepEqual(Object.keys(validatePaymentForm({ ...valid, amount: '0' }, IDS).errors), ['amount'])
  assert.deepEqual(Object.keys(validatePaymentForm({ ...valid, amount: '-1' }, IDS).errors), ['amount'])
  assert.deepEqual(Object.keys(validatePaymentForm({ ...valid, fromId: '' }, IDS).errors), ['fromId'])
  assert.deepEqual(Object.keys(validatePaymentForm({ ...valid, toId: '' }, IDS).errors), ['toId'])
  assert.deepEqual(Object.keys(validatePaymentForm({ ...valid, notes: 'n'.repeat(201) }, IDS).errors), ['notes'])
  assert.equal(validatePaymentForm({ fromId: '', toId: '', amount: '', notes: '' }, IDS).canSubmit, false)
})
