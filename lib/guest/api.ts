// Client of the guest Edge Function (design 05a § 7, § 9). The token travels
// in the POST body only, is never logged, and is not stored by this module.
import { isGuestErrorCode, type GuestErrorCode } from './errors.ts'
import { dartTrim } from './person-keys.ts'
import type {
  GuestDeletedExpense,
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

/** A list of items; a malformed item is skipped, only a missing list is fatal. */
function list<T>(value: unknown, parseItem: (item: unknown) => T | null): T[] | null {
  if (!Array.isArray(value)) return null
  return value.map(parseItem).filter((item): item is T => item !== null)
}

const DAY_MS = 86_400_000

/**
 * A trip date: the app stores local midnight as epoch milliseconds (number, or
 * a numeric string), older rows may hold an ISO string. Epoch values are
 * rounded to the nearest UTC midnight, which gives the owner's calendar day for
 * every UTC offset from -11 to +12 without depending on the viewer's zone.
 */
function tripDate(value: unknown): string | null {
  const epoch = typeof value === 'string' && /^-?\d+$/.test(value.trim()) ? Number(value) : value
  if (typeof epoch === 'number') {
    if (!Number.isFinite(epoch)) return null
    const day = new Date(Math.round(epoch / DAY_MS) * DAY_MS)
    return Number.isNaN(day.getTime()) ? null : day.toISOString().slice(0, 10)
  }
  return strOrNull(epoch)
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
    start_date: tripDate(value.start_date),
    end_date: tripDate(value.end_date),
  }
}

function parseParticipant(value: unknown): GuestParticipant | null {
  if (!isRecord(value)) return null
  const id = str(value.id)
  const name = str(value.name)
  if (id === null || name === null) return null
  // T66 G2: absent (older server) stays absent.
  return 'display_name' in value ? { id, name, display_name: strOrNull(value.display_name) } : { id, name }
}

function jsonArray(value: unknown): unknown[] | null {
  let raw = value
  if (typeof value === 'string') {
    try {
      raw = JSON.parse(value)
    } catch {
      return null
    }
  }
  return Array.isArray(raw) ? raw : null
}

/** Participant ids in order; an unresolved person is null. */
function parseIdList(value: unknown): (string | null)[] | null {
  const raw = jsonArray(value)
  if (raw === null) return null
  return raw.every((id) => id === null || typeof id === 'string') ? (raw as (string | null)[]) : null
}

function parseNameList(value: unknown): string[] | null {
  const raw = jsonArray(value)
  return raw === null ? null : raw.map((name) => (typeof name === 'string' ? name : ''))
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
  const participantNames = parseNameList(value.participant_names)
  // Without ids, the stored names still say how many people shared it.
  const participantIds =
    parseIdList(value.participant_ids) ?? participantNames?.map((): string | null => null) ?? null
  if (id === null || name === null || amount === null || currency === null || participantIds === null) {
    return null
  }
  return {
    id,
    name,
    amount,
    currency_code: currency,
    exchange_rate: num(value.exchange_rate),
    // T62 L-A: absent (older server) stays absent, read as untagged.
    ...('exchange_rate_currency' in value ? { exchange_rate_currency: strOrNull(value.exchange_rate_currency) } : {}),
    payer_id: str(value.payer_id),
    participant_ids: participantIds,
    payer_name: str(value.payer_name),
    participant_names: participantNames ?? [],
    split_type: str(value.split_type) ?? 'equal',
    split_details: parseSplitDetails(value.split_details),
    category: strOrNull(value.category),
    created_at: str(value.created_at) ?? '',
    // T50: absent (older server) stays absent; null is kept as unknown.
    ...('updated_at' in value ? { updated_at: str(value.updated_at) } : {}),
    via_guest: value.via_guest === true,
  }
}

function parseDeletedExpense(value: unknown): GuestDeletedExpense | null {
  if (!isRecord(value)) return null
  const id = str(value.id)
  if (id === null) return null
  return {
    id,
    payer_id: str(value.payer_id),
    participant_ids: parseIdList(value.participant_ids) ?? [],
    updated_at: str(value.updated_at),
  }
}

/** A side needs an id or (app T130) a non-blank stored name. */
function isNamedSide(id: string | null, name: string | null): boolean {
  return id !== null || (name !== null && dartTrim(name) !== '')
}

function parseSettlement(value: unknown): GuestSettlement | null {
  if (!isRecord(value)) return null
  const id = str(value.id)
  const from = str(value.from_person_id)
  const to = str(value.to_person_id)
  // T130: absent (older server) stays absent.
  const fromName = str(value.from_person)
  const toName = str(value.to_person)
  const amount = num(value.amount)
  if (id === null || amount === null || !isNamedSide(from, fromName) || !isNamedSide(to, toName)) return null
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
  if (fromName !== null) settlement.from_person = fromName
  if (toName !== null) settlement.to_person = toName
  const status = str(value.status)
  if (status !== null) settlement.status = status
  const original = num(value.original_debt_amount)
  if (original !== null) settlement.original_debt_amount = original
  // T64: a payment's stored rate and its currency tag (absent: older server).
  const rate = num(value.exchange_rate)
  if (rate !== null) settlement.exchange_rate = rate
  const rateCurrency = str(value.exchange_rate_currency)
  if (rateCurrency !== null) settlement.exchange_rate_currency = rateCurrency
  const createdAt = str(value.created_at)
  if (createdAt !== null) settlement.created_at = createdAt
  return settlement
}

/**
 * Validates a `guest_get_trip` document; null only when the trip, the link or
 * a top-level list is missing. Malformed items inside a list are skipped.
 */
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
  // T45: only an explicit false makes the link view only; a server without
  // the field (before T45) has writable links.
  const canWrite = value.link.can_write !== false
  const data: GuestTripData = {
    trip,
    participants,
    expenses,
    settlements,
    link: { expires_at: expiresAt, can_write: canWrite },
  }
  // T50: an older server sends no deleted_expenses; a missing or malformed
  // list stays undefined, which the settlement treats conservatively.
  const deleted = list(value.deleted_expenses, parseDeletedExpense)
  if (deleted !== null) data.deleted_expenses = deleted
  return data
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
