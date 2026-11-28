'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { addExpense } from '@/lib/guest/api'
import { createRequestIds } from '@/lib/guest/request-id'
import { CATEGORIES, validateExpenseForm, type ExpenseFormValues } from '@/lib/guest/validation'
import { fillTemplate, type GuestTexts } from '@/lib/i18n/guest'
import { Field, describedBy } from './field'
import { inputClass, primaryButtonClass, secondaryButtonClass } from './styles'

interface AddExpenseFormProps {
  participants: { id: string; name: string }[]
  token: string
  currencyCode: string
  texts: GuestTexts
  onDone: (notice: string) => void
  onCancel: () => void
}

type FieldName = keyof ExpenseFormValues
type ErrorField = Exclude<FieldName, 'category'>

/** Equal split, trip currency only (owner decision 2026-11-28). */
export function AddExpenseForm({ participants, token, currencyCode, texts, onDone, onCancel }: AddExpenseFormProps) {
  const [values, setValues] = useState<ExpenseFormValues>(() => ({
    name: '',
    amount: '',
    payerId: '',
    participantIds: participants.map((person) => person.id),
    category: 'other',
    notes: '',
  }))
  const [touched, setTouched] = useState<ReadonlySet<FieldName>>(new Set())
  const [pending, setPending] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [requestIds] = useState(() => createRequestIds(() => crypto.randomUUID()))
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const ids = participants.map((person) => person.id)
  const result = validateExpenseForm(values, ids)
  const errorFor = (field: ErrorField) => {
    const key = result.errors[field]
    return key !== undefined && touched.has(field) ? texts.errors[key] : undefined
  }
  const set = (field: FieldName, value: string) => setValues((current) => ({ ...current, [field]: value }))
  const blur = (field: FieldName) => setTouched((current) => new Set(current).add(field))
  const toggle = (id: string) => {
    setTouched((current) => new Set(current).add('participantIds'))
    setValues((current) => ({
      ...current,
      participantIds: current.participantIds.includes(id)
        ? current.participantIds.filter((other) => other !== id)
        : [...current.participantIds, id],
    }))
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!result.canSubmit) return
    setPending(true)
    setServerError(null)
    const outcome = await addExpense(token, requestIds.idFor(JSON.stringify(result.payload)), result.payload, fetch)
    setPending(false)
    if (outcome.ok) {
      requestIds.reset()
      onDone(texts.addExpense.success)
    } else if (outcome.error !== 'aborted') {
      setServerError(texts.errors[outcome.error])
    }
  }

  const required = texts.page.requiredMark
  const optional = texts.page.optionalMark
  const participantsError = errorFor('participantIds')
  return (
    <form onSubmit={(event) => void submit(event)} noValidate aria-labelledby="add-expense-title" className="flex flex-col gap-4">
      <h3 id="add-expense-title" className="text-base font-semibold">
        {texts.addExpense.title}
      </h3>
      <Field id="add-expense-name" label={texts.addExpense.name} mark={required} error={errorFor('name')}>
        <input
          {...describedBy('add-expense-name', errorFor('name'), undefined)}
          ref={nameRef}
          type="text"
          autoComplete="off"
          maxLength={200}
          className={inputClass}
          value={values.name}
          onChange={(event) => set('name', event.target.value)}
          onBlur={() => blur('name')}
        />
      </Field>
      <Field
        id="add-expense-amount"
        label={fillTemplate(texts.addExpense.amount, { currency: currencyCode })}
        mark={required}
        error={errorFor('amount')}
      >
        <input
          {...describedBy('add-expense-amount', errorFor('amount'), undefined)}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className={inputClass}
          value={values.amount}
          onChange={(event) => set('amount', event.target.value)}
          onBlur={() => blur('amount')}
        />
      </Field>
      <Field id="add-expense-payerId" label={texts.addExpense.payer} mark={required} error={errorFor('payerId')}>
        <select
          {...describedBy('add-expense-payerId', errorFor('payerId'), undefined)}
          className={inputClass}
          value={values.payerId}
          onChange={(event) => set('payerId', event.target.value)}
          onBlur={() => blur('payerId')}
        >
          <option value="">{texts.addExpense.choosePayer}</option>
          {participants.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
      </Field>
      <fieldset
        className="flex flex-col gap-2"
        aria-describedby={participantsError ? 'add-expense-participants-error' : 'add-expense-participants-hint'}
      >
        <legend className="mb-1 text-sm font-medium">
          {texts.addExpense.participants} <span className="font-normal text-muted-foreground">({required})</span>
        </legend>
        <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {participants.map((person) => (
            <li key={person.id}>
              <label className="flex min-h-11 items-center gap-3 rounded-lg px-2 hover:bg-secondary">
                <input
                  type="checkbox"
                  className="size-5 accent-primary"
                  checked={values.participantIds.includes(person.id)}
                  onChange={() => toggle(person.id)}
                />
                <span className="break-words">{person.name}</span>
              </label>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="self-start text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setValues((current) => ({ ...current, participantIds: current.participantIds.length === ids.length ? [] : ids }))}
        >
          {values.participantIds.length === ids.length ? texts.addExpense.selectNone : texts.addExpense.selectAll}
        </button>
        <p id="add-expense-participants-hint" className="text-sm text-muted-foreground">
          {fillTemplate(texts.addExpense.splitNote, { currency: currencyCode })}
        </p>
        {participantsError && (
          <p id="add-expense-participants-error" className="text-sm font-medium text-destructive-foreground">
            {participantsError}
          </p>
        )}
      </fieldset>
      <Field id="add-expense-category" label={texts.addExpense.category} mark={optional}>
        <select
          id="add-expense-category"
          className={inputClass}
          value={values.category}
          onChange={(event) => set('category', event.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {texts.categories[category]}
            </option>
          ))}
        </select>
      </Field>
      <Field id="add-expense-notes" label={texts.addExpense.notes} mark={optional} error={errorFor('notes')}>
        <input
          {...describedBy('add-expense-notes', errorFor('notes'), undefined)}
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
          {pending ? texts.addExpense.submitting : texts.addExpense.submit}
        </button>
        <button type="button" className={secondaryButtonClass} onClick={onCancel} disabled={pending}>
          {texts.addExpense.cancel}
        </button>
      </div>
    </form>
  )
}
