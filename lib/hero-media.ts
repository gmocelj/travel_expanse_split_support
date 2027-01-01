// What the landing hero shows next to the headline (GTM W1). Today the app
// screenshot; when the guest page demo clip exists (GTM §3.6), switch to
// `kind: 'video'` with an MP4 in public/ and a poster frame.
import type { ScreenshotName } from './screenshots.ts'

export type HeroMedia =
  | { kind: 'image'; screenshot: ScreenshotName; width: number; height: number }
  | { kind: 'video'; src: string; poster: string; width: number; height: number }

export const HERO_MEDIA: HeroMedia = {
  kind: 'image',
  screenshot: 'expenses-list',
  width: 390,
  height: 844,
}
