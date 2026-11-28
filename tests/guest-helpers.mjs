// Shared helpers for the guest page tests (not a test file: tests/*.test.mjs only).
export const TOKEN = 'guest_test_token_'.padEnd(43, 'x')
export const FUNCTION_URL = 'https://nxexkoujinezufylvctc.supabase.co/functions/v1/guest'

export const tripDocument = {
  trip: {
    name: 'Lisbon <b>2026</b>',
    currency_code: 'EUR',
    currency_symbol: '€',
    start_date: '2026-07-01',
    end_date: '2026-07-10',
  },
  participants: [
    { id: 'p-ana', name: 'Ana' },
    { id: 'p-ben', name: 'Ben' },
    { id: 'p-cy', name: 'Cy' },
  ],
  expenses: [
    {
      id: 'e1',
      name: 'Dinner',
      amount: 90,
      currency_code: 'EUR',
      exchange_rate: null,
      payer_id: 'p-ana',
      participant_ids: ['p-ana', 'p-ben', 'p-cy'],
      split_type: 'equal',
      split_details: null,
      category: 'food',
      created_at: '2026-07-02T10:00:00Z',
      via_guest: false,
    },
    {
      id: 'e2',
      name: 'Taxi',
      amount: 24,
      currency_code: 'EUR',
      exchange_rate: null,
      payer_id: 'p-ben',
      participant_ids: ['p-ana', 'p-ben'],
      split_type: 'equal',
      split_details: null,
      category: 'transport',
      created_at: '2026-07-03T10:00:00Z',
      via_guest: true,
    },
  ],
  settlements: [
    {
      id: 's1',
      from_person_id: 'p-cy',
      to_person_id: 'p-ana',
      amount: 10,
      currency_code: 'EUR',
      payment_date: 1783000000000,
      via_guest: false,
    },
  ],
  link: { expires_at: '2026-12-31T12:00:00Z' },
}

/** A fetch double that records its calls and answers with a JSON body. */
export function mockFetch(body, status = 200) {
  const calls = []
  const fn = async (url, init) => {
    calls.push({ url, init })
    return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  }
  fn.calls = calls
  return fn
}

export function failingFetch() {
  const fn = async () => {
    throw new TypeError('Failed to fetch')
  }
  return fn
}
