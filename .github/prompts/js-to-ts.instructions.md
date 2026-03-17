---
applyTo: '**/webpack.config.*,**/tsconfig.*,**/*.js,**/*.jsx'
---
## JS → TypeScript Migration Context

When working with JavaScript files that may be migrated to TypeScript:

- **Check @types availability** before suggesting type declarations — many packages ship built-in types now
- **Prefer `@babel/preset-typescript` or `esbuild-loader`** over `ts-loader` for webpack projects (faster builds)
- **Always recommend incremental migration** with `allowJs: true` — never suggest rewriting everything at once
- **For webpack v5 projects**: remember asset modules need `.d.ts` declarations, Node.js polyfills are removed, and `require.context()` needs custom types
- **Start with `strict: false`** and progressively enable: `noImplicitAny` → `strictNullChecks` → `noImplicitReturns` → `strict: true`
- **Keep the build green** at every step — add `tsc --noEmit` to CI before converting files
- **Migrate leaves first** — utilities, then services, then components, then entry points
