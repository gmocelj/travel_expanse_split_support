// T42 W-S1: the JSON-LD block must never let a text close the <script>
// element or start markup, whatever the data says. `<`, `>` and `&` are
// written as JSON unicode escapes, which parse back to the same data.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { serializeJsonLd } from '../lib/json-ld.ts'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

test('a </script> in the data stays inside the JSON-LD block', () => {
  const data = { name: 'Trevvy</script><script>alert(1)</script>' }
  const json = serializeJsonLd(data)

  assert.ok(!json.includes('</script'), json)
  assert.ok(!json.includes('<'), json)
  const html = `<script type="application/ld+json">${json}</script>`
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
  assert.equal(blocks.length, 1)
  assert.deepEqual(JSON.parse(blocks[0][1]), data)
})

test('<, > and & are written as \\u003c, \\u003e and \\u0026', () => {
  const json = serializeJsonLd({ text: 'a<b>c&d <!-- e' })

  assert.equal(json, '{"text":"a\\u003cb\\u003ec\\u0026d \\u003c!-- e"}')
  assert.deepEqual(JSON.parse(json), { text: 'a<b>c&d <!-- e' })
})

test('data without special characters is plain JSON', () => {
  const data = { '@type': 'FAQPage', mainEntity: [{ name: 'Šta je Trevvy?' }] }

  assert.equal(serializeJsonLd(data), JSON.stringify(data))
})

test('the JsonLd component renders through serializeJsonLd', () => {
  const source = readFileSync(path.join(root, 'components/landing/json-ld.tsx'), 'utf8')

  assert.match(source, /serializeJsonLd\(data\)/)
  assert.doesNotMatch(source, /JSON\.stringify/)
})
