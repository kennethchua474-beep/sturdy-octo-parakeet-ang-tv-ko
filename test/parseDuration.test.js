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

test('converts hours, minutes and seconds', () => {
    assert.equal(parseDuration('PT1H2M3S'), 3723);
});

test('converts hours to seconds', () => {
    assert.equal(parseDuration('PT1H'), 3600);
});

test('returns null for an invalid duration', ()=> {
    assert.equal(parseDuration('abc'), null);
});

test('returns null for a duration with no components', () => {
    assert.equal(parseDuration('PT'), null);
});

test('returns 0 for a zero-second duration', () => {
  assert.equal(parseDuration('PT0S'), 0);
});

test('returns null when there is text around the duration', () => {
  assert.equal(parseDuration('xPT10M'), null);
  assert.equal(parseDuration('PT10Mjunk'), null);
});
