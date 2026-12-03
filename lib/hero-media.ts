// What the landing hero shows next to the headline (GTM W1). Today the app
// screenshot; when the guest page demo clip exists (GTM §3.6), switch to
// `kind: 'video'` with an MP4 in public/ and a poster frame.
// No imports: kept as plain data.

export type HeroMedia =
  | { kind: 'image'; src: string; width: number; height: number }
  | { kind: 'video'; src: string; poster: string; width: number; height: number }

export const HERO_MEDIA: HeroMedia = {
  kind: 'image',
  src: '/screenshots/expenses-list.webp',
  width: 390,
  height: 844,
}
