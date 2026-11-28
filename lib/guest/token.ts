// The link is https://trevvy.app/g/#t=<token>. The token lives in the URL
// fragment only: the browser never sends it to a server, it is not logged, and
// it is not stored anywhere by this page.

export const TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/ // secret-scan: allow (token format regex)

/** Token from `location.hash`, or null when there is none or it is malformed. */
export function readTokenFromHash(hash: string): string | null {
  const params = new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash)
  const token = params.get('t')
  return token !== null && TOKEN_PATTERN.test(token) ? token : null
}
