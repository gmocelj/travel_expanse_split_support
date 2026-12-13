// Error codes of the guest endpoint plus the client-side ones, and the keys of
// the inline form validation messages. Only types and constants: tests run
// this file directly with Node type stripping.

/** Codes returned by the Edge Function (`{error: code}`) and two client-side ones. */
export const GUEST_ERROR_CODES = [
  'link_invalid',
  'link_read_only',
  'rate_limited',
  'link_quota',
  'trip_quota',
  'request_conflict',
  'invalid_request',
  'invalid_name',
  'invalid_amount',
  'invalid_payer',
  'invalid_participants',
  'invalid_people',
  'invalid_category',
  'invalid_notes',
  'unavailable',
  'server_error',
  'network',
] as const

export type GuestErrorCode = (typeof GUEST_ERROR_CODES)[number]

export function isGuestErrorCode(value: unknown): value is GuestErrorCode {
  return typeof value === 'string' && (GUEST_ERROR_CODES as readonly string[]).includes(value)
}

/** Messages for the form fields; one per rule the web form repeats from the server. */
export const VALIDATION_ERROR_KEYS = [
  'nameRequired',
  'nameTooLong',
  'nameInvalid',
  'amountRequired',
  'amountInvalid',
  'amountTooLarge',
  'payerRequired',
  'payerInvalid',
  'participantsRequired',
  'participantsTooMany',
  'notesTooLong',
  'fromRequired',
  'toRequired',
  'samePerson',
] as const

export type ValidationErrorKey = (typeof VALIDATION_ERROR_KEYS)[number]
