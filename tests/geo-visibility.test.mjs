// AI search visibility (GEO audit 2026-12-11), on the static export (run
// `pnpm build` first):
// - one definition of Trevvy per language, used word for word as the hero
//   lead, the answer to "What is Trevvy?", the SoftwareApplication
//   description and the press short description, so assistants tie every
//   mention to one entity;
// - no aggregateRating until real ratings meet the markup rules (GTM §3.5);
// - Organization.sameAs links the store listings and the social profiles;
// - comparison pages carry a BreadcrumbList;
// - /llms.txt is generated from the same texts.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync } from 'node:fs'
import { entityDefinition } from '../lib/i18n/entity.ts'
import { pressTexts } from '../lib/i18n/pages/press.ts'
import { COMPARISONS } from '../lib/compare.ts'
import { APP_STORE_ID, PLAY_PACKAGE } from '../lib/store-links.ts'

const SITE = 'https://trevvy.app'
const LOCALES = ['en', 'sr', 'hr', 'bs', 'ru', 'de', 'es']
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out')

const homePath = (locale) => (locale === 'en' ? '/' : `/${locale}/`)
const decode = (s) =>
  s.replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>')

function readOut(urlPath, file = 'index.html') {
  const full = path.join(outDir, urlPath, file)
  assert.ok(existsSync(full), `${full} is missing — run pnpm build first`)
  return readFileSync(full, 'utf8')
}

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
}

const dictionary = async (locale) => (await import(`../lib/i18n/dictionaries/${locale}.ts`))[locale]

test('every language has a definition that names Trevvy in its first words', () => {
  assert.deepEqual(Object.keys(entityDefinition).sort(), [...LOCALES].sort())
  for (const locale of LOCALES) {
    const text = entityDefinition[locale]
    assert.ok(text.startsWith('Trevvy '), `${locale}: starts with the name`)
    const words = text.split(/\s+/).length
    assert.ok(words >= 25 && words <= 60, `${locale}: ${words} words, want a quotable 25–60`)
  }
})

for (const locale of LOCALES) {
  test(`${locale}: the definition is the hero lead, the "What is Trevvy?" answer and the press short description`, async () => {
    const d = await dictionary(locale)
    assert.equal(d.hero.subtitle, entityDefinition[locale])
    assert.equal(d.faq.items[0].answer, entityDefinition[locale])
    assert.equal(pressTexts[locale].short, entityDefinition[locale])
  })

  test(`${homePath(locale)}: the definition is visible and is the SoftwareApplication description`, () => {
    const html = readOut(homePath(locale))
    assert.ok(decode(html).includes(entityDefinition[locale]), 'definition visible in the served HTML')
    const app = jsonLd(html).find((b) => b['@type'] === 'SoftwareApplication')
    assert.equal(app.description, entityDefinition[locale])
  })

  test(`${homePath(locale)}: no rating markup, and the organisation links its store listings and social profiles`, () => {
    const blocks = jsonLd(readOut(homePath(locale)))
    for (const block of blocks) assert.ok(!('aggregateRating' in block), `${block['@type']} has aggregateRating`)
    const org = blocks.find((b) => b['@type'] === 'Organization')
    assert.deepEqual(org.sameAs, [
      `https://apps.apple.com/app/trevvy/id${APP_STORE_ID}`,
      `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`,
      'https://www.instagram.com/trevvy.app/',
      'https://www.facebook.com/people/Trevvy/61597287161160/',
    ])
  })
}

for (const c of COMPARISONS) {
  test(`/compare/${c.slug}/: BreadcrumbList from home to the page`, () => {
    const crumbs = jsonLd(readOut(`/compare/${c.slug}/`)).find((b) => b['@type'] === 'BreadcrumbList')
    assert.ok(crumbs, 'BreadcrumbList present')
    assert.deepEqual(
      crumbs.itemListElement.map((i) => [i.position, i.item]),
      [
        [1, `${SITE}/`],
        [2, `${SITE}/compare/${c.slug}/`],
      ],
    )
    assert.equal(crumbs.itemListElement[1].name, c.h1)
  })
}

test('/llms.txt: definition, key facts and absolute links to the main pages', () => {
  const text = readOut('/', 'llms.txt')
  assert.ok(text.startsWith('# Trevvy\n'), 'starts with the H1 the llms.txt format expects')
  assert.ok(text.includes(`> ${entityDefinition.en}`), 'definition as the summary blockquote')
  for (const fact of pressTexts.en.facts) assert.ok(text.includes(fact), `fact missing: ${fact}`)
  for (const page of ['/friends-without-app/', '/pay-with-qr/', '/scan-receipts/', '/press/', ...COMPARISONS.map((c) => `/compare/${c.slug}/`)]) {
    assert.ok(text.includes(`(${SITE}${page})`), `link missing: ${page}`)
  }
  assert.doesNotMatch(text, /<[a-z]/i, 'plain Markdown, no HTML')
})
