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
import { entityDefinition } from "@/lib/i18n/entity"
import { faqPageJsonLd, organizationJsonLd, softwareAppJsonLd, websiteJsonLd } from "@/lib/structured-data"
import { screenshotPath } from "@/lib/screenshots"
import { JsonLd } from "@/components/landing/json-ld"
import { Pillars } from "@/components/landing/pillars"

/** The landing page in one language, with its structured data. */
export function LandingPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const inLanguage = localeInfo[locale].htmlLang

  const faqJsonLd = faqPageJsonLd(t.faq.items, inLanguage)

  const appJsonLd = {
    ...softwareAppJsonLd({
      description: entityDefinition[locale],
      inLanguage,
      url: homeUrl(locale),
      featureList: t.schema.featureList,
    }),
    screenshot: (["expenses-list", "travels-list", "analytics-chart", "settlement-payments"] as const).map(
      (name) => `${SITE_URL}${screenshotPath(name, locale, "png")}`,
    ),
  }

  return (
    <main className="min-h-screen">
      <JsonLd data={organizationJsonLd(SITE_URL)} />
      <JsonLd data={websiteJsonLd({ url: homeUrl(locale), inLanguage, description: t.meta.description })} />
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd} />
      <Header locale={locale} t={t.nav} />
      <Hero locale={locale} t={t.hero} />
      <Pillars locale={locale} t={t.pillars} />
      <Features t={t.features} />
      <SupportedCountries t={t.countries} />
      <HowItWorks t={t.howItWorks} />
      <AppPreview locale={locale} t={t.preview} />
      <FAQ t={t.faq} />
      <DownloadCTA t={t.cta} hero={t.hero} />
      <Support t={t.support} />
      <Footer locale={locale} t={t.footer} nav={t.nav} />
    </main>
  )
}
