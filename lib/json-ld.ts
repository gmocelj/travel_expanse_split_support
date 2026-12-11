/**
 * JSON for a `<script type="application/ld+json">` block. `<`, `>` and `&`
 * become JSON unicode escapes (backslash, `u`, four hex digits), so no text
 * can close the script element or open a comment, and the JSON still parses
 * to the same data (T42 W-S1). The escape is built from the character code
 * on purpose: a literal escape sequence in this file is easy to turn into
 * the character itself by accident, which is how the previous version
 * ended up replacing `<` with itself.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll(
    /[<>&]/g,
    (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`,
  )
}
