// SEO and social metadata of every page in the static export (run `pnpm build`
// first). Metadata must be in the served HTML, so these tests read out/*.html,
// never the DOM.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { COMPARISON_PAGES_APPROVED } from '../lib/compare.ts'
import { locales } from '../lib/i18n/config.ts'

const SITE = 'https://trevvy.app'
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'out')

const decode = (s) =>
  s.replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>')

function htmlFiles(dir = outDir) {
  assert.ok(existsSync(dir), `${dir} is missing — run pnpm build first`)
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return entry.name === '_next' ? [] : htmlFiles(full)
    return entry.name.endsWith('.html') ? [full] : []
  })
}

/** Public path a built file is served at (GitHub Pages: folder/index.html → folder/). */
function servedPath(file) {
  const rel = path.relative(outDir, file).split(path.sep).join('/')
  if (rel === 'index.html') return '/'
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`
  return `/${rel}`
}

function head(html) {
  return html.slice(0, html.indexOf('</head>'))
}

function meta(html, attr, key) {
  const tag = head(html).match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))
  return tag ? decode(tag[1]) : undefined
}

const title = (html) => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
const canonical = (html) => html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
const isNoindex = (html) => /<meta name="robots" content="[^"]*noindex/.test(html)
const jsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]))

function pngSize(file) {
  const buf = readFileSync(file)
  assert.equal(buf.subarray(1, 4).toString('latin1'), 'PNG', `${file} is not a PNG`)
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
}

const pages = htmlFiles().map((file) => ({ file, path: servedPath(file), html: readFileSync(file, 'utf8') }))
const pageAt = (p) => {
  const page = pages.find((x) => x.path === p)
  assert.ok(page, `no built page at ${p}`)
  return page.html
}

const NOINDEX_PREFIXES = ['/g/', '/open/', '/auth/', '/404.html', ...(COMPARISON_PAGES_APPROVED ? [] : ['/compare/'])]
const expectedNoindex = (p) => NOINDEX_PREFIXES.some((prefix) => p.startsWith(prefix))

test('the export has no soft-404 copies of the not-found page', () => {
  assert.ok(existsSync(path.join(outDir, '404.html')), 'GitHub Pages serves 404.html with status 404')
  for (const copy of ['404', '_not-found']) {
    assert.ok(!existsSync(path.join(outDir, copy, 'index.html')), `out/${copy}/index.html would be served with status 200`)
  }
})

for (const page of pages) {
  test(`${page.path}: title, description and absolute self canonical`, () => {
    const t = title(page.html)
    assert.ok(t, 'no <title>')
    assert.ok(t.length <= 60, `title "${t}" is ${t.length} chars`)
    const d = meta(page.html, 'name', 'description') ?? ''
    assert.ok(d.length >= 120 && d.length <= 155, `description is ${d.length} chars: "${d}"`)
    assert.equal(canonical(page.html), `${SITE}${page.path}`)
    assert.ok(!/<meta name="keywords"/.test(page.html), 'meta keywords is ignored by engines; remove it')
  })

  test(`${page.path}: Open Graph and Twitter card in the static HTML`, () => {
    assert.ok(meta(page.html, 'property', 'og:title'), 'og:title')
    assert.ok(meta(page.html, 'property', 'og:description'), 'og:description')
    assert.equal(meta(page.html, 'property', 'og:url'), `${SITE}${page.path}`)
    assert.ok(['website', 'article'].includes(meta(page.html, 'property', 'og:type')), 'og:type')
    assert.equal(meta(page.html, 'property', 'og:site_name'), 'Trevvy')
    assert.equal(meta(page.html, 'name', 'twitter:card'), 'summary_large_image')
    const image = meta(page.html, 'property', 'og:image') ?? ''
    assert.ok(image.startsWith(`${SITE}/og/`), `og:image "${image}" must be an absolute /og/ image`)
    assert.equal(meta(page.html, 'name', 'twitter:image'), image)
    assert.equal(meta(page.html, 'property', 'og:image:width'), '1200')
    assert.equal(meta(page.html, 'property', 'og:image:height'), '630')
    const file = path.join(outDir, image.slice(SITE.length))
    assert.ok(existsSync(file), `${file} missing`)
    assert.deepEqual(pngSize(file), { width: 1200, height: 630 })
    assert.ok(statSync(file).size < 1024 * 1024, `${file} is over 1 MB`)
  })

  test(`${page.path}: robots says ${expectedNoindex(page.path) ? 'noindex' : 'index'}, once`, () => {
    assert.equal(isNoindex(page.html), expectedNoindex(page.path))
    assert.ok((page.html.match(/<meta name="robots"/g) ?? []).length <= 1, 'conflicting robots meta tags')
  })
}

test('titles and descriptions are unique across pages', () => {
  const seen = new Map()
  for (const page of pages) {
    for (const value of [title(page.html), meta(page.html, 'name', 'description')]) {
      assert.ok(!seen.has(value), `"${value}" on ${page.path} and ${seen.get(value)}`)
      seen.set(value, page.path)
    }
  }
})

test('every page of a type has its own Open Graph image per language', () => {
  const image = (p) => meta(pageAt(p), 'property', 'og:image')
  assert.notEqual(image('/'), image('/pay-with-qr/'))
  assert.notEqual(image('/'), image('/sr/'))
  assert.notEqual(image('/pay-with-qr/'), image('/sr/pay-with-qr/'))
  assert.notEqual(image('/privacy/'), image('/terms/'))
})

test('sitemap lists only canonical, indexable pages of the build', () => {
  const xml = readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])
  assert.ok(locs.length > 0)
  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE}/`) && loc.endsWith('/'), `${loc}: one trailing-slash convention`)
    const html = pageAt(loc.slice(SITE.length))
    assert.equal(canonical(html), loc, `${loc} is not its own canonical`)
    assert.ok(!isNoindex(html), `${loc} is noindex`)
  }
  for (const page of pages.filter((p) => !isNoindex(p.html))) {
    assert.ok(locs.includes(`${SITE}${page.path}`), `indexable ${page.path} missing from the sitemap`)
  }
})

test('robots.txt lets crawlers load assets and lists the sitemap', () => {
  const robots = readFileSync(path.join(outDir, 'robots.txt'), 'utf8')
  assert.ok(!/Disallow: \/_next\//.test(robots), 'CSS and JS under /_next/ must stay crawlable')
  assert.match(robots, /Allow: \//)
  assert.match(robots, new RegExp(`Sitemap: ${SITE}/sitemap.xml`))
})

for (const locale of locales) {
  const home = locale === 'en' ? '/' : `/${locale}/`

  test(`${home}: Organization, WebSite, SoftwareApplication and a visible FAQPage`, () => {
    const html = pageAt(home)
    const blocks = jsonLd(html)
    const types = blocks.map((b) => b['@type'])
    for (const type of ['Organization', 'WebSite', 'SoftwareApplication', 'FAQPage']) {
      assert.ok(types.includes(type), `${type} missing`)
    }
    const website = blocks.find((b) => b['@type'] === 'WebSite')
    assert.equal(website.url, `${SITE}${home}`)
    const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ''))
    for (const q of blocks.find((b) => b['@type'] === 'FAQPage').mainEntity) {
      assert.ok(visible.includes(q.name), `question not on the page: ${q.name}`)
      assert.ok(visible.includes(q.acceptedAnswer.text), `answer not in the static HTML: ${q.acceptedAnswer.text}`)
    }
  })

  for (const slug of ['friends-without-app', 'pay-with-qr', 'scan-receipts', 'press']) {
    const p = `${home}${slug}/`
    test(`${p}: BreadcrumbList; FAQPage only with a visible FAQ`, () => {
      const html = pageAt(p)
      const blocks = jsonLd(html)
      const crumbs = blocks.find((b) => b['@type'] === 'BreadcrumbList')
      assert.ok(crumbs, 'BreadcrumbList missing')
      assert.equal(crumbs.itemListElement.at(-1).item, `${SITE}${p}`)
      const faq = blocks.find((b) => b['@type'] === 'FAQPage')
      assert.equal(Boolean(faq), slug !== 'press')
      const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ''))
      for (const q of faq?.mainEntity ?? []) assert.ok(visible.includes(q.acceptedAnswer.text), q.name)
    })
  }
}

test('home title and description follow the group-expenses hero, not travel only', () => {
  const linkWord = { en: 'link', sr: 'link', hr: 'poveznic', bs: 'link', de: 'Link', es: 'enlace', ru: 'ссылк' }
  for (const locale of locales) {
    const html = pageAt(locale === 'en' ? '/' : `/${locale}/`)
    const description = meta(html, 'name', 'description')
    assert.ok(description.includes(linkWord[locale]), `${locale}: "${description}"`)
    assert.ok(!/travel|putovanj|Reise|viaje|поездк/i.test(title(html)), `${locale}: "${title(html)}"`)
  }
})

test('the not-found page is a noindex English page with its own title', () => {
  const html = pageAt('/404.html')
  assert.match(html, /<html lang="en"/)
  assert.ok(isNoindex(html))
  assert.match(title(html), /not found/i)
})

test('the privacy policy says payment accounts stay on the device', () => {
  const html = decode(pageAt('/privacy/'))
  assert.match(html, /Pay with QR/)
  assert.match(html, /stored only on your device and are never sent to our servers/)
})
