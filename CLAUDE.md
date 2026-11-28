# Git

- Never add `Co-Authored-By` lines to commit messages.

# Quality harness

This repo has deterministic quality sensors in `.harness/` (details: `.harness/README.md`).

- After each file edit a hook runs ESLint on that file (without type info, for speed); findings on the lines you changed appear right after the edit. Fix them before moving on.
- Before you finish, a Stop hook runs the turn tier on changed files: type-aware ESLint, `tsc --noEmit`, `pnpm build` + `pnpm test` (the tests read `out/`), the JS bundle budget (260 kB gzip), import-layer rules, and suppression/protected-config checks. Run it yourself first:
  `python3 .harness/sensors.py run` (add `--tier commit` before committing — adds gitleaks and the dependency audit; `--tier slow` for SonarQube, ~3–7 min).
- Never make a sensor green by weakening it: no `eslint-disable` without `-- <reason>` on the same line, no `@ts-ignore`/`@ts-expect-error`, no `.skip`/`.todo`/`.only` in tests, no new entries in `eslint-suppressions.json`, no edits to `eslint.config.mjs`, `tsconfig.json`, `next.config.mjs` or `.harness/**` unless the user asked. If you believe a finding is wrong, say so in your answer.
- "Could not check" is not a pass: if a sensor could not run, say which and why.
- Sensors do not know the intent. Check the result against the task's acceptance criteria and say what you could not verify.
- Architecture: `app/` (routes) → `components/landing|legal` → `components/ui` (generic shadcn kit) → `lib/` (data, i18n, helpers; no React components, no imports from app/components/hooks); enforced by the `layers` sensor.
- Deeper review before a PR: `/harness-review`.
