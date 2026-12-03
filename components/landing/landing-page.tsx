import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { SupportedCountries } from "@/components/landing/supported-countries"
import { AppPreview } from "@/components/landing/app-preview"
import { FAQ } from "@/components/landing/faq"
import { DownloadCTA } from "@/components/landing/download-cta"
import { Support } from "@/components/landing/support"
import { Footer } from "@/components/landing/footer"
import { SITE_URL, getDictionary, homeUrl, localeInfo, type Locale } from "@/lib/i18n"
import { APP_STORE_ID } from "@/lib/store-links"
import { faqPageJsonLd, organizationJsonLd, softwareAppJsonLd, websiteJsonLd } from "@/lib/structured-data"
import { JsonLd } from "@/components/landing/json-ld"
import { Pillars } from "@/components/landing/pillars"

async function fetchAppStoreRating(): Promise<{ ratingValue: string; ratingCount: string } | null> {
  try {
    const res = await fetch(
      `https://itunes.apple.com/lookup?id=${APP_STORE_ID}`,
      { next: { revalidate: false } },
    )
    if (!res.ok) return null
    const data = await res.json()
    const app = data?.results?.[0]
    if (!app?.averageUserRating || !app?.userRatingCount) return null
    return {
      ratingValue: app.averageUserRating.toFixed(1),
      ratingCount: String(app.userRatingCount),
    }
  } catch {
    return null
  }
}

/** The landing page in one language, with its structured data. */
export async function LandingPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const rating = await fetchAppStoreRating()
  const inLanguage = localeInfo[locale].htmlLang

  const faqJsonLd = faqPageJsonLd(t.faq.items, inLanguage)

  const appJsonLd = {
    ...softwareAppJsonLd({
      description: t.schema.description,
      inLanguage,
      url: homeUrl(locale),
      featureList: t.schema.featureList,
    }),
    screenshot: [
      'https://trevvy.app/screenshots/expenses-list.png',
      'https://trevvy.app/screenshots/travels-list.png',
      'https://trevvy.app/screenshots/analytics-chart.png',
      'https://trevvy.app/screenshots/settlement-payments.png',
    ],
    ...(rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: rating.ratingValue,
        ratingCount: rating.ratingCount,
        bestRating: '5',
        worstRating: '1',
      },
    }),
  }

  return (
    <main className="min-h-screen">
      <JsonLd data={organizationJsonLd(SITE_URL)} />
      <JsonLd data={websiteJsonLd({ url: homeUrl(locale), inLanguage, description: t.meta.description })} />
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd} />
      <Header locale={locale} t={t.nav} />
      <Hero t={t.hero} />
      <Pillars locale={locale} t={t.pillars} />
      <Features t={t.features} />
      <SupportedCountries t={t.countries} />
      <HowItWorks t={t.howItWorks} />
      <AppPreview t={t.preview} />
      <FAQ t={t.faq} />
      <DownloadCTA t={t.cta} hero={t.hero} />
      <Support t={t.support} />
      <Footer locale={locale} t={t.footer} nav={t.nav} />
    </main>
  )
}
