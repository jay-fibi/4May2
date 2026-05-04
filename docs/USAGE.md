# Usage Examples

> Practical recipes and patterns for the **4May2** utility library.

---

## Quick Start

```js
const {
  greet,
  toTitleCase,
  clamp,
  chunk,
  deepFreeze,
  sleep
} = require('./src/utils/helpers');
```

---

## 1 — Greeting users

```js
const { greet } = require('./src/utils/helpers');

// Basic usage
console.log(greet('Alice'));  // "Hello, Alice!"
console.log(greet('World'));  // "Hello, World!"

// Whitespace is trimmed automatically
console.log(greet('  Bob  ')); // "Hello, Bob!"

// Graceful error handling
try {
  greet('');
} catch (err) {
  console.error(err.message);
  // "greet() requires a non-empty string argument."
}
```

---

## 2 — Formatting strings with toTitleCase

```js
const { toTitleCase } = require('./src/utils/helpers');

// Normalise display names
const rawName = 'john doe smith';
console.log(toTitleCase(rawName)); // "John Doe Smith"

// Fix accidentally-shouted headings
const heading = 'GETTING STARTED WITH NODE.JS';
console.log(toTitleCase(heading)); // "Getting Started With Node.js"

// Useful inside a map
const tags = ['javascript', 'node.js', 'express'];
const displayTags = tags.map(toTitleCase);
// ["Javascript", "Node.js", "Express"]
```

---

## 3 — Clamping numbers

```js
const { clamp } = require('./src/utils/helpers');

// Keep a user-supplied volume between 0 and 100
function setVolume(requested) {
  return clamp(requested, 0, 100);
}

console.log(setVolume(75));   // 75
console.log(setVolume(-10));  // 0
console.log(setVolume(120));  // 100

// Keep an opacity between 0.0 and 1.0
function normaliseOpacity(val) {
  return clamp(val, 0, 1);
}

console.log(normaliseOpacity(0.5));  // 0.5
console.log(normaliseOpacity(2.3));  // 1
```

---

## 4 — Chunking arrays

```js
const { chunk } = require('./src/utils/helpers');

// Paginate a list of items (10 per page)
const items = Array.from({ length: 25 }, (_, i) => `item-${i + 1}`);
const pages = chunk(items, 10);
console.log(pages.length);   // 3
console.log(pages[0]);       // ['item-1', ..., 'item-10']
console.log(pages[2]);       // ['item-21', ..., 'item-25']

// Process records in batches
async function processBatches(records, batchSize) {
  for (const batch of chunk(records, batchSize)) {
    await Promise.all(batch.map(processRecord));
  }
}
```

---

## 5 — Immutable configuration with deepFreeze

```js
const { deepFreeze } = require('./src/utils/helpers');

const CONFIG = deepFreeze({
  server: {
    host: 'localhost',
    port: 3000
  },
  db: {
    host: 'localhost',
    port: 5432,
    name: 'mydb'
  }
});

// Mutations are silently ignored (non-strict mode) or throw in strict mode
CONFIG.server.port = 9999;
console.log(CONFIG.server.port); // 3000

// Safe to share across modules — guaranteed immutable
module.exports = CONFIG;
```

---

## 6 — Async delays with sleep

```js
const { sleep } = require('./src/utils/helpers');

// Simple polling loop
async function pollUntilReady(checkFn, intervalMs = 500, maxAttempts = 10) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (await checkFn()) return true;
    await sleep(intervalMs);
  }
  return false;
}

// Rate-limiting API calls
async function fetchWithRateLimit(urls, delayMs = 200) {
  const results = [];
  for (const url of urls) {
    results.push(await fetch(url));
    await sleep(delayMs);
  }
  return results;
}
```

---

## 7 — Combining utilities

```js
const { greet, toTitleCase, chunk, sleep } = require('./src/utils/helpers');

async function announceUsers(rawNames) {
  // Normalise names and create batches of 3
  const names = rawNames.map(toTitleCase);
  const batches = chunk(names, 3);

  for (const batch of batches) {
    for (const name of batch) {
      console.log(greet(name));
    }
    // Pause between batches to simulate rate-limiting
    await sleep(1000);
  }
}

announceUsers([
  'alice johnson', 'bob smith', 'carol white',
  'dave brown', 'eve davis'
]);
// Hello, Alice Johnson!
// Hello, Bob Smith!
// Hello, Carol White!
// (1 second pause)
// Hello, Dave Brown!
// Hello, Eve Davis!
```

---

## Error Handling Pattern

Every utility in this library throws a descriptive built-in error (`TypeError` or `RangeError`) for invalid inputs. A consistent wrapper pattern for production code:

```js
const { clamp } = require('./src/utils/helpers');

function safeClamp(value, min, max, fallback = 0) {
  try {
    return clamp(value, min, max);
  } catch (err) {
    console.warn(`clamp() failed: ${err.message}. Returning fallback: ${fallback}`);
    return fallback;
  }
}
```

---

## Running the Application

```bash
# Run once
npm start

# Run with auto-reload on file changes (requires nodemon)
npm run dev
```

The `main()` function in `src/index.js` is the default entry point and prints:

```
Hello, World!
```
