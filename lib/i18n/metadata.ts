import type { Metadata } from 'next'
import { getDictionary } from '.'
import { SITE_URL, homeAlternates, homeUrl, localeInfo, locales, type Locale } from './config'
import { pageAlternates, pageUrl, type SitePageSlug } from '../site-pages'
import { OG_IMAGE_SIZE, ogImagePath } from '../og-images'

const INDEXABLE: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
}

export interface PageMetaInput {
  locale: Locale
  /** Full <title>, specific part first (the "| Trevvy" template is not applied). */
  title: string
  /** 120–155 characters, written as a promise. */
  description: string
  /** Absolute canonical URL, also og:url. */
  url: string
  /** Site path of the Open Graph image (lib/og-images.ts). */
  image: string
  /** hreflang map, for pages that exist in every language. */
  languages?: Record<string, string>
  /** og:title and twitter:title when they must differ from the <title>. */
  socialTitle?: string
  type?: 'website' | 'article'
  /** Defaults to indexable; null leaves the robots tag to Next.js (the not-found page). */
  robots?: Metadata['robots']
}

/** Every page's head: title, description, canonical, hreflang, Open Graph and Twitter card. */
export function pageMetadata(page: PageMetaInput): Metadata {
  const socialTitle = page.socialTitle ?? page.title
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.url, ...(page.languages && { languages: page.languages }) },
    robots: page.robots === undefined ? INDEXABLE : page.robots,
    openGraph: {
      type: page.type ?? 'website',
      locale: localeInfo[page.locale].ogLocale,
      ...(page.languages && {
        alternateLocale: locales.filter((l) => l !== page.locale).map((l) => localeInfo[l].ogLocale),
      }),
      url: page.url,
      siteName: 'Trevvy',
      title: socialTitle,
      description: page.description,
      images: [{ url: page.image, ...OG_IMAGE_SIZE, alt: socialTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: page.description,
      images: [page.image],
    },
  }
}

/** An English-only page at SITE_URL + path (legal and utility pages). */
export function englishPageMetadata(
  path: string,
  page: Omit<PageMetaInput, 'locale' | 'url' | 'image'> & { image?: string },
): Metadata {
  return pageMetadata({ ...page, locale: 'en', url: `${SITE_URL}${path}`, image: page.image ?? ogImagePath('home') })
}

/** Metadata of the landing page in one language, with hreflang alternates. */
export function landingMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale)
  return pageMetadata({
    locale,
    title: t.meta.title,
    description: t.meta.description,
    url: homeUrl(locale),
    image: ogImagePath('home', locale),
    languages: homeAlternates(),
  })
}

/** Metadata of a page besides the landing page (lib/site-pages.ts), with hreflang alternates. */
export function sitePageMetadata(locale: Locale, slug: SitePageSlug, meta: { title: string; description: string }): Metadata {
  return pageMetadata({
    locale,
    ...meta,
    url: pageUrl(locale, slug),
    image: ogImagePath(slug, locale),
    languages: pageAlternates(slug),
  })
}
