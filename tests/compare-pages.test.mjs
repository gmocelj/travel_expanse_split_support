// T31: comparison pages (English only) with dated, sourced facts, following the
// GTM §3.3 checklist for comparative advertising (EU Directive 2006/114/EC):
// every row has a source URL and a check date, rows where the competitor is
// better are kept, no "lacks" wording, no logos, the competitor name only in
// the page title (not in other metadata), a "report an error" address, and
// noindex while the owner's approval flag is off.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { COMPARISON_PAGES_APPROVED, COMPARISONS, CHECKED_ON, REPORT_ERROR_EMAIL } from '../lib/compare.ts'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'out')
const SLUGS = ['trevvy-vs-splitwise', 'trevvy-vs-tricount']

function readOut(urlPath) {
  const file = path.join(outDir, urlPath, 'index.html')
  assert.ok(existsSync(file), `${file} is missing — run pnpm build first`)
  return readFileSync(file, 'utf8')
}

const decode = (s) => s.replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&')

test('two comparisons, Splitwise and Tricount, checked on a stated date', () => {
  assert.deepEqual(COMPARISONS.map((c) => c.slug), SLUGS)
  assert.equal(CHECKED_ON, '2026-12-06')
})

for (const c of COMPARISONS) {
  test(`${c.slug}: every row has a source URL on the competitor's or partner's own site`, () => {
    assert.ok(c.rows.length >= 5, 'enough rows to be representative')
    for (const row of c.rows) {
      assert.ok(row.sources.length > 0, `${row.topic}: no source`)
      for (const s of row.sources) assert.match(s.url, /^https:\/\//, `${row.topic}: source must be a full https URL`)
    }
  })

  test(`${c.slug}: rows where the competitor is better are included`, () => {
    assert.ok(c.rows.filter((row) => row.better === 'competitor').length >= 2)
  })

  test(`${c.slug}: no "lacks / doesn't have" wording; unconfirmed points say "we could not"`, () => {
    for (const row of c.rows) {
      assert.ok(!/\b(lack|lacks|lacking|doesn't have|does not have|missing|no support|can't|cannot)\b/i.test(row.competitor), `${row.topic}: "${row.competitor}"`)
      if (row.better === 'unconfirmed') assert.match(row.competitor, /^We could not (find|confirm)/)
    }
  })

  test(`${c.slug}: no superlatives or uniqueness claims`, () => {
    const text = JSON.stringify(c)
    assert.ok(!/\b(first|only|best|unique|better than|slow|insecure)\b/i.test(text), text.match(/\b(first|only|best|unique|better than|slow|insecure)\b/i)?.[0])
  })

  test(`${c.slug}: built page shows every row with its source link and date`, () => {
    const html = decode(readOut(`compare/${c.slug}`))
    for (const row of c.rows) {
      assert.ok(html.includes(row.competitor), `${row.topic}: competitor text missing`)
      for (const s of row.sources) assert.ok(html.includes(`href="${s.url}"`), `${row.topic}: source link missing`)
    }
    assert.ok(html.includes('6 December 2026'), 'check date shown')
    assert.ok(html.includes(`mailto:${REPORT_ERROR_EMAIL}`), 'report-an-error address')
  })

  test(`${c.slug}: noindex while the approval flag is off; competitor name only in the title`, () => {
    const html = readOut(`compare/${c.slug}`)
    assert.equal(/<meta name="robots" content="noindex/.test(html), !COMPARISON_PAGES_APPROVED)
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
    assert.ok(title.includes(c.competitor), 'the page title names the competitor')
    const metas = [...html.matchAll(/<meta [^>]*>/g)].map((m) => m[0]).join('\n')
    assert.ok(!metas.includes(c.competitor), `competitor name in a <meta> tag:\n${metas}`)
    assert.ok(!/<meta name="keywords"[^>]*(splitwise|tricount)/i.test(html))
  })

  test(`${c.slug}: store buttons carry the compare campaign`, () => {
    const html = readOut(`compare/${c.slug}`)
    assert.ok(html.includes('ct=web-compare'))
    assert.ok(html.includes(encodeURIComponent('utm_campaign=web-compare')))
  })
}

test('comparison pages are in the sitemap only once approved, and not linked from the landing pages', () => {
  const xml = readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')
  for (const slug of SLUGS) {
    assert.equal(xml.includes(`https://trevvy.app/compare/${slug}/`), COMPARISON_PAGES_APPROVED, `sitemap and ${slug}`)
  }
  for (const dir of ['', 'sr', 'hr', 'bs', 'ru', 'de', 'es']) {
    assert.ok(!readOut(dir).includes('/compare/'), `landing /${dir} links to a comparison page`)
  }
})

test('no competitor logo files in the site', () => {
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [e.name]))
  const files = walk(path.join(root, 'public'))
  assert.deepEqual(files.filter((f) => /splitwise|tricount|settle-?up|splid|kittysplit/i.test(f)), [])
})

test('published by the owner (T31, approved 2026-12-03 / 2026-12-06)', () => {
  assert.equal(COMPARISON_PAGES_APPROVED, true)
})

test('re-check 2026-12-06: Splitwise Pro wording and Tricount guests without the app', () => {
  const splitwise = COMPARISONS.find((c) => c.slug === 'trevvy-vs-splitwise')
  const price = splitwise.rows.find((row) => row.topic === 'Price and limits')
  assert.ok(price.competitor.includes('“A totally ad-free experience”'))
  const tricount = COMPARISONS.find((c) => c.slug === 'trevvy-vs-tricount')
  const guests = tricount.rows.find((row) => row.topic === 'Friends without the app')
  assert.ok(guests.competitor.includes('Others can view and add expenses without installing the app'))
  assert.ok(guests.sources.some((s) => s.url === 'https://tricount.com/en-us/blog/how-to-split-expenses-with-friends'))
  assert.notEqual(guests.better, 'unconfirmed')
  // Both apps let friends take part without installing: not a Trevvy point.
  assert.ok(!tricount.fit.trevvy.includes('will not install'))
})

test('the Tricount comparison has no "Users" row (owner decision 2026-12-03)', () => {
  const tricount = COMPARISONS.find((c) => c.slug === 'trevvy-vs-tricount')
  assert.ok(!tricount.rows.some((row) => row.topic === 'Users'))
  assert.ok(!decode(readOut('compare/trevvy-vs-tricount')).includes('20 million'))
})

test('comparison descriptions stay competitor-free and fit a search snippet', () => {
  for (const c of COMPARISONS) {
    assert.ok(!c.description.includes(c.competitor))
    assert.ok(c.description.length >= 120 && c.description.length <= 155, `${c.slug}: ${c.description.length} chars`)
  }
})
