// AC-7: /g/ is disallowed in robots, kept out of the sitemap, and the guest
// layout sets noindex and the no-referrer policy (source and built page).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (...parts) => readFileSync(path.join(root, ...parts), 'utf8')

test('app/robots.ts disallows /g/', () => {
  const source = read('app', 'robots.ts')
  const disallow = source.match(/disallow:\s*\[([^\]]*)\]/)?.[1] ?? ''
  assert.match(disallow, /'\/g\/'/)
  assert.doesNotMatch(disallow, /'\/_next\/'/, 'CSS and JS under /_next/ must stay crawlable (SEO pass 2026-12-03)')
})

test('the sitemap does not list /g/', () => {
  assert.ok(!read('app', 'sitemap.ts').includes('/g/'))
})

test('app/g/layout.tsx is a server component whose metadata has noindex and no-referrer', () => {
  const source = read('app', 'g', 'layout.tsx')
  assert.ok(!/['"]use client['"]/.test(source), 'layout must stay a server component')
  assert.match(source, /export const metadata/)
  assert.match(source, /robots:\s*\{[^}]*index:\s*false/)
  assert.match(source, /referrer:\s*'no-referrer'/)
})

test('the built page carries noindex and the no-referrer policy (run pnpm build first)', () => {
  const file = path.join(root, 'out', 'g', 'index.html')
  assert.ok(existsSync(file), `${file} is missing — run pnpm build first`)
  const html = readFileSync(file, 'utf8')
  assert.match(html, /<meta name="robots" content="noindex/)
  assert.match(html, /<meta name="referrer" content="no-referrer"/)
})

test('the built robots.txt disallows /g/ (run pnpm build first)', () => {
  const file = path.join(root, 'out', 'robots.txt')
  assert.ok(existsSync(file), `${file} is missing — run pnpm build first`)
  assert.match(readFileSync(file, 'utf8'), /Disallow: \/g\//)
})
