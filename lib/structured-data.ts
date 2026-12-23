// schema.org JSON-LD builders shared by the landing page and the other pages.
// No aggregateRating anywhere: add it only once real store ratings meet the
// markup rules and the rating is shown on the page (GTM §3.5).
import { SOCIAL_PROFILE_URLS } from './social-links.ts'
import { STORE_LISTING_URLS } from './store-links.ts'

export interface QuestionAnswer {
  question: string
  answer: string
}

export function faqPageJsonLd(items: readonly QuestionAnswer[], inLanguage: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function breadcrumbJsonLd(items: readonly { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/** The app as a free download (purchases happen in the app). */
export function softwareAppJsonLd(app: { description: string; inLanguage: string; url: string; featureList?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Trevvy',
    description: app.description,
    inLanguage: app.inLanguage,
    applicationCategory: 'TravelApplication',
    operatingSystem: ['iOS', 'Android'],
    url: app.url,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    ...(app.featureList && { featureList: app.featureList }),
  }
}

const SUPPORT_EMAIL = 'support@trevvy.app'

/** The publisher of the site and the app (landing page only). */
export function organizationJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Trevvy',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/trevvy-app-icon.png`,
    email: SUPPORT_EMAIL,
    sameAs: [...STORE_LISTING_URLS, ...SOCIAL_PROFILE_URLS],
  }
}

/** The site in one language; `url` is that language's landing page. */
export function websiteJsonLd(site: { url: string; inLanguage: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Trevvy',
    url: site.url,
    inLanguage: site.inLanguage,
    description: site.description,
  }
}
