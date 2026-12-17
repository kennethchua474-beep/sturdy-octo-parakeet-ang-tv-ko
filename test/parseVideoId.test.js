import test from 'node:test';
import assert from 'node:assert/strict';
import { parseVideoId } from '../src/parseVideoId.js';

test('extracts the id from a standard watch URL', () => {
  assert.equal(
    parseVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'dQw4w9WgXcQ',
  );
});

test('extracts the id from a short youtu.be URL', () => {
  assert.equal(parseVideoId('https://youtu.be/9bZkp7q19f0'), '9bZkp7q19f0');
});

test('returns null when the input is not a URL', () => {
  assert.equal(parseVideoId('not a link'), null);
});

test('returns null for a non-YouTube host', () => {
  assert.equal(parseVideoId('https://example.com/watch?v=dQw4w9WgXcQ'), null);
});

test('accepts youtube.com and m.youtube.com hosts', () => {
  assert.equal(
    parseVideoId('https://youtube.com/watch?v=dQw4w9WgXcQ'),
    'dQw4w9WgXcQ',
  );
  assert.equal(
    parseVideoId('https://m.youtube.com/watch?v=dQw4w9WgXcQ'),
    'dQw4w9WgXcQ',
  );
});

test('rejects lookalike hosts', () => {
  assert.equal(
    parseVideoId('https://notyoutube.com/watch?v=dQw4w9WgXcQ'),
    null,
  );
  assert.equal(
    parseVideoId('https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ'),
    null,
  );
});

test('extracts the id from a shorts URL', () => {
  assert.equal(
    parseVideoId('https://www.youtube.com/shorts/aqz-KE-bpKQ'),
    'aqz-KE-bpKQ',
  );
});

test('returns null when a youtu.be URL has no video ID', () => {
  assert.equal(parseVideoId('https://youtu.be/'), null);
});

test('returns null when a YouTube Shorts URL has no video ID', () => {
  assert.equal(parseVideoId('https://www.youtube.com/shorts/'), null);
});

test('returns null when a YouTube watch URL has no v parameter', () => {
  assert.equal(parseVideoId('https://www.youtube.com/watch'), null);
});

test('returns null when a YouTube watch URL has an empty v parameter', () => {
  assert.equal(parseVideoId('https://www.youtube.com/watch?v='), null);
});

test('extracts the ID from a watch URL with extra parameters', () => {
  assert.equal(
    parseVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30s'),
    'dQw4w9WgXcQ',
  );
});

test('extracts the ID from a youtu.be URL with a timestamp', () => {
  assert.equal(
    parseVideoId('https://youtu.be/9bZkp7q19f0?t=30'),
    '9bZkp7q19f0',
  );
});

test('returns null when the id is not a valid video id', () => {
  assert.equal(parseVideoId('https://www.youtube.com/watch?v=abc'), null);
  assert.equal(
    parseVideoId('https://www.youtube.com/watch?v=hello%20world'),
    null,
  );
});
