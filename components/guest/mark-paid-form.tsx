'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { markPaid } from '@/lib/guest/api'
import { createRequestIds } from '@/lib/guest/request-id'
import { validatePaymentForm, type PaymentFormValues } from '@/lib/guest/validation'
import type { PaymentView } from '@/lib/guest/view-model'
import { fillTemplate, type GuestTexts } from '@/lib/i18n/guest'
import { Field, describedBy } from './field'
import { inputClass, primaryButtonClass, secondaryButtonClass } from './styles'

interface MarkPaidFormProps {
  payment: PaymentView
  participants: { id: string; name: string }[]
  token: string
  currencyCode: string
  texts: GuestTexts
  onDone: (notice: string) => void
  onCancel: () => void
}

type FieldName = keyof PaymentFormValues

/** "Mark as paid", prefilled from the suggested payment. Amount and people stay editable. */
export function MarkPaidForm({ payment, participants, token, currencyCode, texts, onDone, onCancel }: MarkPaidFormProps) {
  const [values, setValues] = useState<PaymentFormValues>({
    fromId: payment.fromId,
    toId: payment.toId,
    amount: payment.amount.toFixed(2),
    notes: '',
  })
  const [touched, setTouched] = useState<ReadonlySet<FieldName>>(new Set())
  const [pending, setPending] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [requestIds] = useState(() => createRequestIds(() => crypto.randomUUID()))
  const amountRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    amountRef.current?.focus()
  }, [])

  const ids = participants.map((person) => person.id)
  const result = validatePaymentForm(values, ids)
  const errorFor = (field: FieldName) => {
    const key = result.errors[field]
    return key !== undefined && touched.has(field) ? texts.errors[key] : undefined
  }
  const set = (field: FieldName, value: string) => setValues((current) => ({ ...current, [field]: value }))
  const blur = (field: FieldName) => setTouched((current) => new Set(current).add(field))

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!result.canSubmit) return
    setPending(true)
    setServerError(null)
    const outcome = await markPaid(token, requestIds.idFor(JSON.stringify(result.payload)), result.payload, fetch)
    setPending(false)
    if (outcome.ok) {
      requestIds.reset()
      onDone(texts.markPaid.success)
    } else if (outcome.error !== 'aborted') {
      setServerError(texts.errors[outcome.error])
    }
  }

  const mark = texts.page.requiredMark
  return (
    <form onSubmit={(event) => void submit(event)} noValidate aria-labelledby="mark-paid-title" className="flex flex-col gap-4">
      <h3 id="mark-paid-title" className="text-base font-semibold">
        {texts.markPaid.title}
      </h3>
      <Field id="mark-paid-fromId" label={texts.markPaid.from} mark={mark} error={errorFor('fromId')}>
        <PersonSelect field="fromId" values={values} people={participants} error={errorFor('fromId')} texts={texts} set={set} blur={blur} />
      </Field>
      <Field id="mark-paid-toId" label={texts.markPaid.to} mark={mark} error={errorFor('toId')}>
        <PersonSelect field="toId" values={values} people={participants} error={errorFor('toId')} texts={texts} set={set} blur={blur} />
      </Field>
      <Field id="mark-paid-amount" label={fillTemplate(texts.markPaid.amount, { currency: currencyCode })} mark={mark} error={errorFor('amount')}>
        <input
          {...describedBy('mark-paid-amount', errorFor('amount'), undefined)}
          ref={amountRef}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className={inputClass}
          value={values.amount}
          onChange={(event) => set('amount', event.target.value)}
          onBlur={() => blur('amount')}
        />
      </Field>
      <Field id="mark-paid-notes" label={texts.markPaid.notes} mark={texts.page.optionalMark} error={errorFor('notes')}>
        <input
          {...describedBy('mark-paid-notes', errorFor('notes'), undefined)}
          type="text"
          autoComplete="off"
          className={inputClass}
          value={values.notes}
          onChange={(event) => set('notes', event.target.value)}
          onBlur={() => blur('notes')}
        />
      </Field>
      {serverError && (
        <p role="alert" className="text-sm font-medium text-destructive-foreground">
          {serverError}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className={primaryButtonClass} disabled={!result.canSubmit || pending}>
          {pending ? texts.markPaid.submitting : texts.markPaid.submit}
        </button>
        <button type="button" className={secondaryButtonClass} onClick={onCancel} disabled={pending}>
          {texts.markPaid.cancel}
        </button>
      </div>
    </form>
  )
}

interface PersonSelectProps {
  field: 'fromId' | 'toId'
  values: PaymentFormValues
  people: { id: string; name: string }[]
  error: string | undefined
  texts: GuestTexts
  set: (field: FieldName, value: string) => void
  blur: (field: FieldName) => void
}

function PersonSelect({ field, values, people, error, texts, set, blur }: PersonSelectProps) {
  return (
    <select
      {...describedBy(`mark-paid-${field}`, error, undefined)}
      className={inputClass}
      value={values[field]}
      onChange={(event) => set(field, event.target.value)}
      onBlur={() => blur(field)}
    >
      <option value="">{texts.markPaid.choose}</option>
      {people.map((person) => (
        <option key={person.id} value={person.id}>
          {person.name}
        </option>
      ))}
    </select>
  )
}
