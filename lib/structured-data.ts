// schema.org JSON-LD builders shared by the landing page and the other pages.
// Ratings are never marked up here: aggregateRating needs real store ratings
// (the landing page adds it only when the App Store returns them).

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
