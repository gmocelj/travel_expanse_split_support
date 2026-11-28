/** The part of `window` the guard looks at. */
export interface FrameProbe {
  self: unknown
  top: unknown
}

/**
 * True when the page runs inside a frame. The static host cannot send
 * `frame-ancestors`, so the page refuses to render in a frame instead. Fails
 * closed: an unreadable `top` counts as framed.
 */
export function isFramed(win: FrameProbe): boolean {
  try {
    return win.top !== win.self
  } catch {
    return true
  }
}
