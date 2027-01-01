'use client'

import { useRef, useState } from 'react'
import { formatAmount, formatDay, formatMoney } from '@/lib/guest/format'
import { fillTemplate, type GuestTexts } from '@/lib/i18n/guest'
import { isCategory } from '@/lib/guest/validation'
import type { ExpenseView } from '@/lib/guest/view-model'
import { AddExpenseForm } from './add-expense-form'
import { cardClass, primaryButtonClass, secondaryButtonClass } from './styles'

interface ExpensesSectionProps {
  expenses: ExpenseView[]
  participants: { id: string; name: string }[]
  token: string
  symbol: string
  currencyCode: string
  htmlLang: string
  texts: GuestTexts
  /** False for a view-only link (T45): no add button and no form. */
  canWrite: boolean
  onWritten: (notice: string) => void
}

const PAGE_SIZE = 50

export function ExpensesSection({
  expenses,
  participants,
  token,
  symbol,
  currencyCode,
  htmlLang,
  texts,
  canWrite,
  onWritten,
}: ExpensesSectionProps) {
  const [formOpen, setFormOpen] = useState(false)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const trigger = useRef<HTMLButtonElement>(null)

  const closeForm = () => {
    setFormOpen(false)
    requestAnimationFrame(() => trigger.current?.focus())
  }

  return (
    <section aria-labelledby="guest-expenses" className={cardClass}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="guest-expenses" className="text-lg font-semibold">
          {texts.expenses.title}
        </h2>
        {canWrite && (
          <button
            ref={trigger}
            type="button"
            className={primaryButtonClass}
            aria-expanded={formOpen}
            aria-controls="guest-add-expense"
            onClick={() => setFormOpen(true)}
          >
            {texts.addExpense.open}
          </button>
        )}
      </div>
      <div id="guest-add-expense">
        {canWrite && formOpen && (
          <div className="mb-5 rounded-xl border border-border bg-background p-4">
            <AddExpenseForm
              participants={participants}
              token={token}
              currencyCode={currencyCode}
              texts={texts}
              onDone={(notice) => {
                closeForm()
                onWritten(notice)
              }}
              onCancel={closeForm}
            />
          </div>
        )}
      </div>
      {expenses.length === 0 ? (
        <p className="text-muted-foreground">{texts.expenses.empty}</p>
      ) : (
        <ul className="divide-y divide-border">
          {expenses.slice(0, visible).map((expense) => (
            <ExpenseRow
              key={expense.id}
              expense={expense}
              symbol={symbol}
              currencyCode={currencyCode}
              htmlLang={htmlLang}
              texts={texts}
            />
          ))}
        </ul>
      )}
      {expenses.length > visible && (
        <button type="button" className={`mt-4 ${secondaryButtonClass}`} onClick={() => setVisible((n) => n + PAGE_SIZE)}>
          {texts.expenses.showMore}
        </button>
      )}
    </section>
  )
}

interface ExpenseRowProps {
  expense: ExpenseView
  symbol: string
  currencyCode: string
  htmlLang: string
  texts: GuestTexts
}

function ExpenseRow({ expense, symbol, currencyCode, htmlLang, texts }: ExpenseRowProps) {
  const foreign = expense.convertedAmount !== null
  const category = expense.category !== null && isCategory(expense.category) ? texts.categories[expense.category] : null
  return (
    <li className="flex flex-col gap-1 py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="min-w-0 break-words font-medium">{expense.name}</span>
        <span className="whitespace-nowrap font-medium">
          {foreign ? `${formatAmount(expense.amount, htmlLang)} ${expense.currencyCode}` : formatMoney(expense.amount, symbol, currencyCode, htmlLang)}
        </span>
      </div>
      <p className="break-words text-sm text-muted-foreground">
        {[
          fillTemplate(texts.expenses.paidBy, { name: expense.payerName }),
          fillTemplate(texts.expenses.participants, { count: String(expense.participantCount) }),
          category,
          expense.createdAt ? formatDay(expense.createdAt, htmlLang) : null,
          foreign && expense.convertedAmount !== null ? `≈ ${formatMoney(expense.convertedAmount, symbol, currencyCode, htmlLang)}` : null,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      {expense.viaGuest && (
        <p className="w-fit rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
          {texts.expenses.viaGuest}
        </p>
      )}
      {!expense.counted && (
        <p className="text-xs font-medium text-muted-foreground">
          {expense.ratePending ? texts.expenses.ratePending : texts.expenses.notCounted}
        </p>
      )}
    </li>
  )
}
