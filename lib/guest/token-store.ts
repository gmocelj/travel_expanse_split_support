// Where the guest page keeps the link token (T27, client security report F1).
//
// The link is https://trevvy.app/g/#t=<token>. After the first read the
// fragment is removed from the address bar (history.replaceState), so the
// token does not stay in the URL, browser history, tab restore or a shared
// page URL. It is kept in sessionStorage, which is per tab and cleared when the
// tab closes, so a reload of the same tab still works. It is written nowhere
// else (no local storage, no cookies). Without usable sessionStorage it lives
// only in memory for the page.
import { readTokenFromHash, TOKEN_PATTERN } from './token.ts'

export const TOKEN_STORAGE_KEY = 'trevvy.guest.token'

/** The parts of `window` the token source uses. */
export interface TokenEnvironment {
  location: { hash: string; pathname: string; search: string }
  history: { replaceState(data: unknown, unused: string, url?: string | null): void }
  /** window.sessionStorage, or null when it cannot be accessed. */
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | null
}

function hasTokenParam(hash: string): boolean {
  return new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash).has('t')
}

/**
 * Returns a function that gives the current token, or null when the page has
 * no valid link. A `#t=` fragment always wins (a new link opened in the same
 * tab); a malformed one makes the page invalid and forgets the stored token.
 */
export function createGuestTokenSource(env: TokenEnvironment): () => string | null {
  let memory: string | null = null

  const store = (token: string | null) => {
    memory = token
    try {
      if (token === null) env.storage?.removeItem(TOKEN_STORAGE_KEY)
      else env.storage?.setItem(TOKEN_STORAGE_KEY, token)
    } catch {
      // Storage blocked or full: the in-memory copy still serves this page.
    }
  }

  const stored = (): string | null => {
    try {
      const value = env.storage?.getItem(TOKEN_STORAGE_KEY) ?? null
      if (value !== null && TOKEN_PATTERN.test(value)) return value
    } catch {
      // Fall back to memory.
    }
    return memory
  }

  return () => {
    const { hash } = env.location
    if (hasTokenParam(hash)) {
      const token = readTokenFromHash(hash) // secret-scan: allow (reads the token at runtime)
      store(token)
      env.history.replaceState(null, '', env.location.pathname + env.location.search)
      return token
    }
    return stored()
  }
}

/** window.sessionStorage, or null when the browser refuses access to it. */
export function tabStorageOrNull(): TokenEnvironment['storage'] {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}
