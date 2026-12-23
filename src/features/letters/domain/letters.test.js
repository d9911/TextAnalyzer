import assert from 'node:assert/strict';
import test from 'node:test';
import { EMPTY, fillCells } from './letters.js';

const line = (cells) => cells.map(({ character }) => character || '_').join('');

test('the text repeats with a gap until the cells are full', () => {
  assert.equal(line(fillCells(' ab \n\n c', 9)), 'ab_c_ab_c');
  assert.deepEqual(fillCells('  ', 5), []);
});

test('a frequent letter gets more than a rare one, whatever its case', () => {
  const [big, small, rare, gap] = fillCells('Aab', 4);
  assert.equal(big.frequency, 1);
  assert.equal(small.frequency, 1);
  assert.equal(rare.frequency, 0.5);
  assert.deepEqual([gap.character, gap.frequency], [EMPTY, 0]);
});

test('a point inside a word does not end the sentence', () => {
  assert.deepEqual(
    fillCells('a.b. c', 6).map(({ sentence }) => sentence),
    [0, 0, 0, 0, 1, 1],
  );
});

test('a long text is cut, and an emoji stays one character', () => {
  assert.equal(fillCells('x'.repeat(1e6), 100).length, 100);
  assert.equal(line(fillCells('🙂🙂🙂', 3)), '🙂🙂🙂');
});
