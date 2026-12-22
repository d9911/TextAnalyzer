import assert from 'node:assert/strict';
import test from 'node:test';
import { getStatistics } from './statistics.js';

test('counts an ordinary text', () => {
  assert.deepEqual(getStatistics('One two. Три?\n\nEnd'), {
    wordCount: 4,
    charCountWithSpaces: 18,
    charCountWithoutSpaces: 14,
    lineCount: 3,
    paragraphCount: 2,
    sentenceCount: 3,
    avgWordLength: 3.5,
  });
});

test('an empty text has only zeros', () => {
  assert.ok(Object.values(getStatistics('')).every((value) => value === 0));
});
