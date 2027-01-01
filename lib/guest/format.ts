// Number and date formatting for the guest page, as the app shows them: the
// trip's currency symbol stands on the side the language puts it.

/**
 * The language asked from Intl. Chrome has no Bosnian data and falls back to
 * "2026 M09 18" and "226.94"; Serbian (Latin) writes both as Bosnian does.
 */
function intlLang(htmlLang: string): string {
  return /^bs\b/i.test(htmlLang) ? 'sr-Latn' : htmlLang
}

/** An amount with two decimals, without a currency. */
export function formatAmount(amount: number, htmlLang: string): string {
  return new Intl.NumberFormat(intlLang(htmlLang), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

function symbolComesFirst(htmlLang: string): boolean {
  const parts = new Intl.NumberFormat(intlLang(htmlLang), { style: 'currency', currency: 'EUR' }).formatToParts(1)
  return parts.findIndex((part) => part.type === 'currency') < parts.findIndex((part) => part.type === 'integer')
}

const NO_BREAK_SPACE = '\u00A0'

/**
 * An amount with its currency, as the app's formatCurrency writes it:
 * "€1,234.50", "RSD 1,234.50", "1.234,50 €". Many currencies share "$", so
 * the code follows it: "$1,823.50 CAD" (T144). Without a symbol the code
 * takes its place. The spaces do not break, so an amount stays on one line.
 */
export function formatMoney(amount: number, symbol: string, code: string, htmlLang: string): string {
  const number = formatAmount(amount, htmlLang)
  const shown = symbol.trim() || code
  const gap = symbolComesFirst(htmlLang) && /\p{S}$/u.test(shown) ? '' : NO_BREAK_SPACE
  const text = symbolComesFirst(htmlLang) ? `${shown}${gap}${number}` : `${number}${gap}${shown}`
  return shown === '$' ? `${text}${NO_BREAK_SPACE}${code}` : text
}

/** A "YYYY-MM-DD" trip date; formatted in UTC so the day never shifts with the viewer's time zone. */
export function formatDay(day: string, htmlLang: string): string {
  const date = new Date(`${day.slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return day
  return new Intl.DateTimeFormat(intlLang(htmlLang), { dateStyle: 'medium', timeZone: 'UTC' }).format(date)
}

/** A timestamp such as the link expiry, in the viewer's time zone. */
export function formatTimestamp(timestamp: string, htmlLang: string): string {
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return timestamp
  return new Intl.DateTimeFormat(intlLang(htmlLang), { dateStyle: 'medium' }).format(date)
}

/** `sentence` with its {date}; a date such as "31. 1. 2027." takes the sentence's own full stop. */
export function withDate(sentence: string, date: string): string {
  return sentence.replace(date.endsWith('.') ? /\{date\}\.?/ : '{date}', () => date)
}
