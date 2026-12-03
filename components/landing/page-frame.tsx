import Link from "next/link"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { homePath, type Locale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n"
import { pageChrome } from "@/lib/i18n/pages/chrome"
import { pageLanguageLinks, type SitePageSlug } from "@/lib/site-pages"

interface PageFrameProps {
  locale: Locale
  /** The page's slug; without it (English-only pages) the language links lead to the landing pages. */
  slug?: SitePageSlug
  /** Short page name for the breadcrumb. */
  name: string
  children: React.ReactNode
  /** Rendered after the article, before the footer (the download call to action). */
  after?: React.ReactNode
}

/** Header, breadcrumb and footer around a page besides the landing page. */
export function PageFrame({ locale, slug, name, children, after }: PageFrameProps) {
  const d = getDictionary(locale)
  const chrome = pageChrome[locale]
  const languageLinks = slug ? pageLanguageLinks(slug) : undefined
  return (
    <main className="min-h-screen">
      <Header locale={locale} t={d.nav} languageLinks={languageLinks} />
      <article className="mx-auto max-w-4xl px-6 pt-28 pb-16 lg:px-8 lg:pt-36">
        <nav aria-label={chrome.breadcrumbLabel} className="mb-8 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={homePath(locale)} className="hover:text-foreground transition-colors underline-offset-4 hover:underline">
                {chrome.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {name}
            </li>
          </ol>
        </nav>
        {children}
      </article>
      {after}
      <Footer locale={locale} t={d.footer} nav={d.nav} languageLinks={languageLinks} />
    </main>
  )
}

export const sectionTitleClass = "text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance"
