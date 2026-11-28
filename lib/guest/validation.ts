// The add-expense and mark-paid forms repeat the server rules (design 05a § 5)
// for inline feedback. The server stays the authority.
import type { ValidationErrorKey } from './errors.ts'

export const NAME_MAX = 100
export const EXPENSE_NOTES_MAX = 500
export const PAYMENT_NOTES_MAX = 200
export const AMOUNT_MAX = 1_000_000_000
export const PARTICIPANTS_MAX = 50

export const CATEGORIES = [
  'food',
  'transport',
  'accommodation',
  'entertainment',
  'drinks',
  'shopping',
  'health',
  'activities',
  'services',
  'flights',
  'other',
] as const

export type Category = (typeof CATEGORIES)[number]

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value)
}

export interface ExpenseFormValues {
  name: string
  amount: string
  payerId: string
  participantIds: readonly string[]
  category: string
  notes: string
}

export interface ExpensePayload {
  name: string
  amount: number
  payer_id: string
  participant_ids: string[]
  category: Category
  notes?: string
}

export interface PaymentFormValues {
  fromId: string
  toId: string
  amount: string
  notes: string
}

export interface PaymentPayload {
  from_person_id: string
  to_person_id: string
  amount: number
  notes?: string
}

export type ValidationResult<Field extends string, Payload> =
  | { canSubmit: true; errors: Partial<Record<Field, ValidationErrorKey>>; payload: Payload }
  | { canSubmit: false; errors: Partial<Record<Field, ValidationErrorKey>>; payload: null }

/** "12,5" and "12.5" both give 12.5; more than two decimals are rounded; anything else is null. */
export function parseAmount(text: string): number | null {
  const trimmed = text.trim()
  if (!/^\d+(?:[.,]\d+)?$/.test(trimmed)) return null
  const value = Number(trimmed.replace(',', '.'))
  return Number.isFinite(value) ? Math.round(value * 100) / 100 : null
}

function hasControlCharacter(text: string): boolean {
  return Array.from(text).some((char) => {
    const code = char.codePointAt(0) ?? 0
    return code <= 0x1f || (code >= 0x7f && code <= 0x9f)
  })
}

function amountError(text: string): ValidationErrorKey | null {
  if (text.trim() === '') return 'amountRequired'
  const parsed = parseAmount(text)
  if (parsed === null || parsed <= 0) return 'amountInvalid'
  return parsed > AMOUNT_MAX ? 'amountTooLarge' : null
}

function nameError(name: string): ValidationErrorKey | null {
  if (name === '') return 'nameRequired'
  if (name.length > NAME_MAX) return 'nameTooLong'
  return hasControlCharacter(name) ? 'nameInvalid' : null
}

function participantsError(ids: readonly string[], known: readonly string[]): ValidationErrorKey | null {
  if (ids.length === 0 || !ids.every((id) => known.includes(id))) return 'participantsRequired'
  return ids.length > PARTICIPANTS_MAX ? 'participantsTooMany' : null
}

function compact<Field extends string>(
  entries: [Field, ValidationErrorKey | null][],
): Partial<Record<Field, ValidationErrorKey>> {
  const errors: Partial<Record<Field, ValidationErrorKey>> = {}
  for (const [field, error] of entries) {
    if (error !== null) errors[field] = error
  }
  return errors
}

export function validateExpenseForm(
  values: ExpenseFormValues,
  participantIds: readonly string[],
): ValidationResult<'name' | 'amount' | 'payerId' | 'participantIds' | 'notes', ExpensePayload> {
  const name = values.name.trim()
  const notes = values.notes.trim()
  let payerError: ValidationErrorKey | null = null
  if (values.payerId === '') payerError = 'payerRequired'
  else if (!participantIds.includes(values.payerId)) payerError = 'payerInvalid'

  const errors = compact<'name' | 'amount' | 'payerId' | 'participantIds' | 'notes'>([
    ['name', nameError(name)],
    ['amount', amountError(values.amount)],
    ['payerId', payerError],
    ['participantIds', participantsError(values.participantIds, participantIds)],
    ['notes', notes.length > EXPENSE_NOTES_MAX ? 'notesTooLong' : null],
  ])
  const amount = parseAmount(values.amount)
  if (Object.keys(errors).length > 0 || amount === null) {
    return { canSubmit: false, errors, payload: null }
  }
  const payload: ExpensePayload = {
    name,
    amount,
    payer_id: values.payerId,
    participant_ids: [...values.participantIds],
    category: isCategory(values.category) ? values.category : 'other',
  }
  if (notes !== '') payload.notes = notes
  return { canSubmit: true, errors, payload }
}

export function validatePaymentForm(
  values: PaymentFormValues,
  participantIds: readonly string[],
): ValidationResult<'fromId' | 'toId' | 'amount' | 'notes', PaymentPayload> {
  const notes = values.notes.trim()
  let toError: ValidationErrorKey | null = null
  if (values.toId === '' || !participantIds.includes(values.toId)) toError = 'toRequired'
  else if (values.toId === values.fromId) toError = 'samePerson'

  const errors = compact<'fromId' | 'toId' | 'amount' | 'notes'>([
    ['fromId', values.fromId !== '' && participantIds.includes(values.fromId) ? null : 'fromRequired'],
    ['toId', toError],
    ['amount', amountError(values.amount)],
    ['notes', notes.length > PAYMENT_NOTES_MAX ? 'notesTooLong' : null],
  ])
  const amount = parseAmount(values.amount)
  if (Object.keys(errors).length > 0 || amount === null) {
    return { canSubmit: false, errors, payload: null }
  }
  const payload: PaymentPayload = { from_person_id: values.fromId, to_person_id: values.toId, amount }
  if (notes !== '') payload.notes = notes
  return { canSubmit: true, errors, payload }
}
