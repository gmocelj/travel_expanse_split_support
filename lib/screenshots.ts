// App screenshots in public/screenshots, one set per language: the full PNG
// (press downloads, structured data) and the 800 px WebP shown on the pages,
// made from it by scripts/optimize-images.mjs. They are the app repo's raw
// iPhone captures (scripts/screenshots_ios.sh there); guest-page is this
// site's own /g/ page with sample data in a 440x956 browser at 3x.
// Only type imports: the scripts and tests run this file with Node directly.
import type { Locale } from './i18n/config.ts'

export const SCREENSHOTS = [
  'travels-list',
  'expenses-list',
  'analytics-chart',
  'settlement-payments',
  'guest-page',
  'add-expense-form',
] as const

export type ScreenshotName = (typeof SCREENSHOTS)[number]

/** Site path of a screenshot. English stays at the root, where old links point. */
export function screenshotPath(name: ScreenshotName, locale: Locale, format: 'png' | 'webp'): string {
  const folder = locale === 'en' ? '' : `${locale}/`
  return `/screenshots/${folder}${name}.${format}`
}
