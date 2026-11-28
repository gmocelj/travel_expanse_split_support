---
paths:
  - "app/**"
  - "components/**"
  - "lib/**"
  - "scripts/**"
  - "tests/**"
---
# trevvy.app site conventions (not enforced by a sensor)

- The site is a static export (`output: 'export'`, GitHub Pages). No API routes, server actions,
  middleware, cookies/headers or request-time rendering — they fail or are silently dropped in the
  export. Data must be available at build time.
- Every user-facing string lives in `lib/i18n/dictionaries/<locale>.ts` and must exist in all seven
  locales (en, sr, hr, bs, ru, de, es). Serbian is Latin script, ekavian. Do not hard-code copy in components.
- Adding a locale or a localized page means updating together: `lib/i18n/config.ts` (`localeInfo`),
  every dictionary, `scripts/set-html-lang.mjs` (`HTML_LANG`), `app/sitemap.ts` if it lists pages,
  and the `LOCALES` map in `tests/site-build.test.mjs`.
- Store links carry campaign/referrer parameters built in `lib/store-links.ts`; do not hand-write
  App Store / Play URLs in components.
- `components/ui/` is generated shadcn/ui code. Prefer composing it from `components/landing` over
  editing it; if you must edit it, keep the change minimal.
- Tests are plain `node --test` files in `tests/*.test.mjs` that import `lib/*.ts` directly, so code
  in `lib/` must stay free of JSX and Next-only imports.
