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
  - ESLint: clean since 2026-11-28 (node24 cleanup): `eslint-suppressions.json` is empty and the full run uses `--max-warnings 0`. At setup there were 6 errors and 3 warnings; they were fixed or left with the deleted unused shadcn components.
  - SonarQube: after the 2026-11-28 cleanup 25 open issues, all LOW (mostly S6759 read-only props); baseline has 0 metric items over the limit and 0 files with duplication. The quality gate shows ERROR only because no coverage report is imported (new_coverage) and one new LOW issue; the harness does not gate on it (`fail_on_quality_gate: false`). At setup: 93 issues, 4 HIGH and 36 MEDIUM.
- Installed: devDependencies `eslint@9.39.5`, `eslint-config-next@16.1.6`, `typescript-eslint@8.74.0` (eslint 9, not 10: eslint-plugin-react 7.x does not support 10). New `eslint.config.mjs`; `pnpm lint` works again.
- Edit tier runs ESLint with `HARNESS_ESLINT_FAST=1` (no type-aware rules) because the type-aware run took 12–20 s per file; the type-aware promise rules run in the turn tier.
- Tightened: removed `typescript.ignoreBuildErrors` from next.config.mjs (tsc was clean), so `pnpm build` and CI now fail on type errors.
- Architecture (builtin `layers`): lib/ ✗→ app, components, hooks; components/ui ✗→ components/landing|legal, app; components ✗→ app. Agreed with the user; 0 violations at setup.
  - 2026-11-28 (owner's permission, T15 guest page): components/ui ✗→ components/guest added, so the new route-specific folder has the same position as landing|legal. Checked: a temporary `components/ui` file importing `components/guest` failed the sensor; removed.
- Runtime: Node 24 LTS everywhere (`.nvmrc`, `engines` >=24 <25, CI `node-version-file: .nvmrc`, Homebrew `node@24` locally); pnpm pinned via `packageManager`. CI uses upload-pages-artifact v5 with `include-hidden-files: true` so `.well-known/` (universal links, App Links) is published.
- Bundle budget: 260 kB gzip over out/_next/static/chunks (238 kB at setup, 235.9 kB after the Node 24 cleanup).
- Dependencies: NOT baselined (user decision). At setup 63 advisories (31 high/critical in prod). Fixed on 2026-11-28: next 16.1.6 → 16.4.6, sharp → 0.35.5, transitive packages updated in the lockfile, 37 unused dependencies removed with the unused shadcn components, and `pnpm.overrides` `zod@<4.6.6 → ^4.6.7` (only eslint-plugin-react-hooks uses zod; it accepts ^4). `pnpm audit`: no known vulnerabilities. `.harness/tools/deps_audit.py` was extended to read `pnpm audit --json`.
- Not covered / known gaps: no coverage or mutation testing (tests are string/HTML structure checks of lib/ and out/; low value for a number); no E2E/visual/accessibility runtime tests; no Lighthouse (lhci not installed); no Prettier (not chosen); CI (.github/workflows/pages.yml) does not run the harness — suggested step: `python3 .harness/sensors.py run --tier commit --scope all` after `pnpm install`.
- Overlap: the user-level `impl` plugin has its own Stop hook ("source changed without a test change"); both run, messages do not conflict.
