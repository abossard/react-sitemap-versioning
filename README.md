# Industrio — Industrial Manufacturing Support Platform

A modern TypeScript React demo application showcasing **config-driven navigation**, **component versioning**, and **safe core evolution patterns**.

## Architecture

```
sitemap.json  →  React Router routes  →  Component Registry  →  Version Resolution
                                                                     ↓
                                              ?version=v2  |  role=developer  |  default=v1
```

### Key Concepts

- **Typed Sitemap Config** (`src/config/sitemap.json`): Single source of truth for all navigation, routes, and component mappings
- **Component Registry** (`src/core/registry/`): Maps `componentId` strings to versioned React component implementations (V1, V2)
- **Version Resolution** (`src/core/versioning/`): Resolves which component version to render based on query string → user role → sitemap default
- **Zustand Store** (`src/core/store/`): Lightweight Redux-like state management for user/role/UI state
- **Module Boundaries**: `config ← core ← shared ← features` (features never import from each other)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Try It

| Action | How |
|---|---|
| Switch user role | Use the **role switcher** in the sidebar footer |
| Force V2 components | Add `?version=v2` to any URL |
| See developer nav items | Switch to "Developer" role |
| View all components | Navigate to **Dev Tools → Component Showcase** |
| View sitemap config | Navigate to **Dev Tools → Sitemap Viewer** |

## Project Structure

```
src/
├── config/sitemap.json         # Navigation & component mapping
├── core/                       # Protected framework layer
│   ├── registry/               # Component registration system
│   ├── versioning/             # Version resolution logic
│   ├── router/                 # Sitemap → React Router conversion
│   ├── sitemap/                # Sitemap types & loader
│   └── store/                  # Zustand global state
├── shared/                     # Reusable layouts & components
│   ├── layouts/                # AppLayout, TabbedLayout
│   └── components/             # RoleSwitcher, etc.
└── features/                   # Feature modules (self-registering)
    ├── dashboard/              # V1 + V2 production dashboard
    ├── support/                # V1 (table) + V2 (kanban) support cases
    ├── equipment/              # V1 + V2 machine status
    ├── analytics/              # Production & quality analytics
    ├── settings/               # General & notification settings
    └── dev-tools/              # Component showcase & sitemap viewer
```

## Technology Stack

| Tech | Purpose |
|---|---|
| Vite 8 | Build tool & dev server |
| React 19 | UI framework |
| React Router 7 | Nested tab routing |
| Zustand 5 | State management |
| TypeScript 5.5+ | Type safety |
