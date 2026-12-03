import type { Metadata } from 'next'
import { englishPageMetadata } from '@/lib/i18n/metadata'
import { OpenPage } from '../open-page'

export const metadata: Metadata = englishPageMetadata('/open/scan/', {
  title: 'Scan a receipt with Trevvy',
  description:
    'Open this link on a phone with Trevvy installed to scan a receipt QR code, or get the app for iOS or Android and split the expense with your group.',
  robots: { index: false },
})

export default function Page() {
  return <OpenPage action="scan" />
}
