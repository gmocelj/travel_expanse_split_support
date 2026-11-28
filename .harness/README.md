# Quality harness

Guides and sensors that give coding agents (and humans) fast feedback on whether a change is
good. Set up by the `agent-feedback-sensors-setup` skill on 2026-11-28; re-run it in audit mode to review or extend.

## What runs when

| Tier | Trigger | Sensors |
|---|---|---|
| edit | after every agent file edit (Claude Code PostToolUse hook) | `web-lint` (no type info, ~1–7 s, changed lines only) |
| turn | before the agent finishes (Stop hook) · `python3 .harness/sensors.py run` | `web-lint` (type-aware), `web-types`, `web-build-test`, `bundle-budget`, `layers`, `suppressions`, `protected-config` — ~12 s |
| commit | git pre-commit (`core.hooksPath=.harness/hooks`) · `python3 .harness/sensors.py run --tier commit` | turn + `secrets` (gitleaks, staged), `deps-audit` (only when package.json/pnpm-lock.yaml change) — ~10 s |
| slow | on demand / before PR · `python3 .harness/sensors.py run --tier slow` · `/harness-check slow` | everything + `sonar` (3–7 min), `deps-audit-all` (warn) |
| review | `/harness-review` (inferential, fresh-context reviewer) | — |

Local services: SonarQube 26.11 at http://localhost:9000 (shared on this machine, project `trevvy-site`, profile "Harness way" ← "Sonar agentic AI"; `python3 .harness/sonar.py up|down|status|measures`). Root config files (`*.mjs`), `pnpm-lock.yaml` and `.github/` are deliberately outside the Sonar target.

Each clone must run `git config core.hooksPath .harness/hooks` once to enable the pre-commit hook.

## Commands

```bash
python3 .harness/sensors.py list                 # configured sensors
python3 .harness/sensors.py run [--tier T]       # run; --sensor ID for one; --scope all for everything
python3 .harness/sensors.py changed              # what counts as changed
python3 .harness/sensors.py baseline             # accept current counts as debt (needs human approval)
python3 .harness/sensors.py report --days 30     # which sensors fire, never fire, are slow or noisy
```

Escape hatches: `HARNESS_DISABLE=1` disables all hooks; `git commit --no-verify` skips pre-commit.

## Files

- `sensors.json` — the sensors (one entry each; fields documented in the agent-feedback-sensors-setup skill's `sensors.example.json`).
- `baseline.json` — accepted debt for ratchet sensors. Changing it needs human approval.
- `hooks/` — Claude Code hooks (`post_edit.py`, `stop.py`, `guard.py`) and the git `pre-commit`.
- `formatters/`, `tools/`, `perf/` — agent-oriented output formatters, helpers, performance scripts.
- `state/` — history, last logs, fingerprints (gitignored).

## Decisions

- Date: 2026-11-28. Scope: team (committed). Hooks: PostToolUse edit, Stop, git pre-commit. No SubagentStop.
- Guard mode: `ask` (a human works alongside the agent).
- Legacy policy: baseline + ratchet.
  - ESLint: 6 pre-existing errors (react-hooks/set-state-in-effect ×5, react-hooks/purity ×1) recorded in `eslint-suppressions.json` (ESLint bulk suppressions); 3 pre-existing warnings (no-unused-vars) allowed by `--max-warnings 3` on the full run. Changed-line runs use `--max-warnings 0`.
  - SonarQube: baseline of 6 metric items over the limit and 4 files with duplication (`.harness/baseline.json` → `sonar-items:site`); 93 open issues on the first analysis (mostly generated shadcn code in components/ui).
- Installed: devDependencies `eslint@9.39.5`, `eslint-config-next@16.1.6`, `typescript-eslint@8.74.0` (eslint 9, not 10: eslint-plugin-react 7.x does not support 10). New `eslint.config.mjs`; `pnpm lint` works again.
- Edit tier runs ESLint with `HARNESS_ESLINT_FAST=1` (no type-aware rules) because the type-aware run took 12–20 s per file; the type-aware promise rules run in the turn tier.
- Tightened: removed `typescript.ignoreBuildErrors` from next.config.mjs (tsc was clean), so `pnpm build` and CI now fail on type errors.
- Architecture (builtin `layers`): lib/ ✗→ app, components, hooks; components/ui ✗→ components/landing|legal, app; components ✗→ app. Agreed with the user; 0 violations at setup.
- Bundle budget: 260 kB gzip over out/_next/static/chunks (238 kB at setup).
- Dependencies: NOT baselined (user decision). At setup 63 advisories (31 high/critical in prod). Fixed on 2026-11-28: next 16.1.6 → 16.4.6 (+ eslint-config-next 16.4.6), sharp 0.34.5 → 0.35.5, removed unused `zod` (no imports), postcss updated, and `pnpm.overrides` in package.json for transitive lodash, browserslist, source-map-js and baseline-browser-mapping. Remaining: 1 high — zod 3.25.76 pulled in only by eslint-plugin-react-hooks (dev, lint time; no zod 3 fix exists), not shipped to the site. Remove the overrides once the parent packages require fixed versions. `.harness/tools/deps_audit.py` was extended to read `pnpm audit --json`.
- Not covered / known gaps: no coverage or mutation testing (tests are string/HTML structure checks of lib/ and out/; low value for a number); no E2E/visual/accessibility runtime tests; no Lighthouse (lhci not installed); no Prettier (not chosen); CI (.github/workflows/pages.yml) does not run the harness — suggested step: `python3 .harness/sensors.py run --tier commit --scope all` after `pnpm install`.
- Overlap: the user-level `impl` plugin has its own Stop hook ("source changed without a test change"); both run, messages do not conflict.
