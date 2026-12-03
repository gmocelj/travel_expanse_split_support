import type { Metadata } from 'next'
import { englishPageMetadata } from '@/lib/i18n/metadata'
import { NotFoundClient } from './not-found-client'

// Exported as 404.html, which GitHub Pages serves with status 404 for every
// unknown path (and for /join/<token> invitation links). Next.js adds the
// noindex robots tag to this page by itself.
export const metadata: Metadata = englishPageMetadata('/404.html', {
  title: 'Page not found | Trevvy',
  description:
    'The page you opened does not exist or has moved. Trevvy splits group expenses, and friends can join from a link without installing the app.',
  robots: null,
})

export default function NotFound() {
  return <NotFoundClient />
}
