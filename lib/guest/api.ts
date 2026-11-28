// Client of the guest Edge Function (design 05a § 7, § 9). The token travels
// in the POST body only, is never logged, and is not stored by this module.
import { isGuestErrorCode, type GuestErrorCode } from './errors.ts'
import type {
  GuestExpense,
  GuestParticipant,
  GuestSettlement,
  GuestTrip,
  GuestTripData,
} from './types.ts'

export const GUEST_FUNCTION_URL = 'https://nxexkoujinezufylvctc.supabase.co/functions/v1/guest'

export type GuestAction = 'get' | 'add_expense' | 'mark_paid'
export type FetchFn = typeof fetch

export type GuestResult<T> = { ok: true; data: T } | { ok: false; error: GuestErrorCode | 'aborted' }

function errorFromStatus(status: number): GuestErrorCode {
  if (status === 404) return 'link_invalid'
  if (status === 429) return 'rate_limited'
  if (status === 503) return 'unavailable'
  return 'server_error'
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** POST one action. Never throws; every failure becomes a fixed error code. */
export async function callGuest(
  action: GuestAction,
  token: string,
  payload: object | undefined,
  fetchFn: FetchFn,
  signal?: AbortSignal,
): Promise<GuestResult<unknown>> {
  let response: Response
  try {
    response = await fetchFn(GUEST_FUNCTION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload === undefined ? { action, token } : { action, token, payload }),
      signal,
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    })
  } catch {
    return { ok: false, error: signal?.aborted ? 'aborted' : 'network' }
  }

  let body: unknown
  try {
    body = await response.json()
  } catch {
    return { ok: false, error: errorFromStatus(response.ok ? 500 : response.status) }
  }
  if (isRecord(body) && 'data' in body && response.ok) return { ok: true, data: body.data }
  if (isRecord(body) && isGuestErrorCode(body.error)) return { ok: false, error: body.error }
  return { ok: false, error: errorFromStatus(response.ok ? 500 : response.status) }
}

// --- parsing: nothing from the network is trusted as typed -------------------

function str(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function num(value: unknown): number | null {
  const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : value
  return typeof number === 'number' && Number.isFinite(number) ? number : null
}

function strOrNull(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function list<T>(value: unknown, parseItem: (item: unknown) => T | null): T[] | null {
  if (!Array.isArray(value)) return null
  const items = value.map(parseItem)
  return items.every((item): item is T => item !== null) ? items : null
}

function parseTrip(value: unknown): GuestTrip | null {
  if (!isRecord(value)) return null
  const name = str(value.name)
  const code = str(value.currency_code)
  const symbol = str(value.currency_symbol)
  if (name === null || code === null || symbol === null) return null
  return {
    name,
    currency_code: code,
    currency_symbol: symbol,
    start_date: strOrNull(value.start_date),
    end_date: strOrNull(value.end_date),
  }
}

function parseParticipant(value: unknown): GuestParticipant | null {
  if (!isRecord(value)) return null
  const id = str(value.id)
  const name = str(value.name)
  return id === null || name === null ? null : { id, name }
}

function parseIdList(value: unknown): string[] | null {
  let raw = value
  if (typeof value === 'string') {
    try {
      raw = JSON.parse(value)
    } catch {
      return null
    }
  }
  return list(raw, str)
}

function parseSplitDetails(value: unknown): string | null {
  if (typeof value === 'string') return value
  return isRecord(value) ? JSON.stringify(value) : null
}

function parseExpense(value: unknown): GuestExpense | null {
  if (!isRecord(value)) return null
  const id = str(value.id)
  const name = str(value.name)
  const amount = num(value.amount)
  const currency = str(value.currency_code)
  const payer = str(value.payer_id)
  const participantIds = parseIdList(value.participant_ids)
  if (id === null || name === null || amount === null || currency === null || payer === null || participantIds === null) {
    return null
  }
  return {
    id,
    name,
    amount,
    currency_code: currency,
    exchange_rate: num(value.exchange_rate),
    payer_id: payer,
    participant_ids: participantIds,
    split_type: str(value.split_type) ?? 'equal',
    split_details: parseSplitDetails(value.split_details),
    category: strOrNull(value.category),
    created_at: str(value.created_at) ?? '',
    via_guest: value.via_guest === true,
  }
}

function parseSettlement(value: unknown): GuestSettlement | null {
  if (!isRecord(value)) return null
  const id = str(value.id)
  const from = str(value.from_person_id)
  const to = str(value.to_person_id)
  const amount = num(value.amount)
  if (id === null || from === null || to === null || amount === null) return null
  const paymentDate = num(value.payment_date) ?? str(value.payment_date) ?? 0
  const settlement: GuestSettlement = {
    id,
    from_person_id: from,
    to_person_id: to,
    amount,
    currency_code: str(value.currency_code) ?? '',
    payment_date: paymentDate,
    via_guest: value.via_guest === true,
  }
  const status = str(value.status)
  if (status !== null) settlement.status = status
  const original = num(value.original_debt_amount)
  if (original !== null) settlement.original_debt_amount = original
  return settlement
}

/** Validates a `guest_get_trip` document; null when anything essential is missing. */
export function parseGuestTrip(value: unknown): GuestTripData | null {
  if (!isRecord(value) || !isRecord(value.link)) return null
  const expiresAt = str(value.link.expires_at)
  const trip = parseTrip(value.trip)
  const participants = list(value.participants, parseParticipant)
  const expenses = list(value.expenses, parseExpense)
  const settlements = list(value.settlements, parseSettlement)
  if (expiresAt === null || trip === null || participants === null || expenses === null || settlements === null) {
    return null
  }
  return { trip, participants, expenses, settlements, link: { expires_at: expiresAt } }
}

export type TripResult = { ok: true; data: GuestTripData } | { ok: false; error: GuestErrorCode | 'aborted' }

export async function getTrip(token: string, fetchFn: FetchFn, signal?: AbortSignal): Promise<TripResult> {
  const result = await callGuest('get', token, undefined, fetchFn, signal)
  if (!result.ok) return result
  const data = parseGuestTrip(result.data)
  return data === null ? { ok: false, error: 'server_error' } : { ok: true, data }
}

export type WriteResult = { ok: true } | { ok: false; error: GuestErrorCode | 'aborted' }

async function write(
  action: 'add_expense' | 'mark_paid',
  token: string,
  payload: object,
  fetchFn: FetchFn,
): Promise<WriteResult> {
  const result = await callGuest(action, token, payload, fetchFn)
  return result.ok ? { ok: true } : result
}

export function addExpense(
  token: string,
  clientRequestId: string,
  payload: object,
  fetchFn: FetchFn,
): Promise<WriteResult> {
  return write('add_expense', token, { client_request_id: clientRequestId, ...payload }, fetchFn)
}

export function markPaid(
  token: string,
  clientRequestId: string,
  payload: object,
  fetchFn: FetchFn,
): Promise<WriteResult> {
  return write('mark_paid', token, { client_request_id: clientRequestId, ...payload }, fetchFn)
}
