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

test('returns the total duration of several videos', () => {
  const tonight_wind_down = [
    VIDEOS.clean_ui,
    VIDEOS.cooking,
    VIDEOS.sketching,
  ];

  assert.equal(totalDuration(tonight_wind_down), 2700);
});
