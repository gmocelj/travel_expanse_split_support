'use client'

import { useCallback, useState } from 'react'
import { formatDay, formatTimestamp, withDate } from '@/lib/guest/format'
import type { GuestPageState } from '@/lib/guest/load-page'
import type { GuestErrorCode } from '@/lib/guest/errors'
import { localeInfo, type Locale } from '@/lib/i18n/config'
import type { GuestTexts } from '@/lib/i18n/guest'
import { BalancesSection } from './balances-section'
import { ExpensesSection } from './expenses-section'
import { GuestFollowUpCta } from './follow-up-cta'
import { GetAppCta } from './get-app-cta'
import { PaymentsSection } from './payments-section'
import { secondaryButtonClass } from './styles'

type ReadyState = Extract<GuestPageState, { kind: 'ready' }>

interface GuestTripViewProps {
  state: ReadyState
  locale: Locale
  texts: GuestTexts
  refreshError: GuestErrorCode | null
  paused: boolean
  refreshing: boolean
  onRefresh: () => Promise<void>
}

export function GuestTripView({ state, locale, texts, refreshError, paused, refreshing, onRefresh }: GuestTripViewProps) {
  const { view, token } = state
  const htmlLang = localeInfo[locale].htmlLang
  const [notice, setNotice] = useState('')
  // Becomes true after the guest's first expense or payment in this visit.
  const [acted, setActed] = useState(false)

  const written = useCallback(
    (message: string) => {
      setNotice(message)
      setActed(true)
      void onRefresh()
    },
    [onRefresh],
  )

  const dates = view.dateRange
    ? [view.dateRange.start, view.dateRange.end]
        .filter((day): day is string => day !== null)
        .map((day) => formatDay(day, htmlLang))
        .join(' – ')
    : null

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-5 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="break-words text-3xl font-bold tracking-tight text-foreground">{view.tripName}</h1>
        {dates && <p className="text-muted-foreground">{dates}</p>}
        <p className="text-sm text-muted-foreground">
          {withDate(texts.page.expires, formatTimestamp(view.expiresAt, htmlLang))}
        </p>
        {!view.canWrite && (
          <p className="mt-2 rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground">
            {texts.page.viewOnly}
          </p>
        )}
      </header>

      <div role="status" aria-live="polite" className="min-h-6 text-sm font-medium text-primary">
        {notice}
      </div>
      {refreshError && (
        <p role="alert" className="text-sm font-medium text-destructive-foreground">
          {texts.errors[refreshError]}
        </p>
      )}
      {paused && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-secondary p-4">
          <p className="min-w-0 flex-1 text-sm">{texts.refresh.stale}</p>
          <button type="button" className={secondaryButtonClass} onClick={() => void onRefresh()} disabled={refreshing}>
            {refreshing ? texts.refresh.refreshing : texts.refresh.button}
          </button>
        </div>
      )}

      {acted && <GuestFollowUpCta texts={texts.followUp} />}

      <BalancesSection
        balances={view.balances}
        uncountedExpenses={view.uncountedExpenses}
        ratePendingExpenses={view.ratePendingExpenses}
        symbol={view.currencySymbol}
        currencyCode={view.currencyCode}
        htmlLang={htmlLang}
        texts={texts.balances}
      />
      <PaymentsSection
        payments={view.suggestedPayments}
        ratePending={view.ratePendingExpenses > 0}
        participants={view.participants}
        token={token}
        symbol={view.currencySymbol}
        currencyCode={view.currencyCode}
        htmlLang={htmlLang}
        texts={texts}
        canWrite={view.canWrite}
        onWritten={written}
      />
      <ExpensesSection
        expenses={view.expenses}
        participants={view.participants}
        token={token}
        symbol={view.currencySymbol}
        currencyCode={view.currencyCode}
        htmlLang={htmlLang}
        texts={texts}
        canWrite={view.canWrite}
        onWritten={written}
      />
      <GetAppCta locale={locale} texts={texts.cta} />
    </main>
  )
}
