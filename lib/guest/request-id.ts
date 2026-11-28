/**
 * Idempotency keys for guest writes. The same submit (same content) keeps its
 * key so a retry cannot store twice; changed content gets a new key, because
 * the server answers `request_conflict` when a key is reused with a different
 * payload.
 */
export interface RequestIds {
  idFor(signature: string): string
  reset(): void
}

export function createRequestIds(generate: () => string): RequestIds {
  let current: { signature: string; id: string } | null = null
  return {
    idFor(signature) {
      if (current === null || current.signature !== signature) {
        current = { signature, id: generate() }
      }
      return current.id
    },
    reset() {
      current = null
    },
  }
}
