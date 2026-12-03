// Open Graph images (1200×630 PNG) in public/og/<lang>/<page>.png, made by
// scripts/generate-og-images.mjs (`pnpm og-images`) and committed, so the
// build does not depend on the fonts of the build machine.
// Only type imports and relative .ts imports here: the generator and the tests
// run this file directly with Node type stripping.
import { SITE_PAGES } from './site-pages.ts'
import type { Locale } from './i18n/config.ts'

/** Pages with an image in every language: the landing page and lib/site-pages.ts. */
export const LOCALIZED_OG_PAGES = ['home', ...SITE_PAGES] as const

/** English-only pages with their own image. */
export const ENGLISH_OG_PAGES = ['privacy', 'terms', 'delete-account', 'compare'] as const

export type OgPage = (typeof LOCALIZED_OG_PAGES)[number] | (typeof ENGLISH_OG_PAGES)[number]

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const

/** Site path of a page's image; resolved to an absolute URL by metadataBase. */
export function ogImagePath(page: OgPage, locale: Locale = 'en'): string {
  return `/og/${locale}/${page}.png`
}
