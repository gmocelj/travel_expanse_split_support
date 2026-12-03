// T30: texts of the differentiator pages (/<lang>/friends-without-app/,
// /pay-with-qr/, /scan-receipts/, /press/), the new hero, the pillar strip and
// the guest page follow-up CTA. Every locale is complete, and the copy keeps to
// the verified claims of the go-to-market plan (2026-12-03): no "first/only",
// unverified payment QR standards appear only in the standards table marked
// "being tested", no EU-hosting claim, no fixed free guest link length.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { friendsTexts } from '../lib/i18n/pages/friends.ts'
import { qrTexts } from '../lib/i18n/pages/pay-with-qr.ts'
import { receiptsTexts } from '../lib/i18n/pages/scan-receipts.ts'
import { pressTexts } from '../lib/i18n/pages/press.ts'
import { pageChrome } from '../lib/i18n/pages/chrome.ts'
import { guestTexts } from '../lib/i18n/guest.ts'
import { PAYMENT_QR_STANDARDS } from '../lib/payment-qr-standards.ts'
import { FEATURE_PAGES, SITE_PAGES, pagePlacement } from '../lib/site-pages.ts'
import { STORE_PLACEMENTS, campaignName } from '../lib/store-links.ts'

const LOCALES = ['en', 'sr', 'hr', 'bs', 'ru', 'de', 'es']
const PAGES = { friendsTexts, qrTexts, receiptsTexts, pressTexts, pageChrome }

function flatten(value, prefix = '') {
  if (typeof value === 'string') return [[prefix, value]]
  return Object.entries(value).flatMap(([key, inner]) => flatten(inner, prefix ? `${prefix}.${key}` : key))
}

const dictionary = async (locale) => (await import(`../lib/i18n/dictionaries/${locale}.ts`))[locale]

/** Every new or changed text of one locale, as [key, text]. */
async function newCopy(locale, { withStandardsTable = false } = {}) {
  const d = await dictionary(locale)
  const qr = structuredClone(qrTexts[locale])
  if (!withStandardsTable) delete qr.standards
  return [
    ...flatten({ hero: { titleStart: d.hero.titleStart, titleHighlight: d.hero.titleHighlight, subtitle: d.hero.subtitle } }),
    ...flatten({ pillars: d.pillars }),
    ...flatten({ guestFaq: d.faq.items.find((item) => item.id === 'guestLink') ?? {} }),
    ...flatten({ friends: friendsTexts[locale], qr, receipts: receiptsTexts[locale], press: pressTexts[locale], chrome: pageChrome[locale] }),
    ...flatten({ guestFollowUp: guestTexts[locale].followUp }),
  ]
}

// Superlative / uniqueness words per language (letters around the word must not be letters).
const FORBIDDEN = [
  'first', 'only', 'unique', 'best', 'jedini', 'jedina', 'jedino', 'jedinstven', 'jedinstvena', 'prvi', 'prva', 'prvo',
  'najbolji', 'najbolja', 'erste', 'erster', 'einzige', 'einzigartig', 'beste', 'primero', 'primera', 'único', 'única',
  'solo', 'mejor', 'первый', 'первое', 'единственный', 'единственное', 'только', 'уникальный', 'лучший',
]
const forbiddenWord = new RegExp(`(?<!\\p{L})(${FORBIDDEN.join('|')})(?!\\p{L})`, 'iu')
const euHosting = /(EU|E\.U\.|Europ\p{L}*|ЕС|Евро\p{L}*)[^.]{0,40}(host|server|Server|servid|сервер)|(host|server|Server|servid|сервер)\p{L}*[^.]{0,40}(\bEU\b|Europ|\bЕС\b|Евро)/iu
const UNVERIFIED_STANDARD = /EPC|GiroCode|SEPA|SPAYD|QR Platba|ZBP|QR-bill|QR-Rechnung|QR-factura|QR-factur|QR-račun|Swiss QR|швейцар/i

test('all 7 locales exist for every page text', () => {
  for (const [name, texts] of Object.entries(PAGES)) {
    assert.deepEqual(Object.keys(texts).sort(), [...LOCALES].sort(), name)
  }
})

test('every locale has exactly the keys of English, all non-empty, and translated', () => {
  for (const [name, texts] of Object.entries(PAGES)) {
    const reference = flatten(texts.en)
    const referenceKeys = reference.map(([key]) => key).sort()
    for (const code of LOCALES) {
      const entries = flatten(texts[code])
      assert.deepEqual(entries.map(([key]) => key).sort(), referenceKeys, `${name}.${code} keys differ from en`)
      for (const [key, value] of entries) assert.ok(value.trim().length > 0, `${name}.${code}.${key} is empty`)
      if (code !== 'en') {
        const english = new Map(reference)
        const translated = entries.filter(([key, value]) => value !== english.get(key)).length
        assert.ok(translated > entries.length / 2, `${name}.${code} looks untranslated`)
      }
    }
  }
})

test('feature pages follow the template: 3 steps, a limits box, 3-4 questions', () => {
  for (const texts of [friendsTexts, qrTexts, receiptsTexts]) {
    for (const code of LOCALES) {
      const t = texts[code]
      assert.equal(t.steps.length, 3, `${code}: steps`)
      assert.ok(t.limits.length >= 3, `${code}: the honest limits box needs its points`)
      assert.ok(t.faq.length >= 3 && t.faq.length <= 4, `${code}: 3-4 questions`)
      assert.ok(t.meta.title.length <= 70, `${code}: title "${t.meta.title}" is long for search results`)
      assert.ok(t.meta.description.length <= 170, `${code}: description is long for search results`)
    }
  }
})

test('the Serbian texts are Latin script and ekavian', async () => {
  const sr = (await newCopy('sr', { withStandardsTable: true })).map(([, v]) => v).join(' ')
  assert.ok(!/[Ѐ-ӿ]/.test(sr), 'Cyrillic in sr')
  assert.ok(!/(?<!\p{L})(dijeli\p{L}*|podijeli\p{L}*|vrijeme|lijep\p{L}*|rješenje|uvijek|mjesto|provjer\p{L}*|bilježi\p{L}*|preuzmi na app storeu)(?!\p{L})/iu.test(sr), 'ijekavian word in sr')
})

test('the Bosnian and Croatian texts are ijekavian', async () => {
  for (const code of ['hr', 'bs']) {
    const text = (await newCopy(code, { withStandardsTable: true })).map(([, v]) => v).join(' ')
    assert.ok(!/(?<!\p{L})(deli\p{L}*|podeli\p{L}*|vreme|lepo|rešenje|uvek|mesto|proveri\p{L}*|beleži\p{L}*)(?!\p{L})/iu.test(text), `ekavian word in ${code}`)
  }
})

for (const locale of LOCALES) {
  test(`${locale}: no "first/only/best/unique" claim and no EU-hosting claim in the new copy`, async () => {
    for (const [key, text] of await newCopy(locale, { withStandardsTable: true })) {
      assert.equal(forbiddenWord.exec(text)?.[0], undefined, `${key}: "${text}"`)
      assert.ok(!euHosting.test(text), `${key} claims EU hosting: "${text}"`)
    }
  })

  test(`${locale}: unverified payment QR standards only in the standards table, marked "being tested"`, async () => {
    for (const [key, text] of await newCopy(locale)) {
      assert.ok(!UNVERIFIED_STANDARD.test(text), `${key} names an unverified standard: "${text}"`)
    }
    const s = qrTexts[locale].standards
    assert.ok(s.testing.trim() && s.tested.trim() && s.note.trim())
    assert.notEqual(s.testing, s.tested)
  })

  test(`${locale}: the free guest link length is not hard-coded`, async () => {
    for (const [key, text] of await newCopy(locale, { withStandardsTable: true })) {
      assert.ok(!/(?<!\d)15(?!\d)/.test(text), `${key} names the free length (server setting): "${text}"`)
    }
  })

  test(`${locale}: landing hero names friends, pillar strip has three items, guest link FAQ exists`, async () => {
    const d = await dictionary(locale)
    assert.deepEqual(Object.keys(d.pillars.items).sort(), ['friends', 'qr', 'receipts'])
    const guestFaq = d.faq.items.find((item) => item.id === 'guestLink')
    assert.ok(guestFaq, 'the guest link question is in the landing FAQ')
  })

  test(`${locale}: the landing bank QR feature marks EPC as being tested`, async () => {
    const d = await dictionary(locale)
    for (const text of [d.features.items.qrPay.description, ...d.schema.featureList]) {
      if (!/EPC/.test(text)) continue
      const note = qrTexts[locale].standards.testing.toLowerCase()
      assert.ok(text.toLowerCase().includes(note), `EPC without the "${note}" note: "${text}"`)
    }
  })
}

test('only the Serbian IPS QR is marked as tested with a bank app', () => {
  const tested = PAYMENT_QR_STANDARDS.filter((s) => s.status === 'tested').map((s) => s.key)
  assert.deepEqual(tested, ['ips'])
  assert.deepEqual(PAYMENT_QR_STANDARDS.map((s) => s.currency), ['RSD', 'EUR', 'CZK', 'PLN', 'CHF'])
  for (const code of LOCALES) {
    for (const s of PAYMENT_QR_STANDARDS) assert.ok(qrTexts[code].standards.regions[s.key]?.trim(), `${code}: region of ${s.key}`)
  }
})

test('store buttons on every page carry the page placement', () => {
  const expected = {
    'friends-without-app': 'web-friends',
    'pay-with-qr': 'web-qr',
    'scan-receipts': 'web-receipts',
    press: 'web-press',
  }
  assert.deepEqual([...SITE_PAGES].sort(), Object.keys(expected).sort())
  assert.deepEqual([...FEATURE_PAGES].sort(), ['friends-without-app', 'pay-with-qr', 'scan-receipts'])
  for (const [slug, campaign] of Object.entries(expected)) {
    const placement = pagePlacement(slug)
    assert.ok(STORE_PLACEMENTS.includes(placement), slug)
    assert.equal(campaignName(placement), campaign)
  }
})
