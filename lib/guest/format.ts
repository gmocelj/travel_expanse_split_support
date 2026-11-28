// Number and date formatting for the guest page. Amounts are shown in the trip
// currency with its symbol after the number, like the app does for most locales.

export function formatMoney(amount: number, symbol: string, htmlLang: string): string {
  const number = new Intl.NumberFormat(htmlLang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
  return `${number} ${symbol}`
}

/** A "YYYY-MM-DD" trip date; formatted in UTC so the day never shifts with the viewer's time zone. */
export function formatDay(day: string, htmlLang: string): string {
  const date = new Date(`${day.slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return day
  return new Intl.DateTimeFormat(htmlLang, { dateStyle: 'medium', timeZone: 'UTC' }).format(date)
}

/** A timestamp such as the link expiry, in the viewer's time zone. */
export function formatTimestamp(timestamp: string, htmlLang: string): string {
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return timestamp
  return new Intl.DateTimeFormat(htmlLang, { dateStyle: 'medium' }).format(date)
}
