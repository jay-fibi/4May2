# API Reference

> Complete API documentation for the **4May2** utility library.
> All public functions are exported from `src/utils/helpers.js`.

---

## Table of Contents

- [greet(name)](#greetname)
- [toTitleCase(str)](#totitlecasestr)
- [clamp(value, min, max)](#clampvalue-min-max)
- [chunk(array, size)](#chunkarray-size)
- [deepFreeze(obj)](#deepfreezeobj)
- [sleep(ms)](#sleepms)

---

## `greet(name)`

Generates a personalised greeting message.

**Parameters**

| Name   | Type     | Description                      |
|--------|----------|----------------------------------|
| `name` | `string` | The name of the person to greet. |

**Returns** `string` — `"Hello, <name>!"`. Surrounding whitespace is trimmed.

**Throws** `TypeError` if `name` is not a string or is blank/whitespace.

```js
greet('World');    // "Hello, World!"
greet('  Alice '); // "Hello, Alice!"
greet('');         // throws TypeError
```

---

## `toTitleCase(str)`

Capitalises the first letter of every word (title-case).

**Parameters**

| Name  | Type     | Description       |
|-------|----------|-------------------|
| `str` | `string` | The input string. |

**Returns** `string` — Title-cased version of `str`.

**Throws** `TypeError` if `str` is not a string.

```js
toTitleCase('hello world');         // "Hello World"
toTitleCase('the quick brown fox'); // "The Quick Brown Fox"
toTitleCase('ALL CAPS');            // "All Caps"
```

---

## `clamp(value, min, max)`

Clamps a number between an inclusive minimum and maximum.

**Parameters**

| Name    | Type     | Description                  |
|---------|----------|------------------------------|
| `value` | `number` | The number to clamp.         |
| `min`   | `number` | The lower bound (inclusive). |
| `max`   | `number` | The upper bound (inclusive). |

**Returns** `number` — `min` if below range, `max` if above, `value` otherwise.

**Throws** `TypeError` for non-finite args; `RangeError` if `min > max`.

```js
clamp(5, 1, 10);   // 5
clamp(-3, 0, 10);  // 0
clamp(15, 0, 10);  // 10
```

---

## `chunk(array, size)`

Splits an array into sub-arrays of the given size.

**Parameters**

| Name    | Type       | Description                             |
|---------|------------|-----------------------------------------|
| `array` | `Array<*>` | The source array to split.              |
| `size`  | `number`   | Max chunk length (positive integer ≥ 1) |

**Returns** `Array<Array<*>>` — New array of chunks; last chunk may be smaller.

**Throws** `TypeError` if `array` is not an Array or `size` is not a positive integer.

```js
chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
chunk(['a', 'b', 'c'], 1); // [['a'], ['b'], ['c']]
chunk([], 3);               // []
```

---

## `deepFreeze(obj)`

Recursively freezes an object and all nested plain-object properties.

**Parameters**

| Name  | Type     | Description                |
|-------|----------|----------------------------|
| `obj` | `Object` | The object to deep-freeze. |

**Returns** `Object` — The same reference, now deeply frozen.

**Throws** `TypeError` if `obj` is `null` or not an object.

```js
const config = deepFreeze({ db: { port: 5432 } });
config.db.port = 9999;       // silently ignored (non-strict)
console.log(config.db.port); // 5432
```

---

## `sleep(ms)`

Returns a `Promise` that resolves after `ms` milliseconds.

**Parameters**

| Name | Type     | Description                                      |
|------|----------|--------------------------------------------------|
| `ms` | `number` | Duration in milliseconds (non-negative integer). |

**Returns** `Promise<void>` — Resolves with `undefined`.

**Throws** `TypeError` if `ms` is not a non-negative integer.

```js
async function demo() {
  console.log('start');
  await sleep(1000); // 1-second pause
  console.log('end');
}
```

---

## Module Import

```js
// Named imports (recommended)
const { greet, toTitleCase, clamp, chunk, deepFreeze, sleep } =
  require('./src/utils/helpers');

// Whole module
const helpers = require('./src/utils/helpers');
helpers.greet('Node.js'); // "Hello, Node.js!"
```
