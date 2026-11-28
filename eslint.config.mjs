import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

// HARNESS_ESLINT_FAST=1 skips type-aware linting (~2x faster). The harness uses it
// for the per-edit check; the full type-aware run happens before the agent stops
// and at commit time (see .harness/sensors.json).
const typeAware = process.env.HARNESS_ESLINT_FAST !== '1'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'node_modules/**', 'next-env.d.ts', '.harness/**']),
  {
    // Rules that catch common coding-agent mistakes. Complexity and size limits
    // come from SonarQube (.harness/sonar.json), not from here.
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      'no-empty': ['warn', { allowEmptyCatch: false }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  ...(typeAware
    ? [
        {
          files: ['**/*.{ts,tsx}'],
          languageOptions: {
            parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
          },
          rules: {
            '@typescript-eslint/no-floating-promises': 'warn',
            '@typescript-eslint/no-misused-promises': 'warn',
            '@typescript-eslint/await-thenable': 'warn',
          },
        },
      ]
    : []),
])
