import type { Metadata } from 'next'

// The page is for one link holder: keep it out of search and never send the
// address (which carries the token in its fragment) as a referrer.
export const metadata: Metadata = {
  title: 'Trip guest link',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function GuestLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
