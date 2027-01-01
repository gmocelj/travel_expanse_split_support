import type { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { Apple } from "lucide-react"
import { homePath, localeInfo, locales, type Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/types"
import { appStoreUrl, googlePlayUrl } from "@/lib/store-links"
import { SOCIAL_LINKS, type SocialNetwork } from "@/lib/social-links"
import { pagePath, type SitePageSlug } from "@/lib/site-pages"
import { friendsTexts } from "@/lib/i18n/pages/friends"
import { qrTexts } from "@/lib/i18n/pages/pay-with-qr"
import { receiptsTexts } from "@/lib/i18n/pages/scan-receipts"
import { pressTexts } from "@/lib/i18n/pages/press"

const linkClass = "text-sm text-muted-foreground hover:text-foreground transition-colors"

/** Footer links to the pages besides the landing page, in the page language. */
function sitePageLinks(locale: Locale): { slug: SitePageSlug; label: string }[] {
  return [
    { slug: "friends-without-app", label: friendsTexts[locale].nav },
    { slug: "pay-with-qr", label: qrTexts[locale].nav },
    { slug: "scan-receipts", label: receiptsTexts[locale].nav },
    { slug: "press", label: pressTexts[locale].nav },
  ]
}

/** Filled brand marks, drawn like the Google Play icon (no remote images or brand scripts). */
const socialIcons: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <path
        fillRule="evenodd"
        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm.25 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z"
      />
      <circle cx="17.5" cy="6.5" r="1.25" />
    </>
  ),
  facebook: (
    <path
      fillRule="evenodd"
      d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm1.6 19.8v-7.3h2.5l.4-3h-2.9V9.7c0-.85.25-1.45 1.5-1.45h1.6V5.6c-.3-.04-1.2-.12-2.25-.12-2.2 0-3.75 1.35-3.75 3.8v2.22H8.2v3h2.5v7.3z"
    />
  ),
}

interface FooterProps {
  locale: Locale
  t: Dictionary["footer"]
  nav: Dictionary["nav"]
  /** Where the language links lead; the landing page of each language when left out. */
  languageLinks?: Record<Locale, string>
}

export function Footer({ locale, t, nav, languageLinks }: FooterProps) {
  const home = homePath(locale)

  return (
    <footer className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href={home} className="flex items-center gap-2">
              <Image src="/trevvy-app-icon-96.png" alt="" width={32} height={32} className="rounded-lg ring-1 ring-primary/40" />
              <span className="text-xl font-semibold text-foreground">Trevvy</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {t.tagline}
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">{t.product}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href={`${home}#features`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {nav.features}
                  </Link>
                </li>
                <li>
                  <Link href={`${home}#how-it-works`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {nav.howItWorks}
                  </Link>
                </li>
                {sitePageLinks(locale).map((page) => (
                  <li key={page.slug}>
                    <Link href={pagePath(locale, page.slug)} className={linkClass}>
                      {page.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={appStoreUrl("footer")} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1">
                    <Apple className="h-3.5 w-3.5" />
                    App Store
                  </Link>
                </li>
                <li>
                  <Link href={googlePlayUrl("footer")} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/>
                    </svg>
                    Google Play
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">{t.support}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href={`${home}#support`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t.helpCenter}
                  </Link>
                </li>
                <li>
                  <a href="mailto:support@trevvy.app" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t.contact}
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">{t.legal}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t.terms}
                  </Link>
                </li>
                <li>
                  <Link href="/delete-account/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t.deleteAccount}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">{t.languages}</h3>
              <ul className="space-y-3">
                {locales.map((l) => (
                  <li key={l}>
                    <Link
                      href={languageLinks?.[l] ?? homePath(l)}
                      hrefLang={localeInfo[l].htmlLang}
                      lang={localeInfo[l].htmlLang}
                      aria-current={l === locale ? "true" : undefined}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span aria-hidden="true" className="text-base leading-none">{localeInfo[l].flag}</span>
                      {localeInfo[l].nativeName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Trevvy. {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a 
              href="mailto:support@trevvy.app" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              support@trevvy.app
            </a>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-1.5`}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {socialIcons[social.id]}
                </svg>
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
