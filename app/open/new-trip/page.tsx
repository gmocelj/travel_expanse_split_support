import type { Metadata } from 'next'
import { englishPageMetadata } from '@/lib/i18n/metadata'
import { OpenPage } from '../open-page'

export const metadata: Metadata = englishPageMetadata('/open/new-trip/', {
  title: 'Plan your group trip in Trevvy',
  description:
    'Open this link on a phone with Trevvy installed to start a new trip, or get the app for iOS or Android, invite your friends and split every expense.',
  robots: { index: false },
})

export default function Page() {
  return <OpenPage action="newTrip" />
}
