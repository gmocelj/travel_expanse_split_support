import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ComparePage } from "@/components/landing/compare-page"
import { COMPARISONS, COMPARISON_PAGES_APPROVED, comparisonBySlug } from "@/lib/compare"
import { englishPageMetadata } from "@/lib/i18n/metadata"
import { ogImagePath } from "@/lib/og-images"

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
  // The competitor's name stays in the <title> only (GTM §3.3): description,
  // social titles and the image are generic.
  return englishPageMetadata(`/compare/${comparison.slug}/`, {
    title: comparison.title,
    socialTitle: "Trevvy compared",
    description: comparison.description,
    type: "article",
    image: ogImagePath("compare"),
    ...(!COMPARISON_PAGES_APPROVED && { robots: { index: false, follow: true } }),
  })
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const comparison = comparisonBySlug(slug)
  if (!comparison) notFound()
  return <ComparePage comparison={comparison} />
}
