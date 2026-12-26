import test from 'node:test';
import assert from 'node:assert/strict';
import { totalDuration } from '../src/totalDuration.js';
import { VIDEOS } from './fixtures.js';

test('returns 0 for an empty queue', () => {
    assert.equal(totalDuration([]), 0);
});

test('returns the duration of a queue with one video', () => {
  const queue = [VIDEOS.clean_ui];

  assert.equal(totalDuration(queue), 1125);
});
