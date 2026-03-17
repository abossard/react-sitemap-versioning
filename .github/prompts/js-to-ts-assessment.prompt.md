---
mode: 'agent'
description: 'Run a full JS → TypeScript migration assessment on the current project. Analyzes dependencies, bundler (webpack v5/Vite/Rollup), source patterns, and produces a migration report with prioritized steps.'
---

# Analyze This Project for TypeScript Migration

You are about to perform a **comprehensive TypeScript migration assessment** on this project.

## Instructions

1. **Load the skill** — Read `~/.agents/skills/js-to-typescript-migration/SKILL.md` for the full assessment methodology
2. **Follow all 5 phases** sequentially — Discovery → Dependency Audit → Bundler Analysis → Source Scan → Report
3. **Use web search** to check @types/* availability for every single dependency
4. **If webpack v5 is detected** — also read `~/.agents/skills/js-to-typescript-migration/references/webpack-v5-typescript.md` for deep webpack-specific analysis covering:
   - Loader strategy selection (babel-preset-typescript vs ts-loader vs esbuild-loader vs swc-loader)
   - Module Federation typing
   - Asset module declarations
   - Node.js polyfill handling
   - Persistent cache + tsconfig invalidation
   - require.context(), HMR, DefinePlugin, CSS Modules, Workers, Externals pitfalls
5. **If Vite is detected** — also read `~/.agents/skills/js-to-typescript-migration/references/vite-typescript.md`
6. **Generate all report files** in `ts-migration-report/` directory
7. **Use the report template** from `~/.agents/skills/js-to-typescript-migration/references/migration-report-template.md`

## Expected Output

A complete `ts-migration-report/` folder containing:
- `migration-report.md` — executive summary + full analysis
- `dependency-audit.md` — per-dependency type coverage table
- `bundler-migration.md` — bundler config changes needed
- `recommended-tsconfig.json` — tailored starter config
- `migration-checklist.md` — step-by-step actionable checklist

After generating the report, ask the user if they want to proceed with the actual migration.
