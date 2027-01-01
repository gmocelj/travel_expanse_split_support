import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdirSync } from 'node:fs'
import { locales } from '../lib/i18n/config.ts'
import { en } from '../lib/i18n/dictionaries/en.ts'
import { sr } from '../lib/i18n/dictionaries/sr.ts'
import { hr } from '../lib/i18n/dictionaries/hr.ts'
import { bs } from '../lib/i18n/dictionaries/bs.ts'
import { ru } from '../lib/i18n/dictionaries/ru.ts'
import { de } from '../lib/i18n/dictionaries/de.ts'
import { es } from '../lib/i18n/dictionaries/es.ts'
import { friendsTexts } from '../lib/i18n/pages/friends.ts'
import { qrTexts } from '../lib/i18n/pages/pay-with-qr.ts'
import { receiptsTexts } from '../lib/i18n/pages/scan-receipts.ts'
import { pressTexts } from '../lib/i18n/pages/press.ts'
import { OG_IMAGE_SIZE, ogImagePath } from '../lib/og-images.ts'
import { screenshotPath } from '../lib/screenshots.ts'

// Writes public/og/<lang>/<page>.png (1200×630) for every page in
// lib/og-images.ts, from the page's own heading. Run `pnpm og-images` after
// changing a hero or page title and commit the images; the build does not run
// this, so the images do not depend on the fonts of the build machine.

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(__dirname, '..', 'public')
const { width: W, height: H } = OG_IMAGE_SIZE

// Brand colors from globals.css
const BG = '#0a1224'
const GOLD = '#c9a84c'
const WHITE = '#f2efe8'
const MUTED = '#a3b3cc'
const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif"

const SHOT_H = 560
const SHOT_W = Math.round((390 / 844) * SHOT_H)
const SHOT_LEFT = W - SHOT_W - 80
const SHOT_TOP = Math.round((H - SHOT_H) / 2)
const TEXT_LEFT = 80
const TEXT_WIDTH = SHOT_LEFT - TEXT_LEFT - 48
const HEADLINE_TOP = 285
const HEADLINE_BOTTOM = 530
const MAX_LINES = 4

const dictionaries = { en, sr, hr, bs, ru, de, es }

const escapeXml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

/** Greedy word wrap by an average glyph width (bold sans: ~0.56 em). */
function wrap(text, size) {
  const maxChars = Math.floor(TEXT_WIDTH / (size * 0.56))
  const lines = []
  for (const word of text.split(/\s+/)) {
    const last = lines.at(-1)
    if (last !== undefined && `${last} ${word}`.length <= maxChars) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  return lines
}

/** Largest font size at which every part of the headline fits the text box. */
function layout(parts) {
  for (const size of [64, 58, 52, 46, 42, 38, 34]) {
    const lineHeight = Math.round(size * 1.15)
    const lines = parts.flatMap((part) => wrap(part.text, size).map((text) => ({ text, color: part.color })))
    if (lines.length <= MAX_LINES && HEADLINE_TOP + (lines.length - 1) * lineHeight <= HEADLINE_BOTTOM) {
      return { size, lineHeight, lines }
    }
  }
  throw new Error(`headline does not fit: ${parts.map((p) => p.text).join(' ')}`)
}

function svg({ eyebrow, parts }) {
  const { size, lineHeight, lines } = layout(parts)
  const headline = lines
    .map(
      (line, i) =>
        `<text x="${TEXT_LEFT}" y="${HEADLINE_TOP + i * lineHeight}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="${line.color}" letter-spacing="-0.5">${escapeXml(line.text)}</text>`,
    )
    .join('\n')
  return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="0%" cy="0%" r="70%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${BG}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="100%" cy="100%" r="60%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="${BG}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <text x="162" y="116" font-family="${FONT}" font-size="40" font-weight="700" fill="${WHITE}" letter-spacing="-0.5">Trevvy</text>
  <text x="${TEXT_LEFT}" y="212" font-family="${FONT}" font-size="24" font-weight="700" fill="${GOLD}" letter-spacing="2">${escapeXml(eyebrow.toUpperCase())}</text>
  ${headline}
  <text x="${TEXT_LEFT}" y="582" font-family="${FONT}" font-size="22" fill="${MUTED}" letter-spacing="0.5">trevvy.app</text>
  <rect x="${SHOT_LEFT - 1}" y="${SHOT_TOP - 1}" width="${SHOT_W + 2}" height="${SHOT_H + 2}" rx="29" fill="none" stroke="${GOLD}" stroke-opacity="0.35"/>
</svg>`
}

async function roundedImage(file, width, height, radius, position = 'top') {
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="white"/></svg>`)
  return sharp(path.join(publicDir, file))
    .resize(width, height, { fit: 'cover', position })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

async function render(output, card, locale = 'en') {
  const [icon, shot] = await Promise.all([
    roundedImage('trevvy-app-icon.png', 64, 64, 14, 'centre'),
    roundedImage(screenshotPath(card.screenshot, locale, 'png'), SHOT_W, SHOT_H, 28),
  ])
  const file = path.join(publicDir, output)
  mkdirSync(path.dirname(file), { recursive: true })
  await sharp(Buffer.from(svg(card)))
    .composite([
      { input: icon, left: TEXT_LEFT, top: 68 },
      { input: shot, left: SHOT_LEFT, top: SHOT_TOP },
    ])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(file)
  console.log(`✅ public${output}`)
}

const white = (text) => ({ text, color: WHITE })

function localizedCards(locale) {
  const d = dictionaries[locale]
  const page = (texts, screenshot) => ({ eyebrow: texts.eyebrow, parts: [white(texts.title)], screenshot })
  return {
    home: {
      eyebrow: 'App Store · Google Play',
      parts: [white(d.hero.titleStart), { text: d.hero.titleHighlight, color: GOLD }],
      screenshot: 'expenses-list',
    },
    'friends-without-app': page(friendsTexts[locale], 'invite-link'),
    'pay-with-qr': page(qrTexts[locale], 'settlement-payments'),
    'scan-receipts': page(receiptsTexts[locale], 'add-expense-form'),
    press: { eyebrow: pressTexts[locale].nav, parts: [white(pressTexts[locale].title)], screenshot: 'travels-list' },
  }
}

// English-only pages: the headings of app/privacy, app/terms, app/delete-account
// and the generic comparison card (no competitor name, GTM §3.3).
const englishCards = {
  privacy: { eyebrow: 'Legal', parts: [white('Privacy Policy')], screenshot: 'travels-list' },
  terms: { eyebrow: 'Legal', parts: [white('Terms of Use')], screenshot: 'travels-list' },
  'delete-account': { eyebrow: 'Account', parts: [white('Delete your Trevvy account')], screenshot: 'travels-list' },
  compare: { eyebrow: 'Compare', parts: [white('Trevvy compared: sourced, dated facts')], screenshot: 'analytics-chart' },
}

try {
  for (const locale of locales) {
    for (const [page, card] of Object.entries(localizedCards(locale))) await render(ogImagePath(page, locale), card, locale)
  }
  for (const [page, card] of Object.entries(englishCards)) await render(ogImagePath(page), card)
} catch (err) {
  console.error('❌ Failed:', err.message)
  process.exit(1)
}
