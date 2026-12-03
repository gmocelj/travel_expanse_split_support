// T27 rule 8 (client report F1): the token leaves the address bar after load,
// survives a reload of the same tab through sessionStorage, and is written
// nowhere else. Also the meta CSP directives that work in a <meta> tag.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { createGuestTokenSource, TOKEN_STORAGE_KEY } from '../lib/guest/token-store.ts'
import { TOKEN } from './guest-helpers.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OTHER = 'other_link_token_'.padEnd(43, 'y')

function memoryStorage() {
  const items = new Map()
  return {
    items,
    getItem: (key) => (items.has(key) ? items.get(key) : null),
    setItem: (key, value) => void items.set(key, String(value)),
    removeItem: (key) => void items.delete(key),
  }
}

/** A tab: location + history whose replaceState rewrites the URL, + sessionStorage. */
function tab(hash, storage = memoryStorage()) {
  const location = { pathname: '/g/', search: '', hash }
  const replaced = []
  const history = {
    replaceState(_data, _unused, url) {
      replaced.push(url)
      const parsed = new URL(url, 'https://trevvy.app')
      location.pathname = parsed.pathname
      location.search = parsed.search
      location.hash = parsed.hash
    },
  }
  return { location, history, storage, replaced }
}

test('the fragment token is returned, stored per tab and removed from the address bar', () => {
  const t = tab(`#t=${TOKEN}`)
  const token = createGuestTokenSource(t)()
  assert.equal(token, TOKEN)
  assert.deepEqual(t.replaced, ['/g/'])
  assert.equal(t.location.hash, '')
  assert.equal(t.storage.getItem(TOKEN_STORAGE_KEY), TOKEN)
})

test('the query string is kept when the fragment is removed', () => {
  const t = tab(`#t=${TOKEN}`)
  t.location.search = '?lang=de'
  createGuestTokenSource(t)()
  assert.deepEqual(t.replaced, ['/g/?lang=de'])
})

test('later reads in the same page and a reload of the tab use sessionStorage', () => {
  const first = tab(`#t=${TOKEN}`)
  const source = createGuestTokenSource(first)
  source()
  assert.equal(source(), TOKEN, 'polling after the fragment is gone')

  const reloaded = tab('', first.storage)
  assert.equal(createGuestTokenSource(reloaded)(), TOKEN, 'reload in the same tab')
  assert.deepEqual(reloaded.replaced, [], 'nothing to remove after a reload')
})

test('a new tab without the fragment has no token', () => {
  assert.equal(createGuestTokenSource(tab(''))(), null)
})

test('another link opened in the same tab replaces the stored token', () => {
  const t = tab(`#t=${TOKEN}`)
  const source = createGuestTokenSource(t)
  source()
  t.location.hash = `#t=${OTHER}`
  assert.equal(source(), OTHER)
  assert.equal(t.storage.getItem(TOKEN_STORAGE_KEY), OTHER)
  assert.equal(t.location.hash, '')
})

test('a malformed fragment is invalid and forgets the stored token', () => {
  const t = tab(`#t=${TOKEN}`)
  const source = createGuestTokenSource(t)
  source()
  t.location.hash = '#t=short'
  assert.equal(source(), null)
  assert.equal(t.storage.getItem(TOKEN_STORAGE_KEY), null)
  assert.equal(source(), null, 'still invalid on the next poll')
})

test('a malformed stored value is ignored', () => {
  const storage = memoryStorage()
  storage.setItem(TOKEN_STORAGE_KEY, 'not a token')
  assert.equal(createGuestTokenSource(tab('', storage))(), null)
})

test('without usable sessionStorage the token is kept in memory for this page', () => {
  const throwing = {
    getItem() {
      throw new Error('SecurityError')
    },
    setItem() {
      throw new Error('QuotaExceededError')
    },
    removeItem() {
      throw new Error('SecurityError')
    },
  }
  for (const storage of [throwing, null]) {
    const t = tab(`#t=${TOKEN}`, storage)
    const source = createGuestTokenSource(t)
    assert.equal(source(), TOKEN)
    assert.equal(t.location.hash, '')
    assert.equal(source(), TOKEN, 'next poll')
  }
})

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) return sourceFiles(full)
    return /\.(tsx?|jsx?|mjs)$/.test(name) ? [full] : []
  })
}

test('the token is never written to localStorage or cookies; sessionStorage only in token-store', () => {
  const files = ['app', 'components', 'lib'].flatMap((dir) => sourceFiles(path.join(root, dir)))
  for (const file of files) {
    const source = readFileSync(file, 'utf8')
    const rel = path.relative(root, file)
    assert.ok(!/localStorage|document\.cookie|indexedDB/.test(source), `${rel} uses persistent storage`)
    if (rel !== path.join('lib', 'guest', 'token-store.ts')) {
      assert.ok(!/sessionStorage/.test(source), `${rel} touches sessionStorage`)
    }
  }
})

test('the guest page reads the token through the token source, not straight from location.hash', () => {
  const hook = readFileSync(path.join(root, 'components', 'guest', 'use-guest-trip.ts'), 'utf8')
  assert.match(hook, /createGuestTokenSource\(/)
  assert.doesNotMatch(hook, /location\.hash/)
})

test('the meta CSP has base-uri, form-action and object-src', () => {
  const layout = readFileSync(path.join(root, 'app', 'layout.tsx'), 'utf8')
  const csp = layout.match(/httpEquiv="Content-Security-Policy"\s+content="([^"]+)"/)
  assert.ok(csp, 'meta CSP present')
  const directives = csp[1].split(';').map((d) => d.trim())
  for (const expected of ["base-uri 'none'", "form-action 'self'", "object-src 'none'"]) {
    assert.ok(directives.includes(expected), expected)
  }
})
