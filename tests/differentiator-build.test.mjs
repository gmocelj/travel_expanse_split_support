// T30: the static export (run `pnpm build` first) contains the differentiator
// pages and the press page in all 7 languages, with lang, canonical, hreflang,
// valid structured data (FAQPage, BreadcrumbList, SoftwareApplication), the
// limits box, store buttons with the page placement, and sitemap entries.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync } from 'node:fs'
import { friendsTexts } from '../lib/i18n/pages/friends.ts'
import { qrTexts } from '../lib/i18n/pages/pay-with-qr.ts'
import { receiptsTexts } from '../lib/i18n/pages/scan-receipts.ts'

const SITE = 'https://trevvy.app'
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out')

const HTML_LANG = { en: 'en', sr: 'sr-Latn', hr: 'hr', bs: 'bs', ru: 'ru', de: 'de', es: 'es' }
const FEATURE_PAGES = {
  'friends-without-app': { texts: friendsTexts, campaign: 'web-friends' },
  'pay-with-qr': { texts: qrTexts, campaign: 'web-qr' },
  'scan-receipts': { texts: receiptsTexts, campaign: 'web-receipts' },
}
const ALL_PAGES = [...Object.keys(FEATURE_PAGES), 'press']

const pathOf = (locale, slug) => (locale === 'en' ? `/${slug}/` : `/${locale}/${slug}/`)
const urlOf = (locale, slug) => `${SITE}${pathOf(locale, slug)}`

function readOut(urlPath) {
  const file = path.join(outDir, urlPath, 'index.html')
  assert.ok(existsSync(file), `${file} is missing — run pnpm build first`)
  return readFileSync(file, 'utf8')
}

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
}

const referrer = (campaign) =>
  encodeURIComponent(`utm_source=trevvy.app&utm_medium=website&utm_campaign=${campaign}`)

for (const slug of ALL_PAGES) {
  for (const [locale, htmlLang] of Object.entries(HTML_LANG)) {
    test(`${pathOf(locale, slug)}: lang, one h1, canonical and full hreflang set`, () => {
      const html = readOut(pathOf(locale, slug))
      assert.match(html, new RegExp(`<html lang="${htmlLang}"`))
      assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'exactly one h1')
      assert.ok(html.includes(`<link rel="canonical" href="${urlOf(locale, slug)}"/>`), 'canonical')
      for (const other of Object.keys(HTML_LANG)) {
        assert.ok(html.includes(`<link rel="alternate" hrefLang="${other}" href="${urlOf(other, slug)}"/>`), `hreflang ${other}`)
      }
      assert.ok(html.includes(`<link rel="alternate" hrefLang="x-default" href="${urlOf('en', slug)}"/>`), 'x-default')
      assert.ok(!/<meta name="robots" content="noindex/.test(html), 'must be indexable')
    })

    test(`${pathOf(locale, slug)}: store buttons carry the page placement`, () => {
      const html = readOut(pathOf(locale, slug))
      const campaign = FEATURE_PAGES[slug]?.campaign ?? 'web-press'
      assert.ok(html.includes(`referrer=${referrer(campaign)}`), `Play referrer ${campaign}`)
      assert.ok(html.includes(`ct=${campaign}`), `App Store campaign ${campaign}`)
    })
  }
}

for (const [slug, { texts }] of Object.entries(FEATURE_PAGES)) {
  for (const [locale, htmlLang] of Object.entries(HTML_LANG)) {
    test(`${pathOf(locale, slug)}: FAQPage, BreadcrumbList and SoftwareApplication structured data`, () => {
      const blocks = jsonLd(readOut(pathOf(locale, slug)))
      const faq = blocks.find((b) => b['@type'] === 'FAQPage')
      const crumbs = blocks.find((b) => b['@type'] === 'BreadcrumbList')
      const app = blocks.find((b) => b['@type'] === 'SoftwareApplication')
      assert.ok(faq && crumbs && app, 'all three blocks present')
      assert.equal(faq.inLanguage, htmlLang)
      assert.deepEqual(
        faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
        texts[locale].faq.map((q) => [q.question, q.answer]),
        'FAQPage matches the questions shown on the page',
      )
      assert.deepEqual(
        crumbs.itemListElement.map((i) => i.position),
        [1, 2],
      )
      assert.equal(crumbs.itemListElement[1].item, urlOf(locale, slug))
      assert.deepEqual(app.operatingSystem, ['iOS', 'Android'])
      assert.equal(app.inLanguage, htmlLang)
      assert.equal(app.offers.price, '0')
      assert.ok(!('aggregateRating' in app), 'no rating markup on these pages')
    })

    test(`${pathOf(locale, slug)}: the limits box and every question are visible on the page`, () => {
      const html = readOut(pathOf(locale, slug))
      const decode = (s) => s.replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&')
      const text = decode(html)
      assert.match(html, /<aside[^>]*aria-labelledby="limits"/)
      for (const item of texts[locale].limits) assert.ok(text.includes(item), `limit missing: ${item}`)
      for (const q of texts[locale].faq) assert.ok(text.includes(q.question), `question missing: ${q.question}`)
    })
  }
}

test('pay-with-qr: the standards table marks every format but IPS as being tested', () => {
  for (const locale of Object.keys(HTML_LANG)) {
    const html = readOut(pathOf(locale, 'pay-with-qr'))
    const table = html.match(/<table[\s\S]*?<\/table>/)?.[0] ?? ''
    assert.match(table, /<caption/)
    assert.equal((table.match(/<tr/g) ?? []).length, 6, `${locale}: header + 5 formats`)
    const s = qrTexts[locale].standards
    assert.equal(table.split(s.tested).length - 1, 1, `${locale}: one tested format`)
    assert.equal(table.split(s.testing).length - 1, 4, `${locale}: four formats being tested`)
  }
})

test('scan-receipts: the country table reuses the landing country texts', async () => {
  for (const locale of Object.keys(HTML_LANG)) {
    const { [locale]: d } = await import(`../lib/i18n/dictionaries/${locale}.ts`)
    const html = readOut(pathOf(locale, 'scan-receipts')).replaceAll('&#x27;', "'")
    for (const code of ['HR', 'ME', 'RS', 'BA', 'SI']) {
      assert.ok(html.includes(d.countries.details[code]), `${locale}: ${code} details`)
    }
  }
})

test('landing pages link to the three pillar pages in their language', () => {
  for (const locale of Object.keys(HTML_LANG)) {
    const html = readOut(locale === 'en' ? '' : locale)
    for (const slug of Object.keys(FEATURE_PAGES)) {
      assert.ok(html.includes(`href="${pathOf(locale, slug)}"`), `${locale}: link to ${slug}`)
    }
    assert.ok(html.includes(`href="${pathOf(locale, 'press')}"`), `${locale}: footer link to press`)
  }
})

test('the sitemap lists every new page with hreflang alternates', () => {
  const xml = readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  for (const slug of ALL_PAGES) {
    for (const locale of Object.keys(HTML_LANG)) {
      assert.ok(xml.includes(`<loc>${urlOf(locale, slug)}</loc>`), `sitemap misses ${urlOf(locale, slug)}`)
    }
    assert.ok(xml.includes(`hreflang="x-default" href="${urlOf('en', slug)}"`), `x-default of ${slug}`)
  }
})
