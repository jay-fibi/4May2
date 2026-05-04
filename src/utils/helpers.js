'use strict';

/**
 * @file helpers.js
 * @description Shared utility functions for the 4May2 application.
 * @module utils/helpers
 */

/**
 * Generates a personalised greeting message.
 *
 * @param {string} name - The name of the person to greet.
 * @returns {string} A greeting string in the form `"Hello, <name>!"`.
 * @throws {TypeError} If `name` is not a non-empty string.
 *
 * @example
 * const { greet } = require('./utils/helpers');
 * console.log(greet('Alice')); // "Hello, Alice!"
 */
function greet(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new TypeError('greet() requires a non-empty string argument.');
  }
  return `Hello, ${name.trim()}!`;
}

/**
 * Capitalises the first letter of every word in a string
 * (title-case transformation).
 *
 * @param {string} str - The input string.
 * @returns {string} The title-cased version of `str`.
 * @throws {TypeError} If `str` is not a string.
 *
 * @example
 * toTitleCase('hello world'); // "Hello World"
 * toTitleCase('the quick brown fox'); // "The Quick Brown Fox"
 */
function toTitleCase(str) {
  if (typeof str !== 'string') {
    throw new TypeError('toTitleCase() requires a string argument.');
  }
  return str.replace(/\w\S*/g, (word) =>
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );
}

/**
 * Clamps a numeric value between an inclusive minimum and maximum.
 *
 * @param {number} value - The number to clamp.
 * @param {number} min   - The lower bound (inclusive).
 * @param {number} max   - The upper bound (inclusive).
 * @returns {number} The clamped value.
 * @throws {TypeError}  If any argument is not a finite number.
 * @throws {RangeError} If `min` is greater than `max`.
 *
 * @example
 * clamp(5, 1, 10);  // 5
 * clamp(-3, 0, 10); // 0
 * clamp(15, 0, 10); // 10
 */
function clamp(value, min, max) {
  if (![value, min, max].every((n) => typeof n === 'number' && isFinite(n))) {
    throw new TypeError('clamp() requires three finite number arguments.');
  }
  if (min > max) {
    throw new RangeError('clamp() requires min to be less than or equal to max.');
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Chunks an array into smaller arrays of the specified size.
 *
 * @param {Array<*>} array - The source array.
 * @param {number}   size  - The desired chunk size (must be a positive integer).
 * @returns {Array<Array<*>>} A new array of chunks.
 * @throws {TypeError}  If `array` is not an Array or `size` is not a positive integer.
 *
 * @example
 * chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
 * chunk(['a', 'b', 'c'], 1); // [['a'], ['b'], ['c']]
 */
function chunk(array, size) {
  if (!Array.isArray(array)) {
    throw new TypeError('chunk() requires an Array as the first argument.');
  }
  if (!Number.isInteger(size) || size < 1) {
    throw new TypeError('chunk() requires a positive integer as the second argument.');
  }
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * Deep-freezes an object so that it and all of its nested properties
 * become immutable.
 *
 * @param {Object} obj - The object to freeze.
 * @returns {Object} The same object, now deeply frozen.
 * @throws {TypeError} If `obj` is not a plain object.
 *
 * @example
 * const config = deepFreeze({ db: { host: 'localhost', port: 5432 } });
 * config.db.port = 9999; // silently ignored in non-strict mode
 * console.log(config.db.port); // 5432
 */
function deepFreeze(obj) {
  if (obj === null || typeof obj !== 'object') {
    throw new TypeError('deepFreeze() requires a non-null object argument.');
  }
  Object.getOwnPropertyNames(obj).forEach((name) => {
    const value = obj[name];
    if (value !== null && typeof value === 'object') {
      deepFreeze(value);
    }
  });
  return Object.freeze(obj);
}

/**
 * Returns a promise that resolves after the specified number of milliseconds.
 * Useful for introducing deliberate delays in async workflows.
 *
 * @param {number} ms - Duration in milliseconds (must be a non-negative integer).
 * @returns {Promise<void>} A promise that resolves after `ms` milliseconds.
 * @throws {TypeError} If `ms` is not a non-negative integer.
 *
 * @example
 * async function demo() {
 *   console.log('start');
 *   await sleep(1000);
 *   console.log('end – 1 second later');
 * }
 */
function sleep(ms) {
  if (!Number.isInteger(ms) || ms < 0) {
    throw new TypeError('sleep() requires a non-negative integer argument (milliseconds).');
  }
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { greet, toTitleCase, clamp, chunk, deepFreeze, sleep };
