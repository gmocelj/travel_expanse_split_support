import Link from "next/link"
import { Link2, QrCode, ScanLine, type LucideIcon } from "lucide-react"
import type { Locale } from "@/lib/i18n/config"
import type { Dictionary, PillarKey } from "@/lib/i18n/types"
import { pagePath, type FeaturePageSlug } from "@/lib/site-pages"

const pillars: { key: PillarKey; slug: FeaturePageSlug; icon: LucideIcon }[] = [
  { key: "friends", slug: "friends-without-app", icon: Link2 },
  { key: "qr", slug: "pay-with-qr", icon: QrCode },
  { key: "receipts", slug: "scan-receipts", icon: ScanLine },
]

/** The three differentiators under the hero; each card links to its page. */
export function Pillars({ locale, t }: { locale: Locale; t: Dictionary["pillars"] }) {
  return (
    <section aria-labelledby="pillars-title" className="pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 id="pillars-title" className="sr-only">
          {t.title}
        </h2>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <li
              key={pillar.key}
              className="group relative rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-lg focus-within:ring-2 focus-within:ring-ring"
            >
              <div className="mb-5 inline-flex items-center justify-center rounded-2xl bg-primary/10 p-3">
                <pillar.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {/* The link covers the whole card (after:inset-0), so the card is one target with a short name. */}
                <Link
                  href={pagePath(locale, pillar.slug)}
                  className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
                >
                  {t.items[pillar.key].title}
                </Link>
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{t.items[pillar.key].description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
