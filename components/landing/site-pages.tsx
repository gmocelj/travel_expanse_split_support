import { FeaturePage } from "@/components/landing/feature-page"
import { PressPage } from "@/components/landing/press-page"
import { sectionTitleClass } from "@/components/landing/page-frame"
import { getDictionary } from "@/lib/i18n"
import type { Locale } from "@/lib/i18n/config"
import { friendsTexts } from "@/lib/i18n/pages/friends"
import { qrTexts } from "@/lib/i18n/pages/pay-with-qr"
import { receiptsTexts } from "@/lib/i18n/pages/scan-receipts"
import { pressTexts } from "@/lib/i18n/pages/press"
import type { QrCountryKey } from "@/lib/i18n/types"
import { PAYMENT_QR_STANDARDS } from "@/lib/payment-qr-standards"
import type { FeaturePageSlug, SitePageSlug } from "@/lib/site-pages"

/** Title and description of a page, for its metadata. */
export function sitePageMeta(locale: Locale, slug: SitePageSlug) {
  return siteTexts(locale, slug).meta
}

function siteTexts(locale: Locale, slug: SitePageSlug) {
  switch (slug) {
    case "friends-without-app":
      return friendsTexts[locale]
    case "pay-with-qr":
      return qrTexts[locale]
    case "scan-receipts":
      return receiptsTexts[locale]
    case "press":
      return pressTexts[locale]
  }
}

function featurePageNames(locale: Locale): Record<FeaturePageSlug, string> {
  return {
    "friends-without-app": friendsTexts[locale].nav,
    "pay-with-qr": qrTexts[locale].nav,
    "scan-receipts": receiptsTexts[locale].nav,
  }
}

/** One page besides the landing page, in one language. */
export function SitePage({ locale, slug }: { locale: Locale; slug: SitePageSlug }) {
  const otherPages = featurePageNames(locale)
  switch (slug) {
    case "friends-without-app":
      return (
        <FeaturePage locale={locale} slug={slug} texts={friendsTexts[locale]} screenshot="/screenshots/participants-screen.webp" otherPages={otherPages}>
          <FriendsSee locale={locale} />
        </FeaturePage>
      )
    case "pay-with-qr":
      return (
        <FeaturePage locale={locale} slug={slug} texts={qrTexts[locale]} screenshot="/screenshots/settlement-payments.webp" otherPages={otherPages}>
          <QrStandards locale={locale} />
        </FeaturePage>
      )
    case "scan-receipts":
      return (
        <FeaturePage locale={locale} slug={slug} texts={receiptsTexts[locale]} screenshot="/screenshots/add-expense-form.webp" otherPages={otherPages}>
          <ReceiptCountries locale={locale} />
        </FeaturePage>
      )
    case "press":
      return <PressPage locale={locale} />
  }
}

function FriendsSee({ locale }: { locale: Locale }) {
  const t = friendsTexts[locale].see
  return (
    <section aria-labelledby="friends-see">
      <h2 id="friends-see" className={sectionTitleClass}>
        {t.title}
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {t.items.map((item) => (
          <li key={item} className="rounded-2xl border border-border bg-card px-5 py-4 text-foreground">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

const tableClass = "w-full border-collapse text-left text-sm"
const cellClass = "border-b border-border px-2 py-3 align-top break-words sm:px-4"
const headClass = `${cellClass} font-semibold text-foreground`

function QrStandards({ locale }: { locale: Locale }) {
  const t = qrTexts[locale].standards
  return (
    <section aria-labelledby="qr-standards">
      <h2 id="qr-standards" className={sectionTitleClass}>
        {t.title}
      </h2>
      <p className="mt-4 text-muted-foreground">{t.intro}</p>
      {/* The table scrolls inside its own box on narrow screens; the page itself never scrolls sideways. */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card" tabIndex={0} role="region" aria-labelledby="qr-standards">
        <table className={tableClass}>
          <caption className="sr-only">{t.caption}</caption>
          <thead>
            <tr>
              <th scope="col" className={headClass}>{t.country}</th>
              <th scope="col" className={headClass}>{t.currency}</th>
              <th scope="col" className={headClass}>{t.format}</th>
              <th scope="col" className={headClass}>{t.status}</th>
            </tr>
          </thead>
          <tbody>
            {PAYMENT_QR_STANDARDS.map((standard) => (
              <tr key={standard.key}>
                <th scope="row" className={`${cellClass} font-medium text-foreground`}>{t.regions[standard.key]}</th>
                <td className={`${cellClass} text-muted-foreground`}>{standard.currency}</td>
                <td className={`${cellClass} text-muted-foreground`}>{standard.name}</td>
                <td className={cellClass}>
                  {standard.status === "tested" ? (
                    <span className="font-medium text-primary">{t.tested}</span>
                  ) : (
                    <span className="text-muted-foreground">{t.testing}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{t.note}</p>
    </section>
  )
}

const RECEIPT_COUNTRIES: { code: QrCountryKey; flag: string }[] = [
  { code: "HR", flag: "🇭🇷" },
  { code: "ME", flag: "🇲🇪" },
  { code: "RS", flag: "🇷🇸" },
  { code: "BA", flag: "🇧🇦" },
  { code: "SI", flag: "🇸🇮" },
]

function ReceiptCountries({ locale }: { locale: Locale }) {
  const t = receiptsTexts[locale].countries
  const countries = getDictionary(locale).countries
  return (
    <section aria-labelledby="receipt-countries">
      <h2 id="receipt-countries" className={sectionTitleClass}>
        {t.title}
      </h2>
      <p className="mt-4 text-muted-foreground">{t.intro}</p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card" tabIndex={0} role="region" aria-labelledby="receipt-countries">
        <table className={tableClass}>
          <caption className="sr-only">{t.caption}</caption>
          <thead>
            <tr>
              <th scope="col" className={headClass}>{t.country}</th>
              <th scope="col" className={headClass}>{t.details}</th>
            </tr>
          </thead>
          <tbody>
            {RECEIPT_COUNTRIES.map((country) => (
              <tr key={country.code}>
                <th scope="row" className={`${cellClass} whitespace-nowrap font-medium text-foreground`}>
                  <span aria-hidden="true" className="mr-2">{country.flag}</span>
                  {countries.names[country.code]}
                </th>
                <td className={`${cellClass} text-muted-foreground`}>{countries.details[country.code]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{countries.footnote}</p>
    </section>
  )
}
