import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync, rmSync } from 'node:fs'

// The static export writes the not-found page three times: 404.html, which
// GitHub Pages serves with status 404, and 404/index.html and
// _not-found/index.html, which it would serve with status 200 at /404/ and
// /_not-found/ (soft 404s). Remove the two copies; the _not-found RSC payloads
// (*.txt) stay for client-side navigation.
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out')

if (!existsSync(path.join(outDir, '404.html'))) {
  console.error('❌ out/404.html is missing')
  process.exit(1)
}
for (const copy of ['404', '_not-found']) {
  const file = path.join(outDir, copy, 'index.html')
  if (existsSync(file)) {
    rmSync(file)
    console.log(`🗑️  removed out/${copy}/index.html (soft 404)`)
  }
}
rmSync(path.join(outDir, '404'), { recursive: true, force: true })
