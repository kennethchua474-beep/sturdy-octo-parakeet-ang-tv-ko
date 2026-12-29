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

test('returns the total duration when all durations are known', () => {
  const queue = [
    { duration: 600 },
    { duration: 300 },
  ];

  assert.equal(totalDuration(queue), 900);
});

test('returns null when at least one duration is unknown', () => {
  const queue = [
    { duration: 600 },
    { duration: null },
  ];

  assert.equal(totalDuration(queue), null);
});

test('returns 0 for a queue containing a zero-second video', () => {
  const queue = [
    { duration: 0 },
  ];

  assert.equal(totalDuration(queue), 0);
});

test('returns null when a video has no duration property', () => {
  const queue = [
    { duration: 600 },
    {},
  ];

  assert.equal(totalDuration(queue), null);
});

test('returns null when a video has a string duration', () => {
    const queue = [
        {duration:600},
        {duration:'300'},
    ];

    assert.equal(totalDuration(queue), null);
});
