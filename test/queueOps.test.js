import test from 'node:test';
import assert from 'node:assert/strict';
import { moveUp } from '../src/queueOps.js';

test('move an item up one position', () => {
    assert.deepEqual(moveUp(['a', 'b', 'c'], 1), ['b', 'a', 'c']);
});
