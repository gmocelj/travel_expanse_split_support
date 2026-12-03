import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ComparePage } from "@/components/landing/compare-page"
import { COMPARISONS, COMPARISON_PAGES_APPROVED, comparisonBySlug } from "@/lib/compare"
import { SITE_URL } from "@/lib/i18n/config"

// English-only comparison pages (T31). noindex and out of the sitemap until the
// owner sets COMPARISON_PAGES_APPROVED in lib/compare.ts.

export const dynamicParams = false

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const comparison = comparisonBySlug(slug)
  if (!comparison) return {}
  const url = `${SITE_URL}/compare/${comparison.slug}/`
  // The competitor's name stays in the <title> only (GTM §3.3): description and
  // social titles are generic.
  const social = { title: "Trevvy compared", description: comparison.description }
  return {
    title: { absolute: comparison.title },
    description: comparison.description,
    alternates: { canonical: url },
    robots: COMPARISON_PAGES_APPROVED ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: "article", url, siteName: "Trevvy", locale: "en_US", ...social, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Trevvy" }] },
    twitter: { card: "summary_large_image", ...social, images: ["/og-image.png"] },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const comparison = comparisonBySlug(slug)
  if (!comparison) notFound()
  return <ComparePage comparison={comparison} />
}
