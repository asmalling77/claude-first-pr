const assert = require('assert');
const { capitalize, reverseString } = require('../index');

assert.strictEqual(capitalize('hello'), 'Hello');
assert.strictEqual(capitalize(''), '');
console.log('capitalize: ok');

assert.strictEqual(reverseString('hello'), 'olleh');
assert.strictEqual(reverseString(''), '');
console.log('reverseString: ok');

console.log('All tests passed.');
