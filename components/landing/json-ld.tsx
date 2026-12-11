import { serializeJsonLd } from '@/lib/json-ld'

/** One JSON-LD block. The data is built on the server from our own texts. */
export function JsonLd({ data }: { data: object }) {
  // serializeJsonLd escapes <, > and &, so no text can close the script element.
  const json = serializeJsonLd(data)
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
