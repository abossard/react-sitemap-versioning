# TypeScript Migration Report Template

> Use this template when generating the final migration report.

---

# TypeScript Migration Report: {{PROJECT_NAME}}

**Generated**: {{DATE}}
**Analyzed by**: JS → TypeScript Migration Skill v1.0

---

## Executive Summary

| Metric | Value |
|--------|-------|
| **Migration Readiness Score** | {{SCORE}}/100 |
| **Total Source Files** | {{TOTAL_FILES}} |
| **Already TypeScript** | {{TS_FILES}} ({{TS_PERCENT}}%) |
| **Dependencies with Types** | {{TYPED_DEPS}}/{{TOTAL_DEPS}} ({{TYPED_PERCENT}}%) |
| **Bundler** | {{BUNDLER}} |
| **Estimated Effort** | {{EFFORT}} |
| **Key Blockers** | {{BLOCKER_COUNT}} |

### Readiness Score Breakdown

| Category | Score | Weight | Notes |
|----------|-------|--------|-------|
| Dependency type coverage | /25 | 25% | |
| Bundler TS compatibility | /20 | 20% | |
| Source code patterns | /20 | 20% | |
| Build pipeline complexity | /15 | 15% | |
| Test framework readiness | /10 | 10% | |
| CI/CD adaptability | /10 | 10% | |

---

## Dependency Type Audit

### Summary
- ✅ Types available: {{TYPED_COUNT}}
- ⚠️ Partial types: {{PARTIAL_COUNT}}
- ❌ No types: {{UNTYPED_COUNT}}
- 🔄 Needs upgrade: {{UPGRADE_COUNT}}

### Full Dependency Table

| Package | Version | Type Source | Status | Action |
|---------|---------|-------------|--------|--------|
| | | | | |

### @types Packages to Install

```bash
npm install --save-dev {{TYPES_INSTALL_LIST}}
```

### Local Declaration Files Needed

For packages without types, create these files:

```
src/types/
├── {{package-a}}.d.ts
├── {{package-b}}.d.ts
└── ...
```

---

## Bundler Analysis

### Current Configuration
- **Bundler**: {{BUNDLER}} v{{VERSION}}
- **Config file**: {{CONFIG_FILE}}
- **Loader chain**: {{LOADER_CHAIN}}
- **Plugins**: {{PLUGIN_COUNT}} plugins

### Migration Strategy
{{BUNDLER_STRATEGY}}

### Config Changes Required
{{CONFIG_CHANGES}}

---

## Source Code Analysis

### File Distribution

| Extension | Count | % of Total |
|-----------|-------|------------|
| .js | | |
| .jsx | | |
| .ts | | |
| .tsx | | |
| .mjs | | |
| .cjs | | |

### Patterns Requiring Attention

| Pattern | Occurrences | Files | Risk | Action |
|---------|-------------|-------|------|--------|
| `require()` dynamic | | | | |
| Implicit `any` | | | | |
| `arguments` usage | | | | |
| Prototype extension | | | | |
| `eval()` | | | | |
| Global augmentation | | | | |

---

## Risk Matrix

| # | Risk | Impact | Likelihood | Mitigation |
|---|------|--------|------------|------------|
| 1 | | | | |

---

## Migration Plan

### Phase 1: Foundation (Day 1)
- [ ] Install TypeScript and `@types/*` packages
- [ ] Create `tsconfig.json` with `allowJs: true, strict: false`
- [ ] Create asset/module declaration files (`declarations.d.ts`)
- [ ] Update bundler config for `.ts`/`.tsx` support
- [ ] Add `tsc --noEmit` to CI pipeline
- [ ] Verify project builds and all tests pass

### Phase 2: Incremental Conversion (Days 2-N)
- [ ] Convert utility/helper files first (leaf nodes)
- [ ] Convert shared types and interfaces
- [ ] Convert service/API layer
- [ ] Convert state management files
- [ ] Convert components (bottom-up from leaf to root)
- [ ] Convert entry points

### Phase 3: Strictness Ramp-Up
- [ ] Enable `noImplicitAny`
- [ ] Enable `strictNullChecks`
- [ ] Enable `noImplicitReturns`
- [ ] Enable `strict: true` (full strict mode)

### Phase 4: Cleanup
- [ ] Remove all `// @ts-ignore` comments
- [ ] Remove all explicit `any` types
- [ ] Remove `allowJs` from tsconfig
- [ ] Update documentation
- [ ] Final review and sign-off

---

## Recommended tsconfig.json

```json
{{TSCONFIG}}
```

---

## Appendix: File Migration Order

Files ordered by dependency graph (convert in this order):

1. {{ORDERED_FILE_LIST}}
