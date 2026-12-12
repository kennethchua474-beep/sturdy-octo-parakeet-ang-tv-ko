import test from 'node:test';
import assert from 'node:assert/strict';
import { parseVideoId } from '../src/parseVideoId.js';

test('extracts the id from a standard watch URL', () => {
  assert.equal(
    parseVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'dQw4w9WgXcQ'
  );
});
