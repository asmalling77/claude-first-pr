# string-utils

A tiny collection of string helper functions, used as a practice repo for learning the GitHub PR workflow.

## Functions

- `capitalize(str)` - capitalizes the first letter of a string
- `reverseString(str)` - reverses a string
- `isPalindrome(str)` - checks whether a string reads the same forwards and backwards

## Usage

```js
const { capitalize, reverseString, isPalindrome } = require('./index');

capitalize('hello');      // 'Hello'
reverseString('hello');   // 'olleh'
isPalindrome('racecar');  // true
```

## Tests

```bash
node test/test.js
```
