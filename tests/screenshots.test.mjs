import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { locales } from '../lib/i18n/config.ts'
import { SCREENSHOTS, screenshotPath } from '../lib/screenshots.ts'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicFile = (sitePath) => path.join(root, 'public', sitePath)

test('English screenshots keep their old addresses, other languages have a folder', () => {
  assert.equal(screenshotPath('expenses-list', 'en', 'png'), '/screenshots/expenses-list.png')
  assert.equal(screenshotPath('expenses-list', 'sr', 'webp'), '/screenshots/sr/expenses-list.webp')
})

for (const locale of locales) {
  test(`${locale}: every screenshot exists as a full PNG and an 800 px WebP`, async () => {
    for (const name of SCREENSHOTS) {
      const png = await sharp(publicFile(screenshotPath(name, locale, 'png'))).metadata()
      assert.deepEqual([png.width, png.height], [1320, 2868], name)
      const webp = await sharp(publicFile(screenshotPath(name, locale, 'webp'))).metadata()
      assert.equal(webp.width, 800, name)
    }
  })
}

test('each language shows its own screenshots, not the English ones', () => {
  for (const name of SCREENSHOTS) {
    const files = locales.map((locale) => readFileSync(publicFile(screenshotPath(name, locale, 'png'))).toString('base64'))
    assert.equal(new Set(files).size, locales.length, name)
  }
})

test('no component names a screenshot file directly', () => {
  const dir = path.join(root, 'components', 'landing')
  for (const file of readdirSync(dir)) {
    assert.doesNotMatch(readFileSync(path.join(dir, file), 'utf8'), /\/screenshots\//, file)
  }
})
