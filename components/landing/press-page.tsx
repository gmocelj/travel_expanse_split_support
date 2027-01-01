import { DownloadCTA } from "@/components/landing/download-cta"
import { JsonLd } from "@/components/landing/json-ld"
import { PageFrame, sectionTitleClass } from "@/components/landing/page-frame"
import { getDictionary } from "@/lib/i18n"
import { homeUrl, type Locale } from "@/lib/i18n/config"
import { pageChrome } from "@/lib/i18n/pages/chrome"
import { pressTexts } from "@/lib/i18n/pages/press"
import { pagePlacement, pageUrl } from "@/lib/site-pages"
import { screenshotPath } from "@/lib/screenshots"
import { breadcrumbJsonLd } from "@/lib/structured-data"

const PRESS_EMAIL = "support@trevvy.app"
const SCREENSHOTS = [
  "travels-list",
  "expenses-list",
  "analytics-chart",
  "settlement-payments",
] as const

const linkClass = "text-primary underline-offset-4 hover:underline"

/** /<lang>/press/: descriptions, key facts, image links and the press contact (GTM §5.7). */
export function PressPage({ locale }: { locale: Locale }) {
  const t = pressTexts[locale]
  const d = getDictionary(locale)
  const cta = { title: t.downloadTitle, subtitle: t.short, note: d.cta.note }
  return (
    <PageFrame locale={locale} slug="press" name={t.nav} after={<DownloadCTA t={cta} hero={d.hero} placement={pagePlacement("press")} />}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: pageChrome[locale].home, url: homeUrl(locale) },
          { name: t.nav, url: pageUrl(locale, "press") },
        ])}
      />
      <header className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">{t.title}</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">{t.intro}</p>
      </header>

      <section aria-labelledby="press-short" className="mt-14">
        <h2 id="press-short" className={sectionTitleClass}>{t.shortTitle}</h2>
        <p className="mt-4 leading-relaxed text-foreground">{t.short}</p>
      </section>

      <section aria-labelledby="press-long" className="mt-14">
        <h2 id="press-long" className={sectionTitleClass}>{t.longTitle}</h2>
        {t.long.map((paragraph) => (
          <p key={paragraph} className="mt-4 leading-relaxed text-foreground">{paragraph}</p>
        ))}
      </section>

      <section aria-labelledby="press-facts" className="mt-14">
        <h2 id="press-facts" className={sectionTitleClass}>{t.factsTitle}</h2>
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-foreground marker:text-primary">
          {t.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="press-assets" className="mt-14">
        <h2 id="press-assets" className={sectionTitleClass}>{t.assetsTitle}</h2>
        <ul className="mt-4 flex flex-col gap-2 text-foreground">
          <li>
            <a href="/trevvy-app-icon.png" download className={linkClass}>{t.assets.icon}</a>
          </li>
          <li>
            {t.assets.screenshots}{" "}
            {SCREENSHOTS.map((name, index) => (
              <span key={name}>
                <a href={screenshotPath(name, locale, "png")} download className={linkClass}>{t.assets.screenshotNames[index]}</a>
                {index < SCREENSHOTS.length - 1 ? ", " : ""}
              </span>
            ))}
          </li>
        </ul>
        <p className="mt-4 text-muted-foreground">{t.assetsNote}</p>
      </section>

      <section aria-labelledby="press-contact" className="mt-14">
        <h2 id="press-contact" className={sectionTitleClass}>{t.contactTitle}</h2>
        <p className="mt-4 text-foreground">
          {t.contactText} <a href={`mailto:${PRESS_EMAIL}`} className={linkClass}>{PRESS_EMAIL}</a>
        </p>
      </section>
    </PageFrame>
  )
}
