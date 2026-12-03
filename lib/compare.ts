// Comparison pages (Trevvy T31, GTM §3.3). English only for now.
// Rules: facts only, each with a source on the competitor's (or its payment
// partner's) own site and the date it was checked; rows where the competitor is
// better stay in; unconfirmed points say "We could not find/confirm …"; no
// logos; the competitor name appears in the page title, never in other
// metadata. Re-check every row before each publish and at least quarterly.
// Only relative .ts imports: tests load this file with Node type stripping.
import { MAX_FREE_SHARED_TRIPS } from './pricing.ts'

/**
 * The owner's approval. While false the pages are noindex, stay out of the
 * sitemap and are not linked from the site. Flip it only after the owner (and,
 * for a translated version, a legal check) approved the texts.
 */
export const COMPARISON_PAGES_APPROVED = false

/** When every row below was last checked against its source (ISO date). */
export const CHECKED_ON = '2026-12-03'
export const CHECKED_ON_TEXT = '3 December 2026'

export const REPORT_ERROR_EMAIL = 'support@trevvy.app'

export interface ComparisonSource {
  label: string
  url: string
}

export interface ComparisonRow {
  topic: string
  trevvy: string
  competitor: string
  /** Which side this row favours, so the page stays fair (rows the competitor wins are kept). */
  better: 'trevvy' | 'competitor' | 'equal' | 'unconfirmed'
  sources: ComparisonSource[]
}

export interface Comparison {
  slug: 'trevvy-vs-splitwise' | 'trevvy-vs-tricount'
  competitor: 'Splitwise' | 'Tricount'
  /** Full <title>; the only metadata that names the competitor. */
  title: string
  /** Meta description, without the competitor's name. */
  description: string
  h1: string
  intro: string
  rows: ComparisonRow[]
  /** Plain advice on who is better served by which app. */
  fit: { trevvy: string; competitor: string }
}

const TREVVY_PRICING =
  `Free for up to 7 active trips, with sharing of up to ${MAX_FREE_SHARED_TRIPS} trips at a time. Premium (subscription) or a one-time Trip Pass adds receipt scanning, live exchange rates and analytics. No ads.`

const SPLITWISE: ComparisonSource = { label: 'splitwise.com', url: 'https://www.splitwise.com/' }
const SPLITWISE_PRO: ComparisonSource = { label: 'splitwise.com/pro', url: 'https://www.splitwise.com/pro' }
const TINK_SPLITWISE: ComparisonSource = {
  label: 'Tink, 20 October 2025',
  url: 'https://tink.com/blog/news/splitwise-pay-by-bank-germany-france/',
}
const TRICOUNT: ComparisonSource = { label: 'tricount.com', url: 'https://www.tricount.com/' }
const TRICOUNT_REQUESTS: ComparisonSource = {
  label: 'tricount.com, payment requests',
  url: 'https://tricount.com/expense-tracker-features/payment-requests',
}

export const COMPARISONS: readonly Comparison[] = [
  {
    slug: 'trevvy-vs-splitwise',
    competitor: 'Splitwise',
    title: 'Trevvy vs Splitwise: a fact-checked comparison | Trevvy',
    description:
      'How Trevvy compares on price, platforms, paying back, receipts and friends without an account. Sourced and dated facts.',
    h1: 'Trevvy and Splitwise, compared',
    intro:
      'Both apps split shared costs and show who owes whom. Below are the differences we could check on each company’s own pages, with links, including the points where Splitwise is ahead.',
    rows: [
      {
        topic: 'Platforms',
        trevvy: 'iOS and Android apps. Friends can also open a guest link in any browser.',
        competitor: 'Splitwise says it is “Free for iPhone, Android, and web”, so it can also be used in a web browser by members.',
        better: 'competitor',
        sources: [SPLITWISE],
      },
      {
        topic: 'Price and limits',
        trevvy: TREVVY_PRICING,
        competitor:
          'A free version and Splitwise Pro. Pro lists “Unlimited expenses”, “Add as many expenses as you like each day” and an “Ad-free experience”.',
        better: 'equal',
        sources: [SPLITWISE_PRO],
      },
      {
        topic: 'Paying a friend back',
        trevvy:
          'Shows a bank payment QR code for a debt that your friend scans in their bank app. Tested with the Serbian IPS QR; euro, Czech, Polish and Swiss formats are being tested. Trevvy does not move money.',
        competitor:
          'Pay by Bank, powered by Tink, sends money from inside the app in the UK, France, Germany and Austria.',
        better: 'competitor',
        sources: [TINK_SPLITWISE],
      },
      {
        topic: 'Receipts',
        trevvy:
          'Premium or Trip Pass: reads the fiscal QR code on receipts from Croatia, Montenegro, Serbia, Republika Srpska and Slovenia; OCR for printed receipts elsewhere. No item-by-item split.',
        competitor: 'Splitwise Pro lists “Receipt scanning” and “Itemization”.',
        better: 'competitor',
        sources: [SPLITWISE_PRO],
      },
      {
        topic: 'Currencies',
        trevvy: 'Any currency per expense with your own rate, free. Live exchange rates with Premium or a Trip Pass.',
        competitor: 'Splitwise Pro lists “Currency conversion”.',
        better: 'equal',
        sources: [SPLITWISE_PRO],
      },
      {
        topic: 'Friends without an account',
        trevvy:
          'With a guest link, friends see balances, add an expense and mark a payment in their browser, without an account.',
        competitor: 'We could not find a way on splitwise.com for friends without an account to add expenses.',
        better: 'unconfirmed',
        sources: [SPLITWISE],
      },
    ],
    fit: {
      trevvy:
        'Trevvy may suit you if your friends will not install another app, if you settle up in Serbia with IPS QR, or if you scan fiscal receipts from the region.',
      competitor:
        'Splitwise may suit you if your group wants a web app, pays back inside the app in the UK, France, Germany or Austria, or needs receipts split by item.',
    },
  },
  {
    slug: 'trevvy-vs-tricount',
    competitor: 'Tricount',
    title: 'Trevvy vs Tricount: a fact-checked comparison | Trevvy',
    description:
      'How Trevvy compares on price, paying back, bank connection and friends without the app. Sourced and dated facts.',
    h1: 'Trevvy and Tricount, compared',
    intro:
      'Both apps split shared costs and show who owes whom. Below are the differences we could check on each company’s own pages, with links, including the points where Tricount is ahead.',
    rows: [
      {
        topic: 'Price',
        trevvy: TREVVY_PRICING,
        competitor: 'Tricount says: “Free. No ads. No limits.”',
        better: 'competitor',
        sources: [TRICOUNT],
      },
      {
        topic: 'Users',
        trevvy: 'A new app with a small user base so far.',
        competitor: 'Tricount says: “Join more than 20 million people using tricount.”',
        better: 'competitor',
        sources: [TRICOUNT],
      },
      {
        topic: 'Platforms',
        trevvy: 'iOS and Android apps. Friends can also open a guest link in any browser.',
        competitor: 'Tricount says it is “Available on iOS and Android”.',
        better: 'equal',
        sources: [TRICOUNT],
      },
      {
        topic: 'Bank connection',
        trevvy: 'Not connected to any bank. Trevvy does not move money.',
        competitor: 'A bunq card can be connected to add shared expenses automatically as you spend.',
        better: 'competitor',
        sources: [TRICOUNT],
      },
      {
        topic: 'Paying a friend back',
        trevvy:
          'Shows a bank payment QR code for a debt that your friend scans in their bank app. Tested with the Serbian IPS QR; euro, Czech, Polish and Swiss formats are being tested.',
        competitor: 'You share a payment request “with the amount to pay back” from the app.',
        better: 'equal',
        sources: [TRICOUNT_REQUESTS],
      },
      {
        topic: 'Friends without the app',
        trevvy:
          'With a guest link, friends see balances, add an expense and mark a payment in their browser, without installing anything or creating an account.',
        competitor:
          'We could not confirm on tricount.com whether friends can add expenses from a browser without the app. The site says you can “Try tricount without signing up”.',
        better: 'unconfirmed',
        sources: [TRICOUNT],
      },
    ],
    fit: {
      trevvy:
        'Trevvy may suit you if your friends will not install another app, if you settle up in Serbia with IPS QR, or if you scan fiscal receipts from the region.',
      competitor:
        'Tricount may suit you if you want everything free without limits, use a bunq card, or your group already uses it.',
    },
  },
]

export function comparisonBySlug(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug)
}
