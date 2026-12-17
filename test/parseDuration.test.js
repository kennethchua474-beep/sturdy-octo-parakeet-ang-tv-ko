import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration } from '../src/parseDuration.js';

test('converts minutes and seconds to seconds', () => {
  assert.equal(parseDuration('PT14M20S'), 860);
});
