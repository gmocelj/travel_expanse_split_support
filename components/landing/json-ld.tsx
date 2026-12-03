/** One JSON-LD block. The data is built on the server from our own texts. */
export function JsonLd({ data }: { data: object }) {
  // The texts come from lib/i18n; "<" is escaped so no text can close the script element.
  const json = JSON.stringify(data).replaceAll('<', String.raw`<`)
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
