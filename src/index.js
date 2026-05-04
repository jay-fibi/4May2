'use strict';

/**
 * @file index.js
 * @description Main entry point for the 4May2 application.
 */

const { greet } = require('./utils/helpers');

function main() {
  const message = greet('World');
  console.log(message);
}

main();
