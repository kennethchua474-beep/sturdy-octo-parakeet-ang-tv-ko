import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration } from '../src/parseDuration.js';

test('converts minutes and seconds to seconds', () => {
  assert.equal(parseDuration('PT14M20S'), 860);
});

test('converts a different minutes and seconds value', () => {
    assert.equal(parseDuration('PT5M30S'), 330);
});

test('converts seconds to seconds', () => {
  assert.equal(parseDuration('PT45S'), 45);
});

test('converts minutes to seconds', () => {
  assert.equal(parseDuration('PT10M'), 600);
});
