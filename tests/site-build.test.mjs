// Checks the static export in out/ (run `pnpm build` first): every landing
// page language has its own lang, title, canonical, hreflang set and
// structured data, and the sitemap lists all of them.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { homePath, localeInfo, locales } from '../lib/i18n/config.ts'
import { pagePath, SITE_PAGES } from '../lib/site-pages.ts'
import { COMPARISONS } from '../lib/compare.ts'

const SITE = 'https://trevvy.app'
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out')

// Keep in sync with localeInfo in lib/i18n/config.ts.
const LOCALES = {
  en: { dir: '', htmlLang: 'en', ogLocale: 'en_US', titleIncludes: 'Split group expenses' },
  sr: { dir: 'sr', htmlLang: 'sr-Latn', ogLocale: 'sr_RS', titleIncludes: 'Podela troškova u grupi' },
  hr: { dir: 'hr', htmlLang: 'hr', ogLocale: 'hr_HR', titleIncludes: 'Podjela troškova u grupi' },
  bs: { dir: 'bs', htmlLang: 'bs', ogLocale: 'bs_BA', titleIncludes: 'Podjela troškova u grupi' },
  ru: { dir: 'ru', htmlLang: 'ru', ogLocale: 'ru_RU', titleIncludes: 'Делите расходы' },
  de: { dir: 'de', htmlLang: 'de', ogLocale: 'de_DE', titleIncludes: 'Gruppenkosten teilen' },
  es: { dir: 'es', htmlLang: 'es', ogLocale: 'es_ES', titleIncludes: 'Divide gastos en grupo' },
}

const urlOf = (dir) => (dir ? `${SITE}/${dir}/` : `${SITE}/`)

function readPage(dir) {
  const file = path.join(outDir, dir, 'index.html')
  assert.ok(existsSync(file), `${file} is missing — run pnpm build first`)
  return readFileSync(file, 'utf8')
}

// Social profiles; the source of truth is lib/social-links.ts.
const SOCIAL = {
  Instagram: 'https://www.instagram.com/trevvy.app/',
  Facebook: 'https://www.facebook.com/people/Trevvy/61597287161160/',
}

function footerOf(html) {
  return html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? ''
}

/** The footer links to both social profiles in a new tab, with visible text and a hidden icon. */
function assertSocialLinks(html, where) {
  const footer = footerOf(html)
  for (const [name, url] of Object.entries(SOCIAL)) {
    const anchor = footer.match(new RegExp(`<a[^>]*href="${url.replaceAll('.', '\\.')}"[^>]*>([\\s\\S]*?)</a>`))
    assert.ok(anchor, `${where}: footer link to ${name} missing`)
    assert.match(anchor[0], /rel="noopener noreferrer"/, `${where}: ${name} link needs rel="noopener noreferrer"`)
    assert.match(anchor[0], /target="_blank"/, `${where}: ${name} link should open a new tab`)
    assert.ok(anchor[1].includes(name), `${where}: ${name} link needs visible text`)
    assert.match(anchor[1], /<svg[^>]*aria-hidden="true"/, `${where}: ${name} icon must be hidden from screen readers`)
  }
}

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1]),
  )
}

for (const [code, l] of Object.entries(LOCALES)) {
  test(`${code}: html lang, title and Open Graph locale`, () => {
    const html = readPage(l.dir)
    assert.match(html, new RegExp(`<html lang="${l.htmlLang}"`))
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
    assert.ok(title.includes(l.titleIncludes), `title "${title}" should include "${l.titleIncludes}"`)
    assert.match(html, new RegExp(`property="og:locale" content="${l.ogLocale}"`))
  })

  test(`${code}: canonical and full hreflang set`, () => {
    const html = readPage(l.dir)
    assert.match(html, new RegExp(`<link rel="canonical" href="${urlOf(l.dir)}"/>`))
    for (const [other, o] of Object.entries(LOCALES)) {
      assert.match(html, new RegExp(`<link rel="alternate" hrefLang="${other}" href="${urlOf(o.dir)}"/>`))
    }
    assert.match(html, new RegExp(`<link rel="alternate" hrefLang="x-default" href="${SITE}/"/>`))
  })

  test(`${code}: SoftwareApplication and FAQPage structured data in the page language`, () => {
    const blocks = jsonLd(readPage(l.dir))
    const app = blocks.find((b) => b['@type'] === 'SoftwareApplication')
    const faq = blocks.find((b) => b['@type'] === 'FAQPage')
    assert.ok(app, 'SoftwareApplication JSON-LD missing')
    assert.ok(faq, 'FAQPage JSON-LD missing')
    assert.equal(app.inLanguage, l.htmlLang)
    assert.equal(app.url, urlOf(l.dir))
    assert.equal(faq.inLanguage, l.htmlLang)
    assert.ok(faq.mainEntity.length >= 10, 'FAQ should have at least 10 questions')
  })

  test(`${code}: country examples and receipt claims match the app listing`, () => {
    const html = readPage(l.dir)
    const section = html.match(/<section id="supported-countries"[\s\S]*?<\/section>/)?.[0] ?? ''
    for (const flag of ['🇭🇷', '🇷🇸', '🇧🇦', '🇸🇮']) assert.ok(section.includes(flag), `Missing QR country ${flag}`)
    // T72: Montenegro stays hidden until 10 real receipts pass.
    assert.ok(!section.includes('🇲🇪'), 'Montenegro is not advertised until real receipts pass')
    assert.equal((section.match(/class="text-2xl"/g) ?? []).length, 4, 'Only verified country examples should be advertised')
    const blocks = jsonLd(html)
    assert.ok(!/\b27\b/.test(JSON.stringify(blocks)), 'Old coverage promise in search structured data')
    assert.ok(section.includes('OCR'), 'The country-independent OCR alternative must stay visible')
  })

  test(`${code}: header and footer show language flags alongside language text`, () => {
    const html = readPage(l.dir)
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? ''
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? ''
    assert.ok(header.includes(localeInfo[code].flag), 'Current language flag missing from header')
    for (const info of Object.values(localeInfo)) {
      assert.ok(footer.includes(info.flag), `Missing footer language flag: ${info.nativeName}`)
      assert.ok(footer.includes(info.nativeName), 'Flags must not replace readable language names')
    }
  })

  test(`${code}: Organization.sameAs lists the store listings and the social profiles`, () => {
    const org = jsonLd(readPage(l.dir)).find((b) => b['@type'] === 'Organization')
    assert.ok(org, 'Organization JSON-LD missing')
    for (const url of Object.values(SOCIAL)) assert.ok(org.sameAs.includes(url), `sameAs misses ${url}`)
  })

  test(`${code}: links to every language`, () => {
    const html = readPage(l.dir)
    for (const o of Object.values(LOCALES)) {
      assert.ok(html.includes(`href="/${o.dir ? `${o.dir}/` : ''}"`), `missing link to /${o.dir}`)
    }
  })
}

// Every page with the shared footer, in every language (owner requirement 2026-12-23).
// Legal and comparison pages exist in English only.
const FOOTER_PAGES = [
  ...locales.flatMap((locale) => [homePath(locale), ...SITE_PAGES.map((slug) => pagePath(locale, slug))]),
  '/privacy/',
  '/terms/',
  '/delete-account/',
  ...COMPARISONS.map((c) => `/compare/${c.slug}/`),
]

// noindex app-flow pages that have no footer at all (join fallback, OAuth
// callback, guest web view, store fallbacks).
const PAGES_WITHOUT_FOOTER = ['/404.html', '/auth/callback/', '/g/', '/open/new-trip/', '/open/scan/']

const dirOf = (route) => route.replace(/^\/|\/$/g, '')

for (const route of FOOTER_PAGES) {
  test(`${route}: footer links to Instagram and Facebook`, () => {
    assertSocialLinks(readPage(dirOf(route)), route)
  })
}

test('every exported page with a footer has the social links, and no other page lacks a footer', () => {
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
    )
  const routes = walk(outDir)
    .filter((file) => file.endsWith('.html'))
    .map((file) => `/${path.relative(outDir, file)}`.replace(/index\.html$/, ''))
  const withoutFooter = []
  for (const route of routes) {
    const html = readFileSync(path.join(outDir, route.endsWith('/') ? `${route}index.html` : route), 'utf8')
    if (footerOf(html) === '') withoutFooter.push(route)
    else assertSocialLinks(html, route)
  }
  assert.deepEqual(withoutFooter.sort(), [...PAGES_WITHOUT_FOOTER].sort(), 'a page lost the shared footer')
  for (const route of FOOTER_PAGES) assert.ok(routes.includes(route), `${route} is not in the export`)
})

test('legal pages stay English', () => {
  assert.match(readPage('privacy'), /<html lang="en"/)
  assert.match(readPage('delete-account'), /<html lang="en"/)
  assert.match(readPage('terms'), /<html lang="en"/)
})

test('terms page exists with canonical URL and key clauses', () => {
  const html = readPage('terms')
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}/terms/"`), 'terms canonical missing')
  assert.match(html, /renews automatically/i)
  assert.match(html, /Trip Pass/)
  assert.match(html, /Licensed Application End User License Agreement/)
  const xml = readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  assert.ok(xml.includes(`<loc>${SITE}/terms/</loc>`), 'sitemap misses /terms/')
})

test('footer links to the terms page on every landing page', () => {
  for (const l of Object.values(LOCALES)) {
    assert.ok(readPage(l.dir).includes('href="/terms/"'), `footer terms link missing on /${l.dir}`)
  }
})

test('sitemap lists every landing page with hreflang alternates', () => {
  const xml = readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  for (const l of Object.values(LOCALES)) {
    assert.ok(xml.includes(`<loc>${urlOf(l.dir)}</loc>`), `sitemap misses ${urlOf(l.dir)}`)
  }
  assert.ok(xml.includes(`hreflang="x-default" href="${SITE}/"`))
})

test('Google Play icon uses the fixed path', () => {
  const html = readPage('')
  assert.ok(!html.includes('M3.18 23.76'), 'the broken Google Play SVG path is back')
})

test('AASA is valid JSON and lists /join/*, /auth/callback and /open/*', () => {
  const file = path.join(outDir, '.well-known', 'apple-app-site-association')
  assert.ok(existsSync(file), 'AASA missing from the export')
  const aasa = JSON.parse(readFileSync(file, 'utf8'))
  const details = aasa.applinks.details
  assert.equal(details.length, 1)
  assert.deepEqual(details[0].appIDs, ['QJGNU5HT8M.com.gmocelj.travelexpanseSplit'])
  const paths = details[0].components.map((c) => c['/'])
  assert.deepEqual(paths, ['/join/*', '/auth/callback', '/open/*'])
})

for (const action of ['scan', 'new-trip']) {
  test(`out/open/${action}/index.html exists with noindex`, () => {
    const html = readPage(`open/${action}`)
    assert.match(html, /<meta name="robots" content="noindex/)
  })
}

test('sitemap does not list /open/', () => {
  const xml = readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  assert.ok(!xml.includes('/open/'), 'store link fallback pages must stay out of the sitemap')
})

test('join fallback still renders store buttons', () => {
  const src = readFileSync(path.join(outDir, '..', 'app', 'not-found-client.tsx'), 'utf8')
  assert.ok(src.includes('<StoreButtons'), 'JoinPage should use StoreButtons')
  const buttons = readFileSync(path.join(outDir, '..', 'components', 'store-buttons.tsx'), 'utf8')
  assert.ok(buttons.includes('appStoreUrl(placement)'))
  assert.ok(buttons.includes('googlePlayUrl(placement)'))
})

test('store URLs are built only in lib/store-links.ts', () => {
  const root = path.join(outDir, '..')
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
    )
  for (const file of [...walk(path.join(root, 'app')), ...walk(path.join(root, 'components'))]) {
    if (!/\.(tsx?|mjs)$/.test(file)) continue
    const src = readFileSync(file, 'utf8')
    assert.ok(!/apps\.apple\.com|play\.google\.com/.test(src), `${file} hard-codes a store URL`)
  }
})

test('landing page store buttons carry a Play referrer with the placement', () => {
  const html = readPage('')
  // 'menu' (mobile) is only rendered after opening the menu, so it is not in the static HTML.
  for (const placement of ['header', 'hero', 'cta', 'footer']) {
    const referrer = encodeURIComponent(
      `utm_source=trevvy.app&utm_medium=website&utm_campaign=web-${placement}`,
    )
    assert.ok(html.includes(`referrer=${referrer}`), `missing referrer for ${placement}`)
  }
})
