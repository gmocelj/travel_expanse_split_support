// ESLint formatter for coding agents: one line per finding with a location the
// harness can filter on, plus self-correction guidance per rule (printed once).
// Usage: npx eslint --format ./.harness/formatters/eslint-agent.cjs <paths>
// Edit GUIDANCE to match the project's conventions; keep each entry short and
// actionable. Unknown rules print without guidance.
"use strict";

const path = require("node:path");

const SPLIT =
  "Refactor: extract well-named functions/components or move logic to a helper. " +
  "Only if splitting would make the code worse, keep it and add " +
  "`// eslint-disable-next-line <rule> -- <reason>`; a human reviews every such exception.";

const GUIDANCE = {
  "@typescript-eslint/no-explicit-any":
    "Use a precise type (`unknown` + narrowing, a generic, or the real interface/DTO). " +
    "If `any` is truly unavoidable at an untyped boundary, add `-- <reason>` to a disable comment.",
  "@typescript-eslint/no-unused-vars":
    "Delete the unused code. For a required but unused parameter, prefix it with `_`.",
  "@typescript-eslint/no-floating-promises":
    "Await the promise, return it, or handle errors with `.catch`; use `void` only for deliberate fire-and-forget.",
  "@typescript-eslint/no-non-null-assertion":
    "Handle the null/undefined case explicitly instead of asserting it away.",
  "react-hooks/exhaustive-deps":
    "Do not silence this. Add the missing dependency, or restructure (move the function into the effect, useCallback/useMemo, or derive the value).",
  "react-hooks/rules-of-hooks":
    "Call hooks unconditionally at the top level of a component or custom hook.",
  "no-console":
    "Remove debug output. Backend: use the project's logger. Frontend: surface errors through the UI/error boundary.",
  complexity: SPLIT,
  "max-lines": SPLIT,
  "max-lines-per-function": SPLIT,
  "max-depth": "Flatten with early returns/guard clauses or extract a function. " + SPLIT,
  "max-params": "Group related parameters into an object/type. " + SPLIT,
  "max-nested-callbacks": "Use async/await or extract named functions.",
  "import/no-cycle": "Break the cycle: move the shared code to a lower layer that both sides may import.",
  "no-restricted-imports": "This import crosses an architecture boundary. Import from the allowed layer/module named in the message.",
  // Project-specific (trevvy.app static site).
  "react-hooks/set-state-in-effect":
    "Derive the value during render, initialise state lazily (`useState(() => …)`), or use " +
    "`useSyncExternalStore` for browser APIs (matchMedia, location). Do not wrap the setState in " +
    "setTimeout to dodge the rule. Existing cases are recorded in eslint-suppressions.json — do not add to it.",
  "react-hooks/purity":
    "Render must be pure: move Math.random/Date.now/side effects into an effect, an event handler or useState's initialiser.",
  "@next/next/no-img-element":
    "Use next/image (`images.unoptimized` is set for the static export) or keep <img> only with a " +
    "`// eslint-disable-next-line @next/next/no-img-element -- <reason>` comment.",
  "@next/next/no-html-link-for-pages":
    "Use next/link for internal pages so the static export keeps client-side navigation.",
  "react/no-unescaped-entities":
    "Escape the character (`&apos;`, `&quot;`) or put the text in a JS string. Copy normally belongs in lib/i18n/dictionaries/*.",
  "@typescript-eslint/no-misused-promises":
    "An async function is passed where a void callback is expected. Wrap it: `onClick={() => { void save() }}` with error handling inside, or make the handler sync.",
  "no-empty":
    "Handle the error, rethrow it, or log it with console.error and context. Never leave a block empty to make a check pass.",
};

module.exports = function agentFormatter(results) {
  const lines = [];
  const used = new Set();
  let errors = 0;
  let warnings = 0;
  for (const result of results) {
    if (!result.messages.length) continue;
    const file = path.relative(process.cwd(), result.filePath) || result.filePath;
    for (const m of result.messages) {
      const sev = m.severity === 2 ? "error" : "warning";
      if (m.severity === 2) errors += 1;
      else warnings += 1;
      const rule = m.ruleId || (m.fatal ? "parse-error" : "eslint");
      lines.push(`${file}:${m.line || 0}:${m.column || 0}: ${sev} ${rule} — ${m.message}`);
      if (GUIDANCE[rule]) used.add(rule);
    }
  }
  // Always end with a summary line so ratchet sensors can read the counts, even when clean.
  if (!lines.length) return "eslint-summary errors=0 warnings=0\n";
  for (const rule of used) lines.push(`  → [${rule}] ${GUIDANCE[rule]}`);
  lines.push(`eslint-summary errors=${errors} warnings=${warnings}`);
  return lines.join("\n") + "\n";
};
