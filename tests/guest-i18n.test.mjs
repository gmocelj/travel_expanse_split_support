// AC-6: every key in lib/i18n/guest.ts is non-empty in all 7 locales, with the
// same placeholders as English; every error code has a message.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { guestTexts, fillTemplate, pickGuestLocale } from '../lib/i18n/guest.ts'
import { GUEST_ERROR_CODES, VALIDATION_ERROR_KEYS } from '../lib/guest/errors.ts'

const LOCALES = ['en', 'sr', 'hr', 'bs', 'ru', 'de', 'es']

function flatten(value, prefix = '') {
  if (typeof value === 'string') return [[prefix, value]]
  return Object.entries(value).flatMap(([key, inner]) => flatten(inner, prefix ? `${prefix}.${key}` : key))
}

const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()

test('all 7 locales exist', () => {
  assert.deepEqual(Object.keys(guestTexts).sort(), [...LOCALES].sort())
})

test('every locale has exactly the keys of English, all non-empty', () => {
  const reference = flatten(guestTexts.en)
  assert.ok(reference.length > 60, 'suspiciously few strings')
  const referenceKeys = reference.map(([key]) => key).sort()
  for (const code of LOCALES) {
    const entries = flatten(guestTexts[code])
    assert.deepEqual(entries.map(([key]) => key).sort(), referenceKeys, `${code} keys differ from en`)
    for (const [key, value] of entries) {
      assert.ok(value.trim().length > 0, `${code}.${key} is empty`)
    }
  }
})

test('every locale uses the same placeholders as English', () => {
  const reference = new Map(flatten(guestTexts.en))
  for (const code of LOCALES) {
    for (const [key, value] of flatten(guestTexts[code])) {
      assert.deepEqual(placeholders(value), placeholders(reference.get(key)), `${code}.${key}`)
    }
  }
})

test('non-English texts are translated', () => {
  for (const code of LOCALES.filter((c) => c !== 'en')) {
    const different = flatten(guestTexts[code]).filter(([key, value]) => value !== new Map(flatten(guestTexts.en)).get(key))
    assert.ok(different.length > 50, `${code} looks untranslated`)
    assert.notEqual(guestTexts[code].invalid.title, guestTexts.en.invalid.title, code)
  }
})

test('every server error code and validation message has a text in every locale', () => {
  for (const code of LOCALES) {
    for (const key of [...GUEST_ERROR_CODES, ...VALIDATION_ERROR_KEYS]) {
      assert.ok(guestTexts[code].errors[key]?.trim(), `${code}.errors.${key}`)
    }
  }
})

test('the Serbian text is Latin script, ekavian', () => {
  const sr = flatten(guestTexts.sr).map(([, v]) => v).join(' ')
  assert.ok(!/[Ѐ-ӿ]/.test(sr), 'Cyrillic in sr')
  assert.ok(!/\b(dijeliti|vrijeme|lijepo|rješenje|podijeli)\b/i.test(sr), 'ijekavian word in sr')
})

test('placeholders are filled, and the locale is picked like the join page', () => {
  assert.equal(fillTemplate('{a} pays {b}', { a: 'Ana', b: 'Ben' }), 'Ana pays Ben')
  assert.equal(fillTemplate('{a} pays {b}', { a: '{b}', b: 'x' }), '{b} pays x')
  assert.equal(pickGuestLocale(['sr-Latn-RS', 'en']), 'sr')
  assert.equal(pickGuestLocale(['fr']), 'en')
})
