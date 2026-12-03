import { MAX_FREE_SHARED_TRIPS } from '../../pricing.ts'
import type { Dictionary } from '../types'

export const en: Dictionary = {
  meta: {
    title: 'Trevvy – Split Travel Expenses Effortlessly',
    description:
      'Track shared costs, settle balances, and enjoy your trip with friends. The simple, fast, and stress-free way to split travel expenses — no account required.',
    keywords: [
      'travel expense splitting',
      'split travel expenses app',
      'group trip app',
      'split costs with friends',
      'travel budget app',
      'expense tracker',
      'settle debts',
      'trip expenses',
      'iOS Android travel app',
    ],
    ogTitle: 'Trevvy – Split Travel Expenses Effortlessly',
    ogDescription: 'Track shared costs, settle balances, and enjoy your trip with friends. No account required.',
  },
  nav: {
    features: 'Features',
    howItWorks: 'How It Works',
    faq: 'FAQ',
    support: 'Support',
    privacy: 'Privacy',
    language: 'Language',
    toggleMenu: 'Toggle menu',
  },
  hero: {
    titleStart: "Split group expenses.",
    titleHighlight: "Friends join from a link, no app needed.",
    subtitle:
      "Send one link: friends see the balances and add expenses in their browser, with no app or account. Trevvy works out who owes whom, and in Serbia a debt is paid back with one IPS QR scan.",
    appStore: 'Download on App Store',
    googlePlay: 'Get it on Google Play',
    howItWorks: 'See How It Works',
    screenshotAlt: 'Trevvy app – Expenses screen',
  },
  pillars: {
    title: "What Trevvy does for your group",
    items: {
      friends: {
        title: "Friends don't need the app",
        description: "They open a link in the browser to see the balances, add an expense or mark a payment.",
      },
      qr: {
        title: "Pay back with one scan",
        description: "Show a payment QR code for a debt and your friend scans it in their bank app. Tested with the Serbian IPS QR; other formats are being tested.",
      },
      receipts: {
        title: "Receipt to expense in seconds",
        description: "Scan the fiscal QR code on a receipt and the amount, date and currency are filled in. Premium or Trip Pass.",
      },
    },
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything you need to split expenses',
    subtitle:
      'Focus on enjoying your trip while Trevvy handles the money math. QR/OCR scanning, live exchange rates, and analytics require Premium.',
    items: {
      split: {
        title: 'Split expenses easily',
        description: 'Add shared costs and Trevvy automatically calculates who owes what. No more manual math.',
      },
      groups: {
        title: 'Perfect for group trips',
        description: 'Trips, shared flats, couples, events or clubs — track accommodation, food, transport, and activities all in one place.',
      },
      share: {
        title: 'Share trips with friends',
        description:
          `Invite friends with a link. Everyone adds expenses to the same trip and sees changes live. Sharing is free for up to ${MAX_FREE_SHARED_TRIPS} trips at once, and friends join for free.`,
      },
      backup: {
        title: 'Backup across phones',
        description:
          'Sign in and your trips are backed up to your account, so you get them back on a new phone. No account needed to start.',
      },
      settle: {
        title: 'Optimized settlements',
        description: 'See exactly who needs to pay whom with clear, minimized payment suggestions.',
      },
      scan: {
        title: 'QR & OCR receipt scanning',
        description:
          "Scan supported fiscal receipt QR codes or use OCR for printed receipts from any country. Review extracted amounts, currencies and dates before saving.",
      },
      currency: {
        title: 'Multi-currency support',
        description:
          'Log expenses in any currency with your own rate, or let live exchange rates keep every amount accurate.',
      },
      analytics: {
        title: 'Analytics dashboard',
        description:
          'See spending by category and budget vs. actual for each trip, and your spending across all trips in a year.',
      },
      qrPay: {
        title: 'Settle up with a bank QR',
        description:
          'Show a payment QR code for a debt and your friend pays it from their bank app: IPS QR in Serbia (RSD), EPC QR in the euro area (EUR, being tested).',
      },
    },
  },
  countries: {
    eyebrow: 'QR Receipt Scanning',
    title: "Fiscal receipt QR formats",
    subtitle:
      "Amount, date and currency are read from the fiscal QR code in Croatia, Montenegro, Serbia and Republika Srpska (Bosnia and Herzegovina). In Slovenia the QR code gives the date offline and the company name online. What is filled in depends on the country.",
    footnote: "Receipts from the Federation of Bosnia and Herzegovina and from other countries can be scanned with OCR instead. Results depend on image quality, language and layout. In Slovenia you enter the amount by hand. Shop or company names need an internet connection.",
    details: {
      HR: "Amount, date and currency read from the QR code. Works offline.",
      ME: "Amount, date and currency read from the QR code. Works offline.",
      RS: "Amount, date and currency read offline. Shop name added when you are online.",
      BA: "Republika Srpska: amount, date and currency read offline, shop name when online. Federation of BiH: OCR of the printed receipt.",
      SI: "Date read from the QR code offline; company name added when you are online. The Slovenian QR code has no amount, so you enter it.",
    },
    names: {
      AR: 'Argentina',
      AT: 'Austria',
      BO: 'Bolivia',
      BR: 'Brazil',
      CN: 'China',
      CO: 'Colombia',
      HR: 'Croatia',
      BA: 'Bosnia and Herzegovina',
      ME: 'Montenegro',
      CZ: 'Czech Republic',
      EC: 'Ecuador',
      EG: 'Egypt',
      HU: 'Hungary',
      IN: 'India',
      IT: 'Italy',
      KE: 'Kenya',
      KR: 'South Korea',
      MX: 'Mexico',
      PT: 'Portugal',
      RO: 'Romania',
      RU: 'Russia',
      SA: 'Saudi Arabia',
      RS: 'Serbia',
      SK: 'Slovakia',
      SI: 'Slovenia',
      ES: 'Spain',
      TW: 'Taiwan',
      TH: 'Thailand',
      UA: 'Ukraine',
    },
  },
  howItWorks: {
    eyebrow: 'How It Works',
    title: 'Get started in minutes',
    subtitle: 'Simple steps to stress-free expense splitting.',
    steps: {
      create: {
        title: 'Create a trip',
        description: 'Start by creating a new trip and give it a memorable name.',
      },
      participants: {
        title: 'Add participants',
        description: 'Add your travel companions by name, or invite them with a link to add expenses together.',
      },
      record: {
        title: 'Record expenses',
        description: 'Log expenses as they happen. Trevvy keeps track of everything.',
      },
      calculate: {
        title: 'Trevvy calculates',
        description: 'Get instant balance updates and see who owes what.',
      },
    },
  },
  preview: {
    eyebrow: 'App Preview',
    title: 'Beautiful, intuitive design',
    subtitle: 'Designed for real travel situations with a focus on speed and clarity.',
    screens: {
      travels: {
        alt: 'Travels list – manage your trips',
        title: 'Your Travels',
        description: 'Create trips, set budgets, and track spending across all your travels in one place.',
      },
      expenses: {
        alt: 'Expenses list with categories',
        title: 'Track Expenses',
        description: 'Log every expense with a category, see who paid, and which participants are split in.',
      },
      analytics: {
        alt: 'Analytics – spending by category donut chart',
        title: 'Spending Analytics',
        description: 'Visualise spending by category with charts. See budget vs. actual at a glance.',
      },
      settlement: {
        alt: 'Settlement – recorded payments',
        title: 'Easy Settlement',
        description: 'See outstanding debts, record payments, and mark them completed when settled.',
      },
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    subtitle: 'Everything you need to know about Trevvy.',
    items: [
      {
        question: 'What is Trevvy?',
        answer:
          'Trevvy is a travel expense splitting app for iOS and Android. Create a trip, add friends, log shared expenses, and Trevvy calculates who owes what — with optimized settlement suggestions so everyone pays as few transfers as possible.',
      },
      {
        question: 'Which app is best for splitting travel expenses with friends?',
        answer:
          "Trevvy is built for travel: split group expenses, track budgets in 150+ currencies and scan receipts. Core expense tracking works offline without an account. QR scanning supports selected formats; OCR can be used for printed receipts from any country. Free for up to 7 active trips.",
      },
      {
        question: 'Is Trevvy free?',
        answer:
          `Yes. Creating trips, adding participants, logging expenses, viewing balances, and sharing up to ${MAX_FREE_SHARED_TRIPS} trips at once is completely free with up to 7 active trips. Premium unlocks QR/OCR receipt scanning, live exchange rates, the analytics dashboard, archiving, more shared trips, and unlimited trips.`,
      },
      {
        question: 'Which languages is Trevvy available in?',
        answer:
          'Trevvy is available in English, Serbian, Croatian, Bosnian, Russian, German and Spanish. The app follows the language of your phone; you can also pick a language in Settings, and Trevvy keeps it.',
      },
      {
        question: 'Can I share a trip with friends?',
        answer:
          `Yes. Share a trip and send the invite link; friends who join can add and edit expenses with you, and everyone sees changes as they happen. Sharing is free for up to ${MAX_FREE_SHARED_TRIPS} trips at once; for more, the owner needs Premium or a Trip Pass for that trip. Invited friends always join for free.`,
      },
      {
        id: 'guestLink',
        question: "Do my friends need the app?",
        answer:
          "No. Besides inviting friends into the app, you can send a guest link. In their browser, without an account, they see the balances and expenses, add an expense and mark a payment as paid. A free guest link is valid for a limited time; with Premium you choose a longer one, and guests never pay.",
      },
      {
        question: 'How does QR receipt scanning work?',
        answer:
          "Scan a supported receipt QR code to pre-fill the expense form with the available details. Some QR codes include data directly; others need an internet connection to retrieve it. Review the extracted amount, currency and date before saving.",
      },
      {
        question: 'Which countries are supported for QR scanning?',
        answer:
          "Fiscal QR codes are read in Croatia and Montenegro (amount, date and currency, offline), in Serbia and Republika Srpska in Bosnia and Herzegovina (amount, date and currency offline; shop name added when online) and in Slovenia (date offline, company name when online; the amount is not in the Slovenian QR code, so you enter it by hand). Receipts from the Federation of Bosnia and Herzegovina and from other countries can be scanned with OCR. OCR results depend on image quality, language and layout.",
      },
      {
        question: 'Does Trevvy support multiple currencies?',
        answer:
          'Yes. You can log each expense in any currency and enter the exchange rate yourself; each trip has its own base currency. Premium fetches live exchange rates automatically.',
      },
      {
        question: 'Do I need an account to use Trevvy?',
        answer:
          'No. Trevvy works without sign-up — just download it and start creating trips. Sign in with Apple, Google, or your email only if you want to back up your trips or share them with friends.',
      },
      {
        question: 'Is my data stored online?',
        answer:
          'Only if you sign in. Without an account everything stays on your device. With an account, your trips are also stored on our servers so they are backed up and can be shared; receipt photos always stay on your device. See the Privacy Policy for details.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'In the app, go to Settings → Account → Delete account. Your account and the trips stored with it are deleted; trips you shared stay with their members, read-only. You can also request deletion at trevvy.app/delete-account.',
      },
      {
        question: 'What is a Trip Pass?',
        answer:
          "A Trip Pass is a one-time purchase that unlocks Premium features for a single trip for 17 days — receipt scanning, live exchange rates and analytics. It's ideal if you only need Premium for one trip without committing to a subscription. It also lets you share that trip. Archiving trips needs a subscription.",
      },
      {
        question: 'How are settlements optimized?',
        answer:
          'Trevvy uses a debt simplification algorithm that minimizes the number of payments needed to settle all balances. Instead of everyone paying everyone else, Trevvy finds the fewest possible transfers to get everyone to zero.',
      },
      {
        question: 'Can I export my trip data?',
        answer: 'Yes. You can share a summary of your trip expenses and balances directly from the app.',
      },
    ],
  },
  cta: {
    title: 'Start your next trip without money stress',
    subtitle: 'Download Trevvy today and focus on making memories, not managing spreadsheets.',
    note: 'Free to download • No account required to start',
  },
  support: {
    eyebrow: 'Support',
    title: "We're here to help",
    subtitle: 'If you experience issues or have questions about Trevvy, please contact us.',
    emailTitle: 'Email Support',
    emailText: 'Get help via email.',
    inAppTitle: 'In-App Support',
    inAppText: 'Access help directly from the app.',
    inAppPath: 'Settings → Help & Support',
    privacyTitle: 'Privacy Policy',
    privacyText: 'Learn how we protect your data.',
    privacyLink: 'Read Privacy Policy',
  },
  footer: {
    tagline: 'The simple, fast, and stress-free way to split travel expenses with friends.',
    product: 'Product',
    support: 'Support',
    helpCenter: 'Help Center',
    contact: 'Contact Us',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    deleteAccount: 'Delete Account',
    languages: 'Languages',
    rights: 'All rights reserved.',
  },
  schema: {
    description:
      'Track shared costs, settle balances, and enjoy your trip with friends. The simple, fast, and stress-free way to split travel expenses — share a trip so everyone adds expenses together.',
    featureList: [
      'Expense splitting with optimized settlement',
      `Trip sharing with live updates, free for up to ${MAX_FREE_SHARED_TRIPS} trips`,
      'Bank QR settle-up: IPS in Serbia, EPC in the euro area (being tested)',
      "Supported fiscal QR formats and OCR for printed receipts from any country",
      'Multi-currency support with live exchange rates',
      'Spending analytics and charts',
      'Offline-first; optional account for backup and sharing',
      'Trip Pass for single-trip premium access',
      'Available in English, Serbian, Croatian, Bosnian, Russian, German and Spanish',
    ],
  },
}
