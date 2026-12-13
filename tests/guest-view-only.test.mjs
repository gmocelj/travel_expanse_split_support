// T45 AC-3: a view-only guest link (link.can_write = false from `get`) shows
// the expenses and balances with no add or mark-paid controls and a clear
// "view only" line; a writable link (true, or a server without the field)
// renders as before. A write refused as view only has its own message.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadGuestPage } from '../lib/guest/load-page.ts'
import { callGuest } from '../lib/guest/api.ts'
import { GUEST_ERROR_CODES } from '../lib/guest/errors.ts'
import { guestTexts } from '../lib/i18n/guest.ts'
import { TOKEN, mockFetch, tripDocument } from './guest-helpers.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (...parts) => readFileSync(path.join(root, ...parts), 'utf8')

const withLink = (link) => ({ ...tripDocument, link })

test('a view-only link gives a view model that cannot write, with the same data', async () => {
  const writable = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: tripDocument }))
  const viewOnly = await loadGuestPage(
    `#t=${TOKEN}`,
    mockFetch({ data: withLink({ expires_at: '2026-12-31T12:00:00Z', can_write: false }) }),
  )
  assert.equal(viewOnly.kind, 'ready')
  assert.equal(viewOnly.view.canWrite, false)
  assert.deepEqual(viewOnly.view.balances, writable.view.balances, 'balances still shown')
  assert.deepEqual(viewOnly.view.expenses, writable.view.expenses, 'expenses still shown')
})

test('a writable link, or a server that does not send the mode, can write', async () => {
  for (const link of [
    { expires_at: '2026-12-31T12:00:00Z', can_write: true },
    { expires_at: '2026-12-31T12:00:00Z' },
    { expires_at: '2026-12-31T12:00:00Z', can_write: 'no' },
  ]) {
    const state = await loadGuestPage(`#t=${TOKEN}`, mockFetch({ data: withLink(link) }))
    assert.equal(state.kind, 'ready', JSON.stringify(link))
    assert.equal(state.view.canWrite, true, JSON.stringify(link))
  }
})

test('link_read_only is a known error code with a message in every locale', async () => {
  assert.ok(GUEST_ERROR_CODES.includes('link_read_only'))
  const result = await callGuest('add_expense', TOKEN, {}, mockFetch({ error: 'link_read_only' }, 403))
  assert.deepEqual(result, { ok: false, error: 'link_read_only' })
  for (const [locale, texts] of Object.entries(guestTexts)) {
    assert.ok(texts.errors.link_read_only?.trim(), `${locale}.errors.link_read_only`)
    assert.ok(texts.page.viewOnly?.trim(), `${locale}.page.viewOnly`)
  }
})

test('the trip view shows the view-only line and passes the mode to the write sections', () => {
  const view = read('components', 'guest', 'guest-trip-view.tsx')
  assert.match(view, /\{!view\.canWrite && \(\s*<p[^>]*>\s*\{texts\.page\.viewOnly\}/, 'view-only line')
  assert.match(view, /<PaymentsSection[\s\S]*?canWrite=\{view\.canWrite\}[\s\S]*?\/>/, 'payments get the mode')
  assert.match(view, /<ExpensesSection[\s\S]*?canWrite=\{view\.canWrite\}[\s\S]*?\/>/, 'expenses get the mode')
})

test('without write access there is no add-expense or mark-paid control', () => {
  const expenses = read('components', 'guest', 'expenses-section.tsx')
  // The add button and the form render only inside `canWrite && (...)`.
  const addButton = expenses.indexOf('{texts.addExpense.open}')
  const addForm = expenses.indexOf('<AddExpenseForm')
  const guardOpen = expenses.indexOf('{canWrite && (')
  assert.ok(guardOpen > -1 && guardOpen < addButton, 'add button guarded by canWrite')
  assert.match(expenses, /\{canWrite && formOpen && \(/, 'form guarded by canWrite')
  assert.ok(addForm > expenses.indexOf('{canWrite && formOpen && ('), 'AddExpenseForm inside the guard')

  const payments = read('components', 'guest', 'payments-section.tsx')
  const markPaid = payments.indexOf('{texts.payments.markPaid}')
  const paidGuard = payments.lastIndexOf('{canWrite && (', markPaid)
  assert.ok(paidGuard > -1, 'mark-paid button guarded by canWrite')
  assert.match(payments, /\{canWrite && selected && \(/, 'mark-paid form guarded by canWrite')
})
