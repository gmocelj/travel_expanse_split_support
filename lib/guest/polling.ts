export const POLL_INTERVAL_MS = 60_000
export const IDLE_LIMIT_MS = 30 * 60_000

export type PollDecision = 'poll' | 'wait' | 'idle'

interface PollState {
  now: number
  lastLoadAt: number
  lastInteractionAt: number
  visible: boolean
}

/**
 * Reload every 60 s while the tab is visible; after 30 minutes without
 * interaction stop and let the guest press "Refresh". A hidden tab never polls.
 */
export function pollDecision({ now, lastLoadAt, lastInteractionAt, visible }: PollState): PollDecision {
  if (now - lastInteractionAt > IDLE_LIMIT_MS) return 'idle'
  if (!visible) return 'wait'
  return now - lastLoadAt >= POLL_INTERVAL_MS ? 'poll' : 'wait'
}
