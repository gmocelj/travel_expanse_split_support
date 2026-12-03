import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SitePage, sitePageMeta } from "@/components/landing/site-pages"
import { isLocale, prefixedLocales } from "@/lib/i18n/config"
import { sitePageMetadata } from "@/lib/i18n/metadata"
import type { SitePageSlug } from "@/lib/site-pages"

// Route helpers for the pages in lib/site-pages.ts: English at app/<slug>/,
// every other language at app/[lang]/<slug>/ (same split as the landing page).

type LangProps = { params: Promise<{ lang: string }> }

export function englishSitePage(slug: SitePageSlug) {
  return {
    metadata: sitePageMetadata("en", slug, sitePageMeta("en", slug)) satisfies Metadata,
    Page: function EnglishSitePage() {
      return <SitePage locale="en" slug={slug} />
    },
  }
}

export function localizedSitePage(slug: SitePageSlug) {
  return {
    generateStaticParams: () => prefixedLocales.map((lang) => ({ lang })),
    generateMetadata: async ({ params }: LangProps): Promise<Metadata> => {
      const { lang } = await params
      if (!isLocale(lang)) return {}
      return sitePageMetadata(lang, slug, sitePageMeta(lang, slug))
    },
    Page: async function LocalizedSitePage({ params }: LangProps) {
      const { lang } = await params
      if (!isLocale(lang) || lang === "en") notFound()
      return <SitePage locale={lang} slug={slug} />
    },
  }
}
