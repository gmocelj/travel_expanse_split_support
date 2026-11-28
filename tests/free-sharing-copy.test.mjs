// Sharing is free up to a limit (Trevvy growth plan 2026-11, T03/T09); the
// site must not say it needs Premium, must show the limit from one constant
// and must describe the bank QR settle-up.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MAX_FREE_SHARED_TRIPS } from '../lib/pricing.ts'

// Phrases that said sharing was Premium-only, per locale (before 2026-11-28).
const oldPhrases = {
  en: ['Trip sharing, QR/OCR scanning', 'Premium unlocks trip sharing', 'Only the trip owner needs Premium', 'Sharing trips needs a subscription'],
  sr: ['Deljenje putovanja, QR/OCR skeniranje', 'Premium otključava deljenje putovanja', 'Premium treba samo vlasniku putovanja', 'Za deljenje putovanja potrebna je pretplata'],
  hr: ['Dijeljenje putovanja, QR/OCR skeniranje', 'Premium otključava dijeljenje putovanja', 'Premium treba samo vlasniku putovanja', 'Za dijeljenje putovanja potrebna je pretplata'],
  bs: ['Dijeljenje putovanja, QR/OCR skeniranje', 'Premium otključava dijeljenje putovanja', 'Premium treba samo vlasniku putovanja', 'Za dijeljenje putovanja potrebna je pretplata'],
  ru: ['Совместные поездки, сканирование QR/OCR', 'Premium открывает совместные поездки', 'Premium нужен только владельцу поездки', 'Для совместных поездок нужна подписка'],
  de: ['Reisen teilen, QR/OCR-Scan', 'Premium schaltet Reisen teilen', 'Nur der Besitzer der Reise braucht Premium', 'Für das Teilen von Reisen ist ein Abo nötig'],
  es: ['Compartir viajes, escaneo QR/OCR', 'Premium desbloquea compartir viajes', 'Solo el dueño del viaje necesita Premium', 'Para compartir viajes se necesita una suscripción'],
}

test('the free shared-trip limit matches the app (2)', () => {
  assert.equal(MAX_FREE_SHARED_TRIPS, 2)
})

for (const [locale, phrases] of Object.entries(oldPhrases)) {
  test(`${locale}: free sharing, the limit from the constant, bank QR`, async () => {
    const { [locale]: dictionary } = await import(`../lib/i18n/dictionaries/${locale}.ts`)
    const text = JSON.stringify(dictionary)
    for (const phrase of phrases) {
      assert.equal(text.includes(phrase), false, `old Premium-only phrase still present: ${phrase}`)
    }

    const limit = String(MAX_FREE_SHARED_TRIPS)
    // The "is it free" answer: names the 7 active trips and the Premium list.
    const freeAnswer = dictionary.faq.items.find(
      (item) => /\b7\b/.test(item.answer) && item.answer.includes('Premium') && item.answer.includes('QR/OCR'),
    )
    assert.ok(freeAnswer, 'the "is it free" answer exists')
    assert.ok(freeAnswer.answer.includes(limit), 'the free answer names the shared-trip limit')
    assert.ok(dictionary.features.items.share.description.includes(limit), 'the share feature names the limit')

    const source = readFileSync(new URL(`../lib/i18n/dictionaries/${locale}.ts`, import.meta.url), 'utf8')
    assert.ok(source.includes("from '../../pricing.ts'"), 'the limit is imported from lib/pricing.ts')
    assert.ok(source.split('${MAX_FREE_SHARED_TRIPS}').length - 1 >= 4, 'every limit mention uses the constant')
    assert.equal(/\b2\b/.test(source.replace(/\b(20|[0-9]{3,})\b/g, '')), false, 'no literal 2 in the dictionary source')

    const qr = dictionary.features.items.qrPay
    assert.ok(qr?.title.trim() && qr.description.trim(), 'bank QR feature has text')
    assert.ok(qr.description.includes('IPS') && qr.description.includes('EPC'), 'names IPS and EPC')
    assert.ok(dictionary.schema.featureList.some((item) => item.includes('IPS') && item.includes('EPC')), 'search metadata names the bank QR')
  })
}
