const assert = require('assert');
const { capitalize, reverseString, isPalindrome } = require('../index');

assert.strictEqual(capitalize('hello'), 'Hello');
assert.strictEqual(capitalize(''), '');
console.log('capitalize: ok');

assert.strictEqual(reverseString('hello'), 'olleh');
assert.strictEqual(reverseString(''), '');
console.log('reverseString: ok');

assert.strictEqual(isPalindrome('racecar'), true);
assert.strictEqual(isPalindrome('hello'), false);
assert.strictEqual(isPalindrome('A man, a plan, a canal: Panama'), true);
console.log('isPalindrome: ok');

console.log('All tests passed.');
