---
name: harness-review
description: Inferential quality review of the current change (or a module) by a fresh-context reviewer — intent fit, modularity and duplication, test quality, data handling and security — against this project's own criteria. Use before a PR, after a large change, or periodically on a module to catch drift.
argument-hint: "[diff (default) | module <path>]"
---

# Inferential review (LLM-as-judge sensor)

Computational sensors (`/harness-check`) run first; this review covers what they cannot see.
It is slower and non-deterministic: treat findings as leads to verify, not verdicts.

## 1. Gather the material

- Mode `diff` (default): `git diff HEAD` plus untracked files (`git ls-files --others --exclude-standard`);
  the task/acceptance criteria from the conversation or the linked issue/plan.
- Mode `module <path>`: the files under that path and their direct importers.
- Run `python3 .harness/sensors.py run` first; include its report so the reviewer does not repeat it.

## 2. Dispatch a reviewer with fresh context

Use the Agent tool (general-purpose type, or whatever reviewer type exists in this session — check the
list; do not assume one). Give it the material and these criteria, and ask for findings only:

PROJECT CRITERIA:
- Static export only (GitHub Pages): nothing that needs a server at request time (API routes, server actions, cookies, headers, middleware, dynamic routes without generateStaticParams).
- Every user-facing string comes from lib/i18n/dictionaries and exists in all 7 locales (en, sr, hr, bs, ru, de, es); translations say the same thing (pricing, free-sharing limits, supported countries) — no locale left with old wording.
- Locale lists stay in sync: lib/i18n/config.ts, scripts/set-html-lang.mjs, app/sitemap.ts, tests/site-build.test.mjs.
- SEO per locale: title, description, canonical, hreflang alternates and JSON-LD stay correct for every language page.
- Store links go through lib/store-links.ts (campaign tokens, Play referrer); no hand-written store URLs.
- Layering: app → components/landing|legal → components/ui → lib; lib/ has no React and no imports from app/components/hooks.
- Claims on the site (pricing, features, countries for QR receipts, privacy/terms text) match what the user asked for; flag any claim added without a source in the task.
- Accessibility basics on new UI: alt text, labelled buttons/links, heading order, sufficient contrast with the theme tokens.
- Client JS stays small: prefer server components; flag new "use client" or heavy imports.

GENERAL CRITERIA:
1. Intent: does the change do what was asked — no more (unrequested features), no less? Any misread requirement?
2. Modularity: the same change needed in several places; near-duplicate code (semantic duplication);
   logic in the wrong layer; responsibilities leaking across modules; parameters threaded through many levels.
3. Tests: do assertions verify behaviour or only execute code? Missing negative/edge cases for the changed
   logic? Tests that would still pass if the change were reverted?
4. Robustness: error paths, null/empty inputs, concurrency, resource cleanup, silent fallbacks that hide failures.
5. Security & data: injection, authorization checks on new endpoints/actions, secrets, personal data exposure.
6. Over-engineering: abstractions with one use, configuration nobody needs, brute-force fixes.

Output format per finding: `path:line — [category] [high|medium|low confidence] finding — suggested fix`.
Say "no findings" for a category rather than inventing one.

## 3. Use the result

- Verify each finding yourself against the code before acting; drop the ones that do not hold.
- For high-stakes changes run the review a second time (results vary between runs) and merge.
- Fix confirmed issues, then re-run `/harness-check`.
- Recurring findings are harness gaps: propose a computational sensor (lint rule, import rule,
  architecture test) or a guide line so the same issue is caught earlier next time.
