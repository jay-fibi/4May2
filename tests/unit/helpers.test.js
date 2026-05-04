'use strict';

const {
  greet,
  toTitleCase,
  clamp,
  chunk,
  deepFreeze,
  sleep
} = require('../../src/utils/helpers');

// ─── greet ───────────────────────────────────────────────────────────────────

describe('greet()', () => {
  test('returns a greeting for a simple name', () => {
    expect(greet('World')).toBe('Hello, World!');
  });

  test('trims surrounding whitespace from the name', () => {
    expect(greet('  Alice  ')).toBe('Hello, Alice!');
  });

  test('throws TypeError for a non-string argument', () => {
    expect(() => greet(42)).toThrow(TypeError);
    expect(() => greet(null)).toThrow(TypeError);
    expect(() => greet(undefined)).toThrow(TypeError);
  });

  test('throws TypeError for an empty string', () => {
    expect(() => greet('')).toThrow(TypeError);
    expect(() => greet('   ')).toThrow(TypeError);
  });
});

// ─── toTitleCase ─────────────────────────────────────────────────────────────

describe('toTitleCase()', () => {
  test('capitalises the first letter of every word', () => {
    expect(toTitleCase('hello world')).toBe('Hello World');
  });

  test('handles already-uppercase strings gracefully', () => {
    expect(toTitleCase('THE QUICK BROWN FOX')).toBe('The Quick Brown Fox');
  });

  test('handles a single word', () => {
    expect(toTitleCase('node')).toBe('Node');
  });

  test('returns an empty string unchanged', () => {
    expect(toTitleCase('')).toBe('');
  });

  test('throws TypeError for non-string input', () => {
    expect(() => toTitleCase(123)).toThrow(TypeError);
    expect(() => toTitleCase(null)).toThrow(TypeError);
  });
});

// ─── clamp ───────────────────────────────────────────────────────────────────

describe('clamp()', () => {
  test('returns the value when within range', () => {
    expect(clamp(5, 1, 10)).toBe(5);
  });

  test('returns min when value is below the lower bound', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });

  test('returns max when value is above the upper bound', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });

  test('returns min when value equals min (boundary)', () => {
    expect(clamp(0, 0, 10)).toBe(0);
  });

  test('returns max when value equals max (boundary)', () => {
    expect(clamp(10, 0, 10)).toBe(10);
  });

  test('throws TypeError for non-numeric arguments', () => {
    expect(() => clamp('5', 0, 10)).toThrow(TypeError);
    expect(() => clamp(5, null, 10)).toThrow(TypeError);
  });

  test('throws RangeError when min > max', () => {
    expect(() => clamp(5, 10, 0)).toThrow(RangeError);
  });
});

// ─── chunk ───────────────────────────────────────────────────────────────────

describe('chunk()', () => {
  test('splits an array into equal-sized chunks', () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  test('includes a smaller final chunk when the array does not divide evenly', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('returns a single chunk when size equals array length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  test('returns a single chunk when size exceeds array length', () => {
    expect(chunk([1, 2], 10)).toEqual([[1, 2]]);
  });

  test('returns an empty array for an empty input', () => {
    expect(chunk([], 3)).toEqual([]);
  });

  test('throws TypeError for non-array first argument', () => {
    expect(() => chunk('hello', 2)).toThrow(TypeError);
    expect(() => chunk(null, 2)).toThrow(TypeError);
  });

  test('throws TypeError for invalid size (zero, negative, non-integer)', () => {
    expect(() => chunk([1, 2, 3], 0)).toThrow(TypeError);
    expect(() => chunk([1, 2, 3], -1)).toThrow(TypeError);
    expect(() => chunk([1, 2, 3], 1.5)).toThrow(TypeError);
  });
});

// ─── deepFreeze ──────────────────────────────────────────────────────────────

describe('deepFreeze()', () => {
  test('freezes a shallow object', () => {
    const obj = deepFreeze({ a: 1 });
    expect(Object.isFrozen(obj)).toBe(true);
  });

  test('recursively freezes nested objects', () => {
    const obj = deepFreeze({ outer: { inner: { value: 42 } } });
    expect(Object.isFrozen(obj.outer)).toBe(true);
    expect(Object.isFrozen(obj.outer.inner)).toBe(true);
  });

  test('returns the same object reference', () => {
    const original = { x: 1 };
    const frozen = deepFreeze(original);
    expect(frozen).toBe(original);
  });

  test('throws TypeError for null', () => {
    expect(() => deepFreeze(null)).toThrow(TypeError);
  });

  test('throws TypeError for a primitive', () => {
    expect(() => deepFreeze(42)).toThrow(TypeError);
    expect(() => deepFreeze('string')).toThrow(TypeError);
  });
});

// ─── sleep ───────────────────────────────────────────────────────────────────

describe('sleep()', () => {
  jest.useFakeTimers();

  test('returns a Promise', () => {
    const result = sleep(100);
    expect(result).toBeInstanceOf(Promise);
    jest.runAllTimers();
  });

  test('resolves after the given number of milliseconds', async () => {
    const promise = sleep(500);
    jest.advanceTimersByTime(500);
    await expect(promise).resolves.toBeUndefined();
  });

  test('accepts 0 ms', async () => {
    const promise = sleep(0);
    jest.advanceTimersByTime(0);
    await expect(promise).resolves.toBeUndefined();
  });

  test('throws TypeError for a negative value', () => {
    expect(() => sleep(-1)).toThrow(TypeError);
  });

  test('throws TypeError for a non-integer value', () => {
    expect(() => sleep(1.5)).toThrow(TypeError);
    expect(() => sleep('1000')).toThrow(TypeError);
  });
});
