/** `id` marks a question that tests or pages look up (the guest link question is 'guestLink'). */
export type Faq = { id?: string; question: string; answer: string }

type TitleText = { title: string; description: string }

export type FeatureKey =
  | 'split'
  | 'groups'
  | 'share'
  | 'backup'
  | 'settle'
  | 'scan'
  | 'currency'
  | 'analytics'
  | 'qrPay'

export type PillarKey = 'friends' | 'qr' | 'receipts'

export type StepKey = 'create' | 'participants' | 'record' | 'calculate'

export type ScreenKey = 'travels' | 'expenses' | 'analytics' | 'settlement'

export type CountryKey =
  | 'AR' | 'AT' | 'BO' | 'BR' | 'CN' | 'CO' | 'HR' | 'CZ' | 'EC'
  | 'EG' | 'HU' | 'IN' | 'IT' | 'KE' | 'KR' | 'MX' | 'PT' | 'RO'
  | 'RU' | 'SA' | 'RS' | 'SK' | 'SI' | 'ES' | 'TW' | 'TH' | 'UA' | 'BA' | 'ME'

/**
 * Countries whose fiscal QR codes the site advertises. Montenegro (ME) is
 * left out until 10 real receipts pass (app task T72); the app still reads it.
 */
export type QrCountryKey = 'HR' | 'RS' | 'BA' | 'SI'

/** All text of the landing page in one language. */
export type Dictionary = {
  meta: {
    /** Full <title> of the landing page (no "| Trevvy" template is added). */
    title: string
    /** Meta description, also og:description (120–155 characters). */
    description: string
  }
  nav: {
    features: string
    howItWorks: string
    faq: string
    support: string
    privacy: string
    language: string
    toggleMenu: string
  }
  hero: {
    titleStart: string
    titleHighlight: string
    subtitle: string
    appStore: string
    googlePlay: string
    howItWorks: string
    screenshotAlt: string
  }
  /** The three differentiators under the hero, each linking to its page. */
  pillars: {
    title: string
    items: Record<PillarKey, TitleText>
  }
  features: {
    eyebrow: string
    title: string
    subtitle: string
    items: Record<FeatureKey, TitleText>
  }
  countries: {
    eyebrow: string
    title: string
    subtitle: string
    footnote: string
    /** What the app reads for each QR country. */
    details: Record<QrCountryKey, string>
    names: Record<CountryKey, string>
  }
  howItWorks: {
    eyebrow: string
    title: string
    subtitle: string
    steps: Record<StepKey, TitleText>
  }
  preview: {
    eyebrow: string
    title: string
    subtitle: string
    screens: Record<ScreenKey, TitleText & { alt: string }>
  }
  faq: {
    eyebrow: string
    title: string
    subtitle: string
    items: Faq[]
  }
  cta: {
    title: string
    subtitle: string
    note: string
  }
  support: {
    eyebrow: string
    title: string
    subtitle: string
    emailTitle: string
    emailText: string
    inAppTitle: string
    inAppText: string
    inAppPath: string
    privacyTitle: string
    privacyText: string
    privacyLink: string
  }
  footer: {
    tagline: string
    product: string
    support: string
    helpCenter: string
    contact: string
    legal: string
    privacy: string
    terms: string
    deleteAccount: string
    languages: string
    rights: string
  }
  schema: {
    featureList: string[]
  }
}
