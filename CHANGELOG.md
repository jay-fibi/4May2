# Changelog

All notable changes to **4May2** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- GitHub Actions CI workflow (`lint` + `test` on every push / PR)
- ESM (ES Modules) support alongside CommonJS
- `npm publish` configuration for releasing to the npm registry
- Additional utility functions: `debounce`, `memoize`, `pick`, `omit`

---

## [1.1.0] — 2026-05-04

### Added
- **`src/utils/helpers.js`** — New utility module exporting six pure functions:
  - `greet(name)` — Personalised greeting generator
  - `toTitleCase(str)` — Title-case string transformer
  - `clamp(value, min, max)` — Numeric range clamper
  - `chunk(array, size)` — Array chunker / batcher
  - `deepFreeze(obj)` — Recursive object freezer
  - `sleep(ms)` — Async delay helper
- **`tests/unit/helpers.test.js`** — Comprehensive unit-test suite (36 assertions) covering happy paths, boundary conditions, and error cases for all six helpers
- **`tests/integration/.gitkeep`** — Placeholder for future integration tests
- **`docs/API.md`** — Full API reference with parameters, return types, throws, and examples
- **`docs/USAGE.md`** — Practical usage recipes and patterns
- **`docs/ARCHITECTURE.md`** — High-level architecture and design notes
- **`CHANGELOG.md`** — This file

### Changed
- **`README.md`** — Fully rewritten with project overview, quick start, API summary, testing guide, linting guide, docs generation guide, contributing guidelines, and changelog reference

---

## [1.0.0] — 2026-05-04

### Added
- **`src/index.js`** — Initial application entry point; invokes `greet('World')` and logs the result
- **`package.json`** — Project manifest with `start`, `dev`, `test`, `test:watch`, `lint`, `lint:fix`, and `docs` scripts
- **`.eslintrc.json`** — ESLint configuration (`eslint:recommended` + style rules: `semi`, `quotes`, `indent`, `eol-last`, `no-trailing-spaces`, `comma-dangle`)
- **`.gitignore`** — Comprehensive ignore rules for `node_modules/`, `dist/`, `coverage/`, environment files, OS artefacts, and generated docs
- **`README.md`** — Initial project README with structure, getting-started steps, and script reference

### Developer Dependencies
- `eslint` ^8.57.0
- `jest` ^29.7.0
- `nodemon` ^3.1.0
- `jsdoc` ^4.0.3

---

[Unreleased]: https://github.com/jay-fibi/4May2/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/jay-fibi/4May2/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/jay-fibi/4May2/releases/tag/v1.0.0
