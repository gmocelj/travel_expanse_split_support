'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { loadGuestPageForToken, type GuestPageState } from '@/lib/guest/load-page'
import { createGuestTokenSource, tabStorageOrNull } from '@/lib/guest/token-store'
import { pollDecision } from '@/lib/guest/polling'
import type { GuestErrorCode } from '@/lib/guest/errors'

const TICK_MS = 15_000
const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart'] as const

export interface GuestTripResource {
  /** null while the first load is running. */
  state: GuestPageState | null
  /** A background reload failed; the last good data stays on screen. */
  refreshError: GuestErrorCode | null
  /** Polling stopped after 30 minutes without interaction. */
  paused: boolean
  refreshing: boolean
  /** Reload now (after an own write, the Refresh button, a retry). */
  reload: () => Promise<void>
}

/**
 * Loads the trip from the URL fragment and keeps it fresh: every 60 s while the
 * tab is visible, stopping after 30 minutes without interaction.
 */
export function useGuestTrip(): GuestTripResource {
  const [state, setState] = useState<GuestPageState | null>(null)
  const [refreshError, setRefreshError] = useState<GuestErrorCode | null>(null)
  const [paused, setPaused] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const controller = useRef<AbortController | null>(null)
  const shown = useRef<GuestPageState | null>(null)
  const pausedRef = useRef(false)
  const lastLoadAt = useRef(0)
  const lastInteractionAt = useRef(0)
  const tokenSource = useRef<(() => string | null) | null>(null)

  // Starts a request and applies its result. No state is set before the first await.
  const load = useCallback(async () => {
    controller.current?.abort()
    const current = new AbortController()
    controller.current = current
    // Takes the token from the fragment once (and removes it from the address
    // bar), afterwards from this tab's storage (token-store.ts).
    tokenSource.current ??= createGuestTokenSource({
      location: window.location,
      history: window.history,
      storage: tabStorageOrNull(),
    })
    const next = await loadGuestPageForToken(tokenSource.current(), fetch, current.signal)
    if (current.signal.aborted || next.kind === 'aborted') return
    lastLoadAt.current = Date.now()
    setRefreshing(false)
    // A failed background reload must not wipe a trip that is already shown.
    if (next.kind === 'unavailable' && shown.current?.kind === 'ready') {
      setRefreshError(next.error)
      return
    }
    setRefreshError(null)
    shown.current = next
    setState(next)
  }, [])

  const reload = useCallback(() => {
    setRefreshing(true)
    return load()
  }, [load])

  const refreshNow = useCallback(async () => {
    lastInteractionAt.current = Date.now()
    pausedRef.current = false
    setPaused(false)
    await reload()
  }, [reload])

  useEffect(() => {
    lastInteractionAt.current = Date.now()
    // Deferred one tick: the first request starts from a timer callback, not from the effect body.
    const first = window.setTimeout(() => void load(), 0)
    return () => {
      window.clearTimeout(first)
      controller.current?.abort()
    }
  }, [load])

  useEffect(() => {
    const markInteraction = () => {
      lastInteractionAt.current = Date.now()
    }
    for (const name of INTERACTION_EVENTS) window.addEventListener(name, markInteraction, { passive: true })

    const tick = () => {
      if (pausedRef.current) return
      const decision = pollDecision({
        now: Date.now(),
        lastLoadAt: lastLoadAt.current,
        lastInteractionAt: lastInteractionAt.current,
        visible: document.visibilityState === 'visible',
      })
      if (decision === 'idle') {
        pausedRef.current = true
        setPaused(true)
      } else if (decision === 'poll') {
        void reload()
      }
    }
    const timer = window.setInterval(tick, TICK_MS)
    document.addEventListener('visibilitychange', tick)
    // A different link opened in the same tab only changes the fragment.
    const onHashChange = () => void refreshNow()
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      for (const name of INTERACTION_EVENTS) window.removeEventListener(name, markInteraction)
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [reload, refreshNow])

  return { state, refreshError, paused, refreshing, reload: refreshNow }
}
