# 4May2

> A well-structured Node.js utility library and scaffold — zero runtime dependencies, fully tested, ready for development.

[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)
[![Jest](https://img.shields.io/badge/tested%20with-jest-99424f)](https://jestjs.io/)
[![ESLint](https://img.shields.io/badge/linted%20with-eslint-4B32C3)](https://eslint.org/)

---

## Table of Contents

1. [Overview](#overview)
2. [Project Structure](#-project-structure)
3. [Setup & Installation](#-setup--installation)
4. [Available Scripts](#️-available-scripts)
5. [API Reference](#-api-reference)
6. [Usage Examples](#-usage-examples)
7. [Testing](#-testing)
8. [Linting](#-linting)
9. [Documentation](#-documentation)
10. [Contributing](#-contributing)
11. [Changelog](#-changelog)
12. [License](#-license)

---

## Overview

**4May2** provides a set of pure, well-documented utility functions alongside a clean Node.js scaffold. It follows three principles:

- **Simple** — no runtime dependencies; relies only on Node.js built-ins
- **Testable** — all logic lives in pure functions with full unit-test coverage
- **Extensible** — drop new modules into `src/` and tests into `tests/`

---

## 📁 Project Structure

```
4May2/
├── src/
│   ├── index.js              # Application entry point
│   └── utils/helpers.js      # Pure utility functions
├── tests/
│   ├── unit/helpers.test.js  # Unit tests
│   └── integration/          # Integration tests (future)
├── docs/
│   ├── API.md                # Full API reference
│   ├── USAGE.md              # Usage examples & recipes
│   ├── ARCHITECTURE.md       # Architecture notes
│   └── api/                  # JSDoc HTML output (git-ignored)
├── .eslintrc.json
├── .gitignore
├── CHANGELOG.md
├── package.json
└── README.md
```

---

## 🚀 Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) **v18+** — verify: `node --version`
- [npm](https://www.npmjs.com/) **v9+** — verify: `npm --version`

### Install

```bash
git clone <your-repo-url>
cd 4May2
npm install
npm test          # verify everything works
```

### Run

```bash
npm start         # prints: Hello, World!
npm run dev       # run with nodemon auto-reload
```

---

## 🛠️ Available Scripts

| Script               | Description                           |
|----------------------|---------------------------------------|
| `npm start`          | Run the application                   |
| `npm run dev`        | Run with hot-reload (nodemon)         |
| `npm test`           | Run all tests + coverage report       |
| `npm run test:watch` | Re-run tests on file change           |
| `npm run lint`       | Check for lint issues                 |
| `npm run lint:fix`   | Auto-fix lint issues                  |
| `npm run docs`       | Generate JSDoc HTML → `docs/api/`     |

---

## 📖 API Reference

All functions are exported from `src/utils/helpers.js`.

### `greet(name)` → `string`

Returns `"Hello, <name>!"`. Trims surrounding whitespace.
Throws `TypeError` if `name` is not a string or is blank.

```js
greet('Alice');   // "Hello, Alice!"
greet('  Bob  '); // "Hello, Bob!"
```

### `toTitleCase(str)` → `string`

Capitalises the first letter of every word.
Throws `TypeError` for non-string input.

```js
toTitleCase('hello world'); // "Hello World"
toTitleCase('ALL CAPS');    // "All Caps"
```

### `clamp(value, min, max)` → `number`

Clamps `value` between `min` and `max` (both inclusive).
Throws `TypeError` for non-finite args; `RangeError` if `min > max`.

```js
clamp(5,  1, 10); // 5
clamp(-3, 0, 10); // 0
clamp(15, 0, 10); // 10
```

### `chunk(array, size)` → `Array<Array<*>>`

Splits an array into sub-arrays of up to `size` elements.
Throws `TypeError` for invalid arguments.

```js
chunk([1, 2, 3, 4, 5], 2); // [[1,2],[3,4],[5]]
chunk([], 3);               // []
```

### `deepFreeze(obj)` → `Object`

Recursively freezes `obj` and all nested plain-object properties.
Throws `TypeError` for non-object input.

```js
const cfg = deepFreeze({ db: { port: 5432 } });
cfg.db.port = 9999;
console.log(cfg.db.port); // 5432  (mutation ignored)
```

### `sleep(ms)` → `Promise<void>`

Resolves after `ms` milliseconds.
Throws `TypeError` if `ms` is not a non-negative integer.

```js
await sleep(1000); // pauses for 1 second
```

> 📄 Full parameter tables, throws, and edge-case examples: **[docs/API.md](docs/API.md)**

---

## 💡 Usage Examples

### Paginate a list

```js
const { chunk } = require('./src/utils/helpers');
const items = Array.from({ length: 25 }, (_, i) => `item-${i + 1}`);
const pages = chunk(items, 10);
// pages[0] → ['item-1', ..., 'item-10']
// pages[2] → ['item-21', ..., 'item-25']
```

### Immutable configuration

```js
const { deepFreeze } = require('./src/utils/helpers');
const CONFIG = deepFreeze({
  server: { host: 'localhost', port: 3000 },
  db: { host: 'localhost', port: 5432 }
});
module.exports = CONFIG; // guaranteed immutable across modules
```

### Async rate-limiting

```js
const { sleep, chunk } = require('./src/utils/helpers');
async function fetchWithRateLimit(urls, batchSize = 5, delayMs = 200) {
  const results = [];
  for (const batch of chunk(urls, batchSize)) {
    results.push(...await Promise.all(batch.map(fetch)));
    await sleep(delayMs);
  }
  return results;
}
```

> 📄 More patterns and recipes: **[docs/USAGE.md](docs/USAGE.md)**

---

## 🧪 Testing

Tests use [Jest](https://jestjs.io/) and live under `tests/`:

| Directory            | Purpose                                          |
|----------------------|--------------------------------------------------|
| `tests/unit/`        | Isolated tests for individual functions          |
| `tests/integration/` | End-to-end tests for composed behaviour (future) |

```bash
npm test              # all tests + coverage report
npm run test:watch    # TDD watch mode
```

Coverage is written to `coverage/` (git-ignored). Open `coverage/lcov-report/index.html` for the HTML report.

**Coverage scope:** `src/**/*.js` (excluding `src/index.js` bootstrap).

---

## 📏 Linting

[ESLint](https://eslint.org/) is configured in `.eslintrc.json` (extends `eslint:recommended`):

| Rule                 | Setting            |
|----------------------|--------------------|
| `semi`               | error — always     |
| `quotes`             | error — single     |
| `indent`             | error — 2 spaces   |
| `eol-last`           | error — always     |
| `no-trailing-spaces` | error              |
| `comma-dangle`       | error — never      |
| `no-unused-vars`     | warn (`_` args OK) |
| `no-console`         | off                |

```bash
npm run lint        # report issues
npm run lint:fix    # auto-fix where possible
```

---

## 📚 Documentation

| File | Description |
|------|-------------|
| [docs/API.md](docs/API.md) | Full API reference |
| [docs/USAGE.md](docs/USAGE.md) | Usage examples & recipes |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture & design decisions |
| [CHANGELOG.md](CHANGELOG.md) | Version history |

Generate interactive HTML docs:

```bash
npm run docs    # outputs to docs/api/index.html
```

---

## 🤝 Contributing

1. Fork the repo and create a feature branch: `git checkout -b feature/my-feature`
2. Follow existing code style (ESLint enforces it)
3. Add unit tests for all new helpers
4. Update `docs/API.md` and `docs/USAGE.md`
5. Commit using [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`
6. Push and open a Pull Request

---

## 📋 Changelog

See **[CHANGELOG.md](CHANGELOG.md)** for the full version history.

**v1.1.0** (2026-05-04) — Added `helpers.js` utility module (6 functions), comprehensive test suite, and full documentation.
**v1.0.0** (2026-05-04) — Initial project scaffold.

---

## 📄 License

[ISC](LICENSE) © jay-fibi
