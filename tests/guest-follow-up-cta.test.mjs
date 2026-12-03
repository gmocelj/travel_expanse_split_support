// T30 W8: after the guest's first action (an expense added or a payment marked)
// the guest page shows a follow-up card with a "Create your own trip" link to
// /open/new-trip. The page stays noindex / no-referrer (guest-robots.test.mjs),
// and the follow-up adds no third-party script or store URL.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { guestTexts } from '../lib/i18n/guest.ts'
import { GUEST_NEW_TRIP_PATH } from '../lib/guest/follow-up.ts'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (...parts) => readFileSync(path.join(root, ...parts), 'utf8')

test('the create-trip link goes to the existing /open/new-trip page', () => {
  assert.equal(GUEST_NEW_TRIP_PATH, '/open/new-trip/')
  assert.ok(existsSync(path.join(root, 'app', 'open', 'new-trip', 'page.tsx')))
})

test('every locale has the follow-up texts', () => {
  for (const [locale, texts] of Object.entries(guestTexts)) {
    for (const key of ['title', 'body', 'createTrip']) {
      assert.ok(texts.followUp?.[key]?.trim(), `${locale}.followUp.${key}`)
    }
  }
})

test('the follow-up card is shown only after a successful guest write', () => {
  const view = read('components', 'guest', 'guest-trip-view.tsx')
  // The write callback is the one place that marks the first action.
  const written = view.match(/const written = useCallback\(([\s\S]*?)\n {2}\)/)?.[1] ?? ''
  assert.match(written, /setActed\(true\)/, 'the write callback records the first action')
  assert.match(view, /useState\(false\)/, 'nothing is shown before the first action')
  assert.match(view, /\{acted && <GuestFollowUpCta /, 'the card renders only after an action')
  assert.match(view, /<GetAppCta /, 'the bottom CTA stays')
})

test('the follow-up card links to the create-trip page, with no store URL or script', () => {
  const card = read('components', 'guest', 'follow-up-cta.tsx')
  assert.match(card, /href=\{GUEST_NEW_TRIP_PATH\}/)
  assert.ok(!/apps\.apple\.com|play\.google\.com|<script|https?:\/\//.test(card))
})
