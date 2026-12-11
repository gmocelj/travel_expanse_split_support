import { DownloadCTA } from "@/components/landing/download-cta"
import { JsonLd } from "@/components/landing/json-ld"
import { PageFrame, sectionTitleClass } from "@/components/landing/page-frame"
import { SITE_URL, getDictionary, homeUrl } from "@/lib/i18n"
import { pageChrome } from "@/lib/i18n/pages/chrome"
import { breadcrumbJsonLd } from "@/lib/structured-data"
import { CHECKED_ON, CHECKED_ON_TEXT, REPORT_ERROR_EMAIL, type Comparison } from "@/lib/compare"

const linkClass = "text-primary underline-offset-4 hover:underline"

/** /compare/<slug>/ (English): dated, sourced facts side by side (T31). */
export function ComparePage({ comparison }: { comparison: Comparison }) {
  const d = getDictionary("en")
  const cta = { title: "Try Trevvy on your next trip", subtitle: "Free to download for iOS and Android.", note: d.cta.note }
  return (
    <PageFrame locale="en" name={comparison.h1} after={<DownloadCTA t={cta} hero={d.hero} placement="compare" />}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: pageChrome.en.home, url: homeUrl("en") },
          { name: comparison.h1, url: `${SITE_URL}/compare/${comparison.slug}/` },
        ])}
      />
      <header className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">{comparison.h1}</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">{comparison.intro}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Checked <time dateTime={CHECKED_ON}>{CHECKED_ON_TEXT}</time>. Found an error or something out of date? Write to{" "}
          <a href={`mailto:${REPORT_ERROR_EMAIL}`} className={linkClass}>{REPORT_ERROR_EMAIL}</a> and we will correct it.
        </p>
      </header>

      <section aria-labelledby="compare-rows" className="mt-14">
        <h2 id="compare-rows" className={sectionTitleClass}>Side by side</h2>
        <ul className="mt-8 flex flex-col gap-6">
          {comparison.rows.map((row) => (
            <li key={row.topic} className="rounded-3xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground">{row.topic}</h3>
              <dl className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold text-primary">Trevvy</dt>
                  <dd className="mt-1 leading-relaxed text-foreground">{row.trevvy}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-primary">{comparison.competitor}</dt>
                  <dd className="mt-1 leading-relaxed text-foreground">{row.competitor}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">
                Source:{" "}
                {row.sources.map((source, index) => (
                  <span key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{source.label}</a>
                    {index < row.sources.length - 1 ? ", " : ""}
                  </span>
                ))}
                {" "}· checked <time dateTime={CHECKED_ON}>{CHECKED_ON_TEXT}</time>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="compare-fit" className="mt-14">
        <h2 id="compare-fit" className={sectionTitleClass}>Which one fits your group</h2>
        <p className="mt-4 leading-relaxed text-foreground">{comparison.fit.competitor}</p>
        <p className="mt-4 leading-relaxed text-foreground">{comparison.fit.trevvy}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          {comparison.competitor} is a trademark of its owner. This page is not affiliated with or endorsed by {comparison.competitor}.
        </p>
      </section>
    </PageFrame>
  )
}
