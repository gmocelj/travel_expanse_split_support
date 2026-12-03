// Text shapes of the differentiator pages and the press page (T30).
// Only type imports here: tests run these files directly with Node type stripping.
import type { PaymentQrStandardKey } from '../../payment-qr-standards.ts'

export interface PageFaq {
  question: string
  answer: string
}

export interface PageStep {
  title: string
  description: string
}

/** Shared structure of the pages built from the GTM §3.2 template. */
export interface FeaturePageTexts {
  meta: { title: string; description: string }
  /** Short page name: breadcrumb, footer and language-neutral links. */
  nav: string
  eyebrow: string
  /** The promise, used as the h1. */
  title: string
  intro: string
  steps: [PageStep, PageStep, PageStep]
  /** Alt text of the app screenshot shown on the page. */
  mediaAlt: string
  /** The honest limits box. */
  limits: string[]
  faq: PageFaq[]
  cta: { title: string; body: string }
}

export interface FriendsPageTexts extends FeaturePageTexts {
  see: { title: string; items: string[] }
}

export interface QrPageTexts extends FeaturePageTexts {
  standards: {
    title: string
    intro: string
    caption: string
    country: string
    currency: string
    format: string
    status: string
    tested: string
    testing: string
    note: string
    regions: Record<PaymentQrStandardKey, string>
  }
}

export interface ReceiptsPageTexts extends FeaturePageTexts {
  /** The country list itself comes from the landing dictionary (countries). */
  countries: { title: string; intro: string; country: string; details: string; caption: string }
}

/** Labels shared by every page. */
export interface PageChrome {
  home: string
  breadcrumbLabel: string
  howItWorks: string
  limitsTitle: string
  faqTitle: string
  morePages: string
}

export interface PressTexts {
  meta: { title: string; description: string }
  nav: string
  title: string
  intro: string
  shortTitle: string
  short: string
  longTitle: string
  long: string[]
  factsTitle: string
  facts: string[]
  assetsTitle: string
  assets: { icon: string; screenshots: string; screenshotNames: [string, string, string, string] }
  assetsNote: string
  contactTitle: string
  contactText: string
  downloadTitle: string
}
