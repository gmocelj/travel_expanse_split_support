// AC-5: user text is rendered as text only under app/g and components/guest,
// and the page refuses to render inside a frame.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isFramed } from '../lib/guest/frame-guard.ts'
import { buildGuestView } from '../lib/guest/view-model.ts'
import { parseGuestTrip } from '../lib/guest/api.ts'
import { tripDocument } from './guest-helpers.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

function sourceFiles(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) return sourceFiles(full)
    return /\.(tsx?|jsx?|mjs)$/.test(name) ? [full] : []
  })
}

const scanned = [...sourceFiles(path.join(root, 'app', 'g')), ...sourceFiles(path.join(root, 'components', 'guest'))]

test('the scan covers the guest route and the guest components', () => {
  const rel = scanned.map((f) => path.relative(root, f))
  assert.ok(rel.some((f) => f.startsWith(path.join('app', 'g'))), 'no files under app/g')
  assert.ok(rel.some((f) => f.startsWith(path.join('components', 'guest'))), 'no files under components/guest')
})

test('no dangerouslySetInnerHTML, innerHTML, outerHTML, insertAdjacentHTML, document.write or eval', () => {
  const forbidden = [
    /dangerouslySetInnerHTML/,
    /\.innerHTML\b/,
    /\.outerHTML\b/,
    /insertAdjacentHTML/,
    /document\.write/,
    /\beval\s*\(/,
    /new\s+Function\s*\(/,
  ]
  for (const file of scanned) {
    const source = readFileSync(file, 'utf8')
    for (const pattern of forbidden) {
      assert.ok(!pattern.test(source), `${path.relative(root, file)} matches ${pattern}`)
    }
  }
})

test('a script in a name stays a plain string in the view model', () => {
  const hostile = structuredClone(tripDocument)
  hostile.trip.name = '<script>alert(1)</script>'
  hostile.participants[0].name = '<img src=x onerror=alert(1)>'
  hostile.expenses[0].name = '"><svg onload=alert(1)>'
  const view = buildGuestView(parseGuestTrip(hostile))
  assert.equal(view.tripName, '<script>alert(1)</script>')
  assert.ok(view.balances.some((b) => b.name === '<img src=x onerror=alert(1)>'))
  assert.ok(view.expenses.some((e) => e.name === '"><svg onload=alert(1)>'))
})

test('frame guard: framed when top differs from self, fails closed when top is unreadable', () => {
  const self = {}
  assert.equal(isFramed({ self, top: self }), false)
  assert.equal(isFramed({ self, top: {} }), true)
  const blocked = {
    self,
    get top() {
      throw new Error('SecurityError')
    },
  }
  assert.equal(isFramed(blocked), true)
  assert.equal(isFramed({ self, top: null }), true)
})
