// The page module: token from the URL fragment -> one request -> a state the
// page renders. Invalid, expired, revoked and unreachable links all end in a
// state without trip data.
import { getTrip, type FetchFn } from './api.ts'
import type { GuestErrorCode } from './errors.ts'
import { readTokenFromHash } from './token.ts'
import type { GuestTripData } from './types.ts'
import { buildGuestView, type GuestView } from './view-model.ts'

export type GuestPageState =
  | { kind: 'ready'; token: string; data: GuestTripData; view: GuestView }
  /** The link does not work (malformed, unknown, expired, revoked). */
  | { kind: 'invalid'; storeLinks: true }
  /** The trip could not be loaded right now; retrying may help. */
  | { kind: 'unavailable'; storeLinks: true; error: GuestErrorCode }
  | { kind: 'aborted' }

export function readyState(token: string, data: GuestTripData): GuestPageState {
  return { kind: 'ready', token, data, view: buildGuestView(data) }
}

export async function loadGuestPage(hash: string, fetchFn: FetchFn, signal?: AbortSignal): Promise<GuestPageState> {
  return loadGuestPageForToken(readTokenFromHash(hash), fetchFn, signal) // secret-scan: allow (reads the token at runtime)
}

/** Same as loadGuestPage for a token already taken from the page (token-store.ts). */
export async function loadGuestPageForToken(
  token: string | null,
  fetchFn: FetchFn,
  signal?: AbortSignal,
): Promise<GuestPageState> {
  if (token === null) return { kind: 'invalid', storeLinks: true }
  return loadTrip(token, fetchFn, signal)
}

export async function loadTrip(token: string, fetchFn: FetchFn, signal?: AbortSignal): Promise<GuestPageState> {
  const result = await getTrip(token, fetchFn, signal)
  if (result.ok) return readyState(token, result.data)
  if (result.error === 'aborted') return { kind: 'aborted' }
  if (result.error === 'link_invalid') return { kind: 'invalid', storeLinks: true }
  return { kind: 'unavailable', storeLinks: true, error: result.error }
}
