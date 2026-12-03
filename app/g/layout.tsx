import type { Metadata } from 'next'
import { englishPageMetadata } from '@/lib/i18n/metadata'

// The page is for one link holder: keep it out of search and never send the
// address (which carries the token in its fragment) as a referrer.
// The canonical and og:url are the bare /g/ path: the token never appears in metadata.
export const metadata: Metadata = {
  ...englishPageMetadata('/g/', {
    title: 'Trip guest link | Trevvy',
    description:
      'Open a shared Trevvy trip in your browser: see who owes whom, add an expense or mark a payment, without installing the app or creating an account.',
  }),
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function GuestLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
