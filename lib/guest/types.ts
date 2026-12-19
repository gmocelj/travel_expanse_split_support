// Shape of the `guest_get_trip` document (design 05a § 4). Field names stay in
// the server's snake_case so the exported test fixtures are valid input as is.

export interface GuestTrip {
  name: string
  currency_code: string
  currency_symbol: string
  /** "YYYY-MM-DD" (from epoch milliseconds) or the ISO string the server sent. */
  start_date: string | null
  end_date: string | null
}

export interface GuestParticipant {
  id: string
  name: string
}

export interface GuestExpense {
  id: string
  name: string
  amount: number
  currency_code: string
  exchange_rate: number | null
  /** Null when the server could not resolve the stored payer name to a participant. */
  payer_id: string | null
  /** In order; null for a stored name that matches no participant. */
  participant_ids: (string | null)[]
  /** Names stored with the expense (the app keeps names); shown when an id is missing. */
  payer_name?: string | null
  participant_names?: string[]
  split_type: string
  /** JSON text keyed by participant id (or name, for old rows); null for an equal split. */
  split_details: string | null
  category: string | null
  created_at: string
  /**
   * Last save time (ISO). Sent since app migration 20261219120000; absent
   * from an older server, which makes the drift tolerance fall back to the
   * conservative path (lib/guest/settlement.ts).
   */
  updated_at?: string | null
  via_guest: boolean
}

/** An expense deleted from the trip (`guest_get_trip.deleted_expenses`, T50). */
export interface GuestDeletedExpense {
  id: string
  payer_id: string | null
  participant_ids: (string | null)[]
  /** Deletion time (ISO); null when unknown (counts as newest). */
  updated_at: string | null
}

export interface GuestSettlement {
  id: string
  from_person_id: string
  to_person_id: string
  amount: number
  currency_code: string
  payment_date: number | string
  via_guest: boolean
  /** Not sent by the server today; the app counts only "completed" ones. */
  status?: string
  original_debt_amount?: number | null
  /** When the payment was recorded (ISO); absent from an older server. */
  created_at?: string
}

export interface GuestTripData {
  trip: GuestTrip
  participants: GuestParticipant[]
  expenses: GuestExpense[]
  settlements: GuestSettlement[]
  /**
   * Deleted expenses (T50); undefined when the server does not send the list
   * (before app migration 20261219120000).
   */
  deleted_expenses?: GuestDeletedExpense[]
  /** can_write false: a view-only link (T45); every write is refused. */
  link: { expires_at: string; can_write: boolean }
}

/** What the balance computation reads. */
export type SettlementInput = Pick<
  GuestTripData,
  'trip' | 'participants' | 'expenses' | 'settlements' | 'deleted_expenses'
>
