'use client'

import { useState } from 'react'
import { formatMoney } from '@/lib/guest/format'
import { fillTemplate, type GuestTexts } from '@/lib/i18n/guest'
import type { PaymentView } from '@/lib/guest/view-model'
import { MarkPaidForm } from './mark-paid-form'
import { cardClass, secondaryButtonClass } from './styles'

interface PaymentsSectionProps {
  payments: PaymentView[]
  /** Some expenses are left out until their exchange rate is updated: the payments may change. */
  ratePending: boolean
  participants: { id: string; name: string }[]
  token: string
  symbol: string
  currencyCode: string
  htmlLang: string
  texts: GuestTexts
  /** False for a view-only link (T45): no mark-paid button and no form. */
  canWrite: boolean
  onWritten: (notice: string) => void
}

export function PaymentsSection({
  payments,
  ratePending,
  participants,
  token,
  symbol,
  currencyCode,
  htmlLang,
  texts,
  canWrite,
  onWritten,
}: PaymentsSectionProps) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const selected = payments.find((payment) => payment.key === selectedKey && payment.canMarkPaid) ?? null

  return (
    <section aria-labelledby="guest-payments" className="rounded-2xl border border-border bg-card p-5">
      <h2 id="guest-payments" className="mb-3 text-lg font-semibold">
        {texts.payments.title}
      </h2>
      {payments.length === 0 ? (
        <p className="text-muted-foreground">{ratePending ? texts.payments.ratePending : texts.payments.none}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {payments.map((payment) => {
            const amount = formatMoney(payment.amount, symbol, currencyCode, htmlLang)
            const line = fillTemplate(texts.payments.line, { from: payment.fromName, to: payment.toName })
            return (
              <li key={payment.key} className="flex flex-wrap items-center justify-between gap-3">
                <p className="min-w-0 break-words">
                  <span className="font-medium">{line}</span>{' '}
                  <span className="whitespace-nowrap text-muted-foreground">{amount}</span>
                </p>
                {/* A side that is no participant cannot be recorded by the server (T66 G1). */}
                {canWrite && (payment.canMarkPaid ? (
                  <button
                    type="button"
                    className={secondaryButtonClass}
                    aria-expanded={selectedKey === payment.key}
                    aria-label={fillTemplate(texts.payments.markPaidLabel, {
                      from: payment.fromName,
                      to: payment.toName,
                      amount,
                    })}
                    onClick={() => setSelectedKey(payment.key)}
                  >
                    {texts.payments.markPaid}
                  </button>
                ) : null)}
              </li>
            )
          })}
        </ul>
      )}
      {ratePending && payments.length > 0 && (
        <p className="mt-3 text-sm text-muted-foreground">{texts.payments.ratePending}</p>
      )}
      {canWrite && ratePending && payments.length > 0 && (
        <p className="mt-1 text-sm text-muted-foreground">{texts.payments.markPaidAfterRate}</p>
      )}
      {canWrite && selected && (
        <div className={`mt-4 ${cardClass} bg-background`}>
          <MarkPaidForm
            key={`${selected.key}|${selected.amount}`}
            payment={selected}
            participants={participants}
            token={token}
            currencyCode={currencyCode}
            texts={texts}
            onDone={(notice) => {
              setSelectedKey(null)
              onWritten(notice)
            }}
            onCancel={() => setSelectedKey(null)}
          />
        </div>
      )}
    </section>
  )
}
