// T72: Montenegro fiscal QR is not advertised until 10 real receipts pass
// (app repo: docs/plans/growth-2026-11/tasks/T72-montenegro-fiscal-qr-validation.md).
// The country name may stay in the generic `countries.names` map; it must not
// appear in any QR claim, country list, FAQ, press text or comparison row.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const MONTENEGRO = /Montenegr|Crn(a|e|oj|u) Gor|Черногори|🇲🇪/

const locales = ['en', 'sr', 'hr', 'bs', 'ru', 'de', 'es']

for (const locale of locales) {
  test(`${locale}: landing dictionary does not advertise Montenegro`, async () => {
    const { [locale]: dictionary } = await import(`../lib/i18n/dictionaries/${locale}.ts`)
    const { names, ...countries } = dictionary.countries
    assert.ok(names.ME, 'Generic country name map keeps ME')
    assert.equal('ME' in countries.details, false, 'ME must not have a QR detail row')
    const advertised = JSON.stringify({ ...dictionary, countries })
    assert.equal(MONTENEGRO.test(advertised), false, 'Montenegro named in a QR claim')
  })
}

test('receipts page, press page and comparisons do not advertise Montenegro', async () => {
  const { receiptsTexts } = await import('../lib/i18n/pages/scan-receipts.ts')
  const { pressTexts } = await import('../lib/i18n/pages/press.ts')
  const { COMPARISONS } = await import('../lib/compare.ts')
  for (const [name, value] of Object.entries({ receiptsTexts, pressTexts, COMPARISONS })) {
    assert.equal(MONTENEGRO.test(JSON.stringify(value)), false, `Montenegro named in ${name}`)
  }
})

test('QR country lists in components leave out Montenegro', () => {
  for (const file of ['components/landing/supported-countries.tsx', 'components/landing/site-pages.tsx']) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
    assert.equal(/code: "ME"|🇲🇪/.test(source), false, `${file} lists Montenegro`)
  }
})
