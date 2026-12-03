import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

// The static export renders every page with the root layout's <html lang="en">.
// Rewrite it in every localized page: out/<code>/index.html and the pages
// under it (out/<code>/<slug>/index.html).
// Keep the map in sync with localeInfo in lib/i18n/config.ts.
const HTML_LANG = {
  sr: 'sr-Latn',
  hr: 'hr',
  bs: 'bs',
  ru: 'ru',
  de: 'de',
  es: 'es',
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'out')

/** index.html of a language folder and of every page folder directly under it. */
function pagesOf(code) {
  const dir = path.join(outDir, code)
  const nested = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(code, entry.name, 'index.html'))
    .filter((file) => existsSync(path.join(outDir, file)))
  return [path.join(code, 'index.html'), ...nested]
}

for (const [code, lang] of Object.entries(HTML_LANG)) {
  if (!existsSync(path.join(outDir, code, 'index.html'))) {
    console.error(`❌ ${code}/index.html is missing`)
    process.exit(1)
  }
  for (const page of pagesOf(code)) {
    const file = path.join(outDir, page)
    const html = readFileSync(file, 'utf8')
    if (!html.includes('<html lang="en"')) {
      console.error(`❌ ${file}: no <html lang="en"> to replace`)
      process.exit(1)
    }
    writeFileSync(file, html.replace('<html lang="en"', `<html lang="${lang}"`))
    console.log(`🌐 ${page} → lang="${lang}"`)
  }
}
