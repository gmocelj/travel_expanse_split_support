'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { isFramed } from '@/lib/guest/frame-guard'
import { localeInfo, type Locale } from '@/lib/i18n/config'
import { guestTexts, pickGuestLocale } from '@/lib/i18n/guest'
import { GuestTripView } from './guest-trip-view'
import { MessageView } from './message-view'
import { useGuestTrip } from './use-guest-trip'

function browserLocale(): Locale {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
  return pickGuestLocale(languages)
}

// Language and frame state do not change while the page is open, so there is nothing to subscribe to.
const subscribe = () => () => {}
const framedNow = () => isFramed(window)
const onServer = () => null

/**
 * /g/#t=<token>. Everything depends on the browser (hash, language, frame), so
 * the static HTML is empty and the first client render matches it.
 */
export function GuestPage() {
  const locale = useSyncExternalStore(subscribe, browserLocale, onServer)
  const framed = useSyncExternalStore(subscribe, framedNow, onServer)

  useEffect(() => {
    if (locale === null) return
    const html = document.documentElement
    const previousLang = html.lang
    html.lang = localeInfo[locale].htmlLang
    return () => {
      html.lang = previousLang
    }
  }, [locale])

  if (locale === null || framed === null) return null
  const texts = guestTexts[locale]
  if (framed) {
    return <MessageView locale={locale} title={texts.framed.title} body={texts.framed.body} openLink={{ label: texts.framed.open, href: window.location.href }} />
  }
  return <GuestContent locale={locale} />
}

function GuestContent({ locale }: { locale: Locale }) {
  const { state, refreshError, paused, refreshing, reload } = useGuestTrip()
  const texts = guestTexts[locale]

  if (state === null) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <p role="status" className="text-muted-foreground">
          {texts.page.loading}
        </p>
      </main>
    )
  }
  if (state.kind === 'invalid') {
    return <MessageView locale={locale} title={texts.invalid.title} body={texts.invalid.body} hint={texts.invalid.hint} />
  }
  if (state.kind === 'unavailable') {
    return (
      <MessageView
        locale={locale}
        title={texts.unavailable.title}
        body={texts.unavailable.body}
        detail={texts.errors[state.error]}
        retry={{ label: texts.unavailable.retry, onRetry: () => void reload() }}
        hint={texts.invalid.hint}
      />
    )
  }
  if (state.kind === 'aborted') return null
  return (
    <GuestTripView
      state={state}
      locale={locale}
      texts={texts}
      refreshError={refreshError}
      paused={paused}
      refreshing={refreshing}
      onRefresh={reload}
    />
  )
}
