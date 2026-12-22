import assert from 'node:assert/strict';
import test from 'node:test';
import { groupWords, listWords, placeBars } from './words.js';

test('finds words with their place in the text and their sentence', () => {
  const words = listWords('One two. Три?\n\nEnd');
  assert.deepEqual(
    words.map(({ word, sentence, startsParagraph }) => [word, sentence, startsParagraph]),
    [['One', 0, false], ['two.', 0, false], ['Три?', 1, false], ['End', 2, true]],
  );
  assert.equal('One two. Три?\n\nEnd'.slice(words[2].start, words[2].end), 'Три?');
  assert.deepEqual(listWords(' \n '), []);
});

test('keeps the longest word of a group when there are too many bars', () => {
  const { size, bars } = groupWords(listWords('a bbb cc dddd e'), 3);
  assert.equal(size, 2);
  assert.deepEqual(bars.map((bar) => bar.word), ['bbb', 'dddd', 'e']);
});

test('leaves an empty place before a paragraph', () => {
  assert.deepEqual(placeBars(listWords('a b\n\nc')), { places: [0, 1, 3], total: 4 });
  assert.deepEqual(placeBars([]), { places: [], total: 0 });
});
