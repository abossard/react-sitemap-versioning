# Webpack v5 → TypeScript Migration Guide

> Detailed reference for converting webpack v5 projects from JavaScript to TypeScript, covering every loader, plugin, and configuration concern.

## Overview

Webpack v5 has **first-class TypeScript support** but the migration path depends heavily on:
- Current loader chain (babel-loader, swc-loader, raw JS)
- Plugin ecosystem (HtmlWebpackPlugin, MiniCssExtractPlugin, etc.)
- Module federation usage
- Custom webpack plugins/loaders

## Step 1: Assess Current Webpack Config

### Config File Format

| Current | Migration Path |
|---------|---------------|
| `webpack.config.js` (CommonJS) | Convert to `webpack.config.ts` using `ts-node` or keep JS with JSDoc types |
| `webpack.config.js` (ESM) | Convert to `webpack.config.ts` — needs `ts-node` with ESM support |
| `webpack.config.mjs` | Convert to `webpack.config.ts` or `webpack.config.mts` |
| Multiple configs (dev/prod/common) | Convert each, create shared `webpack.types.ts` for custom types |

### Converting webpack.config.js → webpack.config.ts

**Prerequisites:**
```bash
npm install --save-dev typescript ts-node @types/webpack @types/webpack-dev-server
```

**Key changes in `webpack.config.ts`:**

```typescript
import path from 'path';
import type { Configuration } from 'webpack';
import type { Configuration as DevServerConfiguration } from 'webpack-dev-server';

// Merged config type for dev server support
interface FullConfiguration extends Configuration {
  devServer?: DevServerConfiguration;
}

const config: FullConfiguration = {
  entry: './src/index.ts',
  // ...
};

export default config;
```

**Enable ts-node in `tsconfig.json`:**
```json
{
  "ts-node": {
    "compilerOptions": {
      "module": "commonjs",
      "target": "es2020"
    }
  }
}
```

> ⚠️ **Known Issue**: If using `webpack-merge`, install `@types/webpack-merge` or use the version 5.x+ which ships its own types.

## Step 2: TypeScript Loader Strategy

### Option A: babel-loader + @babel/preset-typescript (Recommended for existing Babel setups)

**Best when**: Project already uses babel-loader with presets/plugins.

```bash
npm install --save-dev @babel/preset-typescript
```

**webpack rule change:**
```javascript
// BEFORE
{
  test: /\.jsx?$/,
  use: 'babel-loader',
}

// AFTER
{
  test: /\.[jt]sx?$/,
  use: 'babel-loader',
}
```

**babel.config.js addition:**
```javascript
presets: [
  '@babel/preset-env',
  '@babel/preset-react', // if React
  '@babel/preset-typescript',
]
```

**Pros:**
- Fastest migration — minimal config change
- Strips types at transpile time (fast builds)
- Existing Babel plugins keep working

**Cons:**
- No type-checking during build (run `tsc --noEmit` separately)
- Some TS features not supported: `const enum`, `namespace` merging
- Need separate `tsc --noEmit` step in CI

### Option B: ts-loader (Full type-checking during build)

**Best when**: You want build-time type errors.

```bash
npm install --save-dev ts-loader
```

**webpack rule:**
```javascript
{
  test: /\.tsx?$/,
  use: 'ts-loader',
  exclude: /node_modules/,
}
```

**Performance optimization — `transpileOnly` mode:**
```javascript
{
  test: /\.tsx?$/,
  use: {
    loader: 'ts-loader',
    options: {
      transpileOnly: true, // Skip type-checking for speed
    },
  },
}
```

Pair with `fork-ts-checker-webpack-plugin` for async type-checking:
```bash
npm install --save-dev fork-ts-checker-webpack-plugin
```

```javascript
const ForkTsCheckerPlugin = require('fork-ts-checker-webpack-plugin');

module.exports = {
  plugins: [
    new ForkTsCheckerPlugin({
      async: true, // Non-blocking type checks
      typescript: {
        diagnosticOptions: {
          semantic: true,
          syntactic: true,
        },
      },
    }),
  ],
};
```

### Option C: esbuild-loader (Fastest builds)

**Best when**: Build speed is critical, willing to trade some TS features.

```bash
npm install --save-dev esbuild-loader
```

**webpack rule:**
```javascript
{
  test: /\.[jt]sx?$/,
  use: {
    loader: 'esbuild-loader',
    options: {
      target: 'es2020',
    },
  },
}
```

**Pros:**
- 10-100x faster than ts-loader
- Handles JSX natively
- Good for large codebases

**Cons:**
- No type-checking (like babel approach)
- Some edge-case TS features unsupported
- `const enum` and `namespace` not supported

### Option D: swc-loader

**Best when**: Need Rust-speed builds with broader TS support than esbuild.

```bash
npm install --save-dev swc-loader @swc/core
```

```javascript
{
  test: /\.[jt]sx?$/,
  use: {
    loader: 'swc-loader',
    options: {
      jsc: {
        parser: {
          syntax: 'typescript',
          tsx: true,
        },
        transform: {
          react: { runtime: 'automatic' },
        },
      },
    },
  },
}
```

## Step 3: Resolve Configuration

### File Extensions

```javascript
// BEFORE
resolve: {
  extensions: ['.js', '.jsx', '.json'],
}

// AFTER
resolve: {
  extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
}
```

> ⚠️ **Order matters**: Put `.ts`/`.tsx` before `.js`/`.jsx` so TS files take priority during incremental migration when both exist.

### Path Aliases

If webpack uses `resolve.alias`, mirror them in `tsconfig.json`:

```javascript
// webpack.config.js
resolve: {
  alias: {
    '@components': path.resolve(__dirname, 'src/components'),
    '@utils': path.resolve(__dirname, 'src/utils'),
  },
}
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@utils/*": ["src/utils/*"]
    }
  }
}
```

> Use `tsconfig-paths-webpack-plugin` to auto-sync:
> ```bash
> npm install --save-dev tsconfig-paths-webpack-plugin
> ```
> ```javascript
> const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
> resolve: {
>   plugins: [new TsconfigPathsPlugin()],
> }
> ```

## Step 4: Webpack v5-Specific Concerns

### Module Federation

If using Module Federation (micro-frontends):

1. **Shared types** — Create a shared types package or use `@module-federation/typescript`
   ```bash
   npm install --save-dev @module-federation/typescript
   ```
2. **Remote type declarations** — Generate `.d.ts` for exposed modules
3. **Dynamic remotes** — Type the `container` interface explicitly:
   ```typescript
   declare module 'remote/Component' {
     const Component: React.ComponentType<{ title: string }>;
     export default Component;
   }
   ```

### Asset Modules (webpack 5 native)

Webpack 5 asset modules (`asset/resource`, `asset/inline`, `asset/source`) need type declarations:

```typescript
// src/declarations.d.ts
declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  import type { FC, SVGProps } from 'react';
  const SVGComponent: FC<SVGProps<SVGSVGElement>>;
  export default SVGComponent;
  export const ReactComponent: FC<SVGProps<SVGSVGElement>>;
}

declare module '*.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.json' {
  const value: unknown;
  export default value;
}

declare module '*.wasm' {
  const initWasm: (imports?: WebAssembly.Imports) => Promise<WebAssembly.Instance>;
  export default initWasm;
}
```

### Node.js Polyfills (webpack 5 breaking change)

Webpack 5 **removed automatic Node.js polyfills**. If code uses `Buffer`, `process`, `path`, etc.:

```javascript
const webpack = require('webpack');

module.exports = {
  resolve: {
    fallback: {
      buffer: require.resolve('buffer/'),
      process: require.resolve('process/browser'),
      path: require.resolve('path-browserify'),
      // ... add others as needed
    },
  },
  plugins: [
    new webpack.ProvidePlugin({
      Buffer: ['buffer', 'Buffer'],
      process: 'process/browser',
    }),
  ],
};
```

In TypeScript, also add to `tsconfig.json`:
```json
{
  "compilerOptions": {
    "types": ["node"]
  }
}
```

### Persistent Caching

Webpack 5 persistent caching works with TypeScript but needs config:

```javascript
module.exports = {
  cache: {
    type: 'filesystem',
    buildDependencies: {
      config: [__filename],
      tsconfig: [path.resolve(__dirname, 'tsconfig.json')], // Invalidate on tsconfig change
    },
    version: `${process.env.NODE_ENV}-ts`, // Include TS in cache key
  },
};
```

### Top-Level Await

Webpack 5 supports top-level await. In TypeScript:
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "es2022"
  }
}
```

### experiments.outputModule

If using ESM output:
```javascript
module.exports = {
  experiments: {
    outputModule: true,
  },
  output: {
    module: true,
    libraryTarget: 'module',
  },
};
```

TypeScript tsconfig must match:
```json
{
  "compilerOptions": {
    "module": "es2022",
    "moduleResolution": "bundler"
  }
}
```

## Step 5: Plugin Type Availability

### Common Webpack 5 Plugins — Type Status

| Plugin | Types | Install |
|--------|-------|---------|
| `html-webpack-plugin` | ✅ Built-in since v5 | — |
| `mini-css-extract-plugin` | ✅ Built-in since v2 | — |
| `copy-webpack-plugin` | ✅ Built-in | — |
| `webpack-bundle-analyzer` | ✅ `@types/webpack-bundle-analyzer` | `npm i -D @types/webpack-bundle-analyzer` |
| `compression-webpack-plugin` | ✅ Built-in | — |
| `dotenv-webpack` | ⚠️ Partial | Create local `.d.ts` |
| `webpack-dev-server` | ✅ `@types/webpack-dev-server` | `npm i -D @types/webpack-dev-server` |
| `fork-ts-checker-webpack-plugin` | ✅ Built-in (TS-native) | — |
| `css-minimizer-webpack-plugin` | ✅ Built-in | — |
| `terser-webpack-plugin` | ✅ Built-in since v5 | — |
| `workbox-webpack-plugin` | ✅ Built-in | — |
| `circular-dependency-plugin` | ❌ None | Create local `.d.ts` |
| `webpack-manifest-plugin` | ✅ Built-in since v5 | — |
| `@pmmmwh/react-refresh-webpack-plugin` | ✅ Built-in | — |
| `@module-federation/typescript` | ✅ Built-in (TS-native) | — |

## Step 6: Common Webpack v5 + TS Pitfalls

### Pitfall 1: `require.context()` (Webpack-specific API)
```typescript
// Add to declarations.d.ts
declare interface RequireContext {
  keys(): string[];
  <T>(id: string): T;
  resolve(id: string): string;
  id: string;
}

declare interface NodeRequire {
  context(
    directory: string,
    useSubdirectories?: boolean,
    regExp?: RegExp,
    mode?: 'sync' | 'eager' | 'weak' | 'lazy' | 'lazy-once'
  ): RequireContext;
}
```

### Pitfall 2: `import.meta.webpack` and hot module replacement
```typescript
// declarations.d.ts
declare interface ImportMeta {
  webpackHot?: {
    accept(cb?: () => void): void;
    accept(dep: string, cb: () => void): void;
    accept(deps: string[], cb: (...modules: unknown[]) => void): void;
    decline(): void;
    dispose(cb: (data: Record<string, unknown>) => void): void;
  };
}
```

Or install `@types/webpack-env`:
```bash
npm install --save-dev @types/webpack-env
```

### Pitfall 3: DefinePlugin and `process.env`
```typescript
// declarations.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    API_URL: string;
    // Add all your env vars here
  }
}
```

### Pitfall 4: CSS/SCSS Modules
If using `css-loader` with `modules: true`:

```bash
npm install --save-dev typescript-plugin-css-modules
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "plugins": [
      { "name": "typescript-plugin-css-modules" }
    ]
  }
}
```

### Pitfall 5: Worker Loader / Web Workers
Webpack 5 native workers:
```typescript
// TypeScript needs a reference
/// <reference lib="webworker" />

const worker = new Worker(new URL('./worker.ts', import.meta.url));
```

### Pitfall 6: Externals with TypeScript
```javascript
module.exports = {
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
  },
};
```
Ensure `@types/react` and `@types/react-dom` are still installed for type-checking even though bundles are external.

## Recommended tsconfig.json for Webpack v5

```json
{
  "compilerOptions": {
    "target": "es2020",
    "module": "es2020",
    "moduleResolution": "bundler",
    "lib": ["es2020", "dom", "dom.iterable"],
    "jsx": "react-jsx",
    "strict": false,
    "allowJs": true,
    "checkJs": false,
    "noEmit": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": {}
  },
  "include": ["src/**/*", "declarations.d.ts"],
  "exclude": ["node_modules", "dist", "build"]
}
```

### Progressive Strictness Roadmap

Enable these one at a time after initial migration:

| Order | Option | What It Catches |
|-------|--------|-----------------|
| 1 | `noImplicitAny` | Missing parameter/return types |
| 2 | `strictNullChecks` | null/undefined access errors |
| 3 | `noImplicitReturns` | Functions that forget to return |
| 4 | `noUnusedLocals` | Dead variables |
| 5 | `noUnusedParameters` | Unused function params |
| 6 | `strictFunctionTypes` | Contravariant parameter checks |
| 7 | `strict: true` | All strict family options |
