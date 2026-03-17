# Vite → TypeScript Migration Guide

> Reference for converting Vite-based JavaScript projects to TypeScript.

## Overview

Vite has **excellent built-in TypeScript support** via esbuild. Migration is usually simpler than webpack.

## Steps

### 1. Install TypeScript

```bash
npm install --save-dev typescript
```

### 2. Create tsconfig.json

Vite provides a recommended config:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": false,
    "allowJs": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 3. Create tsconfig.node.json (for Vite config)

```json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

### 4. Convert vite.config.js → vite.config.ts

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

Vite's `defineConfig` is already fully typed.

### 5. Add Vite Client Types

Create or update `src/vite-env.d.ts`:

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // Add other env vars
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### 6. Asset Type Declarations

Vite handles most asset types automatically via `vite/client`, but for custom ones:

```typescript
// src/declarations.d.ts
declare module '*.svg?react' {
  import type { FC, SVGProps } from 'react';
  const component: FC<SVGProps<SVGSVGElement>>;
  export default component;
}
```

### 7. Resolve Aliases

```typescript
// vite.config.ts
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
```

Mirror in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

## Vite-Specific Advantages

- **No loader config needed** — Vite transpiles TS via esbuild automatically
- **Fast HMR** — TypeScript doesn't slow down hot module replacement
- **Type-checking is separate** — Use `tsc --noEmit` or `vue-tsc` in CI
- `vite-plugin-checker` for in-dev type-checking overlay

## Common Vite + TS Pitfalls

| Issue | Fix |
|-------|-----|
| `import.meta.env` not typed | Add `ImportMetaEnv` interface |
| CSS modules not typed | Use `typescript-plugin-css-modules` |
| `__dirname` not available in ESM | Use `import.meta.url` with `fileURLToPath` |
| Glob imports untyped | Type `import.meta.glob()` return value |
