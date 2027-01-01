import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatAmount, formatDay, formatMoney, formatTimestamp, withDate } from '../lib/guest/format.ts'

const plain = (text) => text.replaceAll(/\s/g, ' ')

test('money: the symbol stands where the app puts it', () => {
  assert.equal(plain(formatMoney(1234.5, '€', 'en')), '€1,234.50')
  assert.equal(plain(formatMoney(1234.5, 'RSD', 'en')), 'RSD 1,234.50')
  assert.equal(plain(formatMoney(226.94, '€', 'de')), '226,94 €')
  assert.equal(plain(formatMoney(226.94, '€', 'sr-Latn')), '226,94 €')
  assert.equal(plain(formatMoney(226.94, '€', 'ru')), '226,94 €')
})

test('Bosnian never reaches Intl: Chrome has no data for it and writes "2026 M09 18"', () => {
  const asked = []
  const { NumberFormat, DateTimeFormat } = Intl
  const spy = (Original) =>
    new Proxy(Original, {
      construct(target, args) {
        asked.push(args[0])
        return new target(...args)
      },
    })
  Intl.NumberFormat = spy(NumberFormat)
  Intl.DateTimeFormat = spy(DateTimeFormat)
  try {
    for (const lang of ['bs', 'bs-BA', 'bs-Latn']) {
      assert.equal(plain(formatMoney(226.94, '€', lang)), '226,94 €')
      assert.match(formatDay('2026-09-18', lang), /^18\. ?0?9\. ?2026\.$/)
      assert.doesNotMatch(formatTimestamp('2027-01-31T12:00:00Z', lang), /M01/)
    }
  } finally {
    Intl.NumberFormat = NumberFormat
    Intl.DateTimeFormat = DateTimeFormat
  }
  assert.ok(asked.length > 0)
  assert.deepEqual(asked.filter((lang) => lang.startsWith('bs')), [])
})

test('an amount without a symbol follows the language too', () => {
  assert.equal(formatAmount(12.5, 'de'), '12,50')
  assert.equal(formatAmount(12.5, 'en'), '12.50')
})

test('a date that ends with a full stop does not double the one of the sentence', () => {
  assert.equal(withDate('Ovaj link važi do {date}.', '31. 1. 2027.'), 'Ovaj link važi do 31. 1. 2027.')
  assert.equal(withDate('This link is valid until {date}.', 'Jan 31, 2027'), 'This link is valid until Jan 31, 2027.')
  assert.equal(withDate('Link {date} ok', '31. 1. 2027.'), 'Link 31. 1. 2027. ok')
})
