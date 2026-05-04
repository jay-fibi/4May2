# Architecture

> High-level design notes for the **4May2** project.

---

## Overview

4May2 is a lightweight Node.js utility library and application scaffold. It is designed to be:

- **Simple** — minimal dependencies, straightforward folder layout
- **Testable** — all utility logic lives in pure functions that are easy to unit-test
- **Extensible** — new modules drop into `src/` and new test suites drop into `tests/`

---

## Folder Layout

```
4May2/
├── src/                        # Production source code
│   ├── index.js                # Application entry point
│   └── utils/
│       └── helpers.js          # Pure utility functions
├── tests/                      # Test suites (mirrors src/ structure)
│   ├── unit/
│   │   └── helpers.test.js     # Unit tests for helpers.js
│   └── integration/            # Integration tests (future)
├── docs/                       # Documentation
│   ├── API.md                  # Full API reference
│   ├── USAGE.md                # Usage examples & recipes
│   ├── ARCHITECTURE.md         # This file
│   └── api/                    # JSDoc-generated HTML (git-ignored)
├── .eslintrc.json              # ESLint configuration
├── .gitignore
├── CHANGELOG.md                # Version history
├── package.json
└── README.md
```

---

## Layers

### 1. Entry Point (`src/index.js`)

Bootstraps the application, wires together modules, and handles top-level execution. This file is excluded from code-coverage reports so that infrastructure concerns do not inflate or deflate utility-module metrics.

### 2. Utilities (`src/utils/`)

Pure, side-effect-free functions. Each function:

- Accepts typed arguments and throws descriptive errors on invalid input.
- Has full JSDoc coverage (param, returns, throws, example).
- Is covered by corresponding unit tests.

### 3. Tests (`tests/`)

| Directory               | Purpose                                                    |
|-------------------------|------------------------------------------------------------|
| `tests/unit/`           | Isolated tests for individual functions (no I/O, no network) |
| `tests/integration/`    | End-to-end tests for composed behaviour (added as needed)  |

Tests are executed via **Jest** (`npm test`) with Istanbul coverage collection enabled.

---

## Key Decisions

| Decision | Rationale |
|---|---|
| CommonJS (`require`) | Maximum compatibility with Node.js v18 LTS without a build step |
| No runtime dependencies | Keeps the footprint minimal; utilities rely only on the Node.js standard library |
| JSDoc | Documentation is co-located with source code, reducing drift |
| ESLint `eslint:recommended` | Sensible baseline rules; augmented with style rules (semi, quotes, indent) |
| Jest fake timers in unit tests | Makes `sleep()` tests deterministic and instant |

---

## Adding New Utilities

1. Add the function to `src/utils/helpers.js` (or a new file under `src/utils/`).
2. Export it from the module.
3. Write a corresponding `describe` block in `tests/unit/helpers.test.js`.
4. Run `npm test` to verify coverage.
5. Update `docs/API.md` with the new function signature.

---

## Future Considerations

- **ESM migration** — when dropping Node.js 16 support is feasible, convert to ES Modules.
- **CI pipeline** — add GitHub Actions workflow (`.github/workflows/ci.yml`) to run lint + tests on every push.
- **Semantic versioning** — adopt `standard-version` or `release-it` to automate CHANGELOG and version bumps.
