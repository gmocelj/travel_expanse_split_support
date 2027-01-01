import Image from "next/image"
import Link from "next/link"
import { DownloadCTA } from "@/components/landing/download-cta"
import { JsonLd } from "@/components/landing/json-ld"
import { PageFrame, sectionTitleClass } from "@/components/landing/page-frame"
import { getDictionary } from "@/lib/i18n"
import { homeUrl, localeInfo, type Locale } from "@/lib/i18n/config"
import { pageChrome } from "@/lib/i18n/pages/chrome"
import type { FeaturePageTexts } from "@/lib/i18n/pages/types"
import { FEATURE_PAGES, pagePath, pagePlacement, pageUrl, type FeaturePageSlug } from "@/lib/site-pages"
import { breadcrumbJsonLd, faqPageJsonLd, softwareAppJsonLd } from "@/lib/structured-data"
import { screenshotPath, type ScreenshotName } from "@/lib/screenshots"

interface FeaturePageProps {
  locale: Locale
  slug: FeaturePageSlug
  texts: FeaturePageTexts
  /** App screenshot shown next to the steps. */
  screenshot: ScreenshotName
  /** Names of the other feature pages, for the links at the end. */
  otherPages: Record<FeaturePageSlug, string>
  /** The page's own section ("What your friends see", the standards or country table). */
  children: React.ReactNode
}

/**
 * The GTM §3.2 page template: promise (h1), three steps with a screenshot,
 * the page's own section, the honest limits box, questions (FAQPage JSON-LD
 * with the same text) and store buttons with the page's placement.
 */
export function FeaturePage({ locale, slug, texts, screenshot, otherPages, children }: FeaturePageProps) {
  const d = getDictionary(locale)
  const chrome = pageChrome[locale]
  const inLanguage = localeInfo[locale].htmlLang
  const url = pageUrl(locale, slug)
  const cta = { title: texts.cta.title, subtitle: texts.cta.body, note: d.cta.note }

  return (
    <PageFrame
      locale={locale}
      slug={slug}
      name={texts.nav}
      after={<DownloadCTA t={cta} hero={d.hero} placement={pagePlacement(slug)} />}
    >
      <JsonLd data={softwareAppJsonLd({ description: texts.meta.description, inLanguage, url })} />
      <JsonLd data={faqPageJsonLd(texts.faq, inLanguage)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: chrome.home, url: homeUrl(locale) },
          { name: texts.nav, url },
        ])}
      />

      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">{texts.eyebrow}</p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">{texts.title}</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">{texts.intro}</p>
      </header>

      <section aria-labelledby="how-it-works" className="mt-16 grid gap-10 md:grid-cols-[1fr_16rem] md:items-start">
        <div>
          <h2 id="how-it-works" className={sectionTitleClass}>
            {chrome.howItWorks}
          </h2>
          <ol className="mt-8 flex flex-col gap-6">
            {texts.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Image
          src={screenshotPath(screenshot, locale, "webp")}
          alt={texts.mediaAlt}
          width={390}
          height={844}
          className="mx-auto w-48 rounded-[2rem] ring-2 ring-primary/40 drop-shadow-xl md:w-full"
        />
      </section>

      <div className="mt-16">{children}</div>

      <aside aria-labelledby="limits" className="mt-16 rounded-3xl border border-border bg-card p-6 sm:p-8">
        <h2 id="limits" className="text-xl font-semibold text-foreground">
          {chrome.limitsTitle}
        </h2>
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-muted-foreground marker:text-primary">
          {texts.limits.map((limit) => (
            <li key={limit} className="leading-relaxed">
              {limit}
            </li>
          ))}
        </ul>
      </aside>

      <section aria-labelledby="questions" className="mt-16">
        <h2 id="questions" className={sectionTitleClass}>
          {chrome.faqTitle}
        </h2>
        <div className="mt-8 flex flex-col gap-8">
          {texts.faq.map((item) => (
            <div key={item.question}>
              <h3 className="text-lg font-semibold text-foreground">{item.question}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-labelledby="more-pages" className="mt-16">
        <h2 id="more-pages" className="text-lg font-semibold text-foreground">
          {chrome.morePages}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {FEATURE_PAGES.filter((other) => other !== slug).map((other) => (
            <li key={other}>
              <Link
                href={pagePath(locale, other)}
                className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-card"
              >
                {otherPages[other]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageFrame>
  )
}
