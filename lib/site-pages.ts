// Localized pages besides the landing page. English lives at "/<slug>/",
// every other language at "/<lang>/<slug>/" (same rule as the landing page).
// Only type imports and relative .ts imports here: tests run this file directly
// with Node type stripping.
import { SITE_URL, defaultLocale, locales, type Locale } from './i18n/config.ts'
import type { StorePlacement } from './store-links.ts'

/** Pages that explain one differentiator (GTM plan W3-W5). */
export const FEATURE_PAGES = ['friends-without-app', 'pay-with-qr', 'scan-receipts'] as const

export const SITE_PAGES = [...FEATURE_PAGES, 'press'] as const

export type FeaturePageSlug = (typeof FEATURE_PAGES)[number]
export type SitePageSlug = (typeof SITE_PAGES)[number]

const PLACEMENTS: Record<SitePageSlug, StorePlacement> = {
  'friends-without-app': 'friends',
  'pay-with-qr': 'qr',
  'scan-receipts': 'receipts',
  press: 'press',
}

/** Store button placement of a page (campaign "web-<placement>"). */
export function pagePlacement(slug: SitePageSlug): StorePlacement {
  return PLACEMENTS[slug]
}

export function pagePath(locale: Locale, slug: SitePageSlug): string {
  return locale === defaultLocale ? `/${slug}/` : `/${locale}/${slug}/`
}

export function pageUrl(locale: Locale, slug: SitePageSlug): string {
  return `${SITE_URL}${pagePath(locale, slug)}`
}

/** hreflang map of one page, shared by the page metadata and the sitemap. */
export function pageAlternates(slug: SitePageSlug): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, pageUrl(l, slug)])),
    'x-default': pageUrl(defaultLocale, slug),
  }
}

/** Links of the language switcher on a page: the same page in every language. */
export function pageLanguageLinks(slug: SitePageSlug): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, pagePath(l, slug)])) as Record<Locale, string>
}
