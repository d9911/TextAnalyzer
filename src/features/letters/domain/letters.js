// What stands in the cells of the background. No browser APIs.

const SENTENCE_END = /[.!?]/;

/** A space in the text is an empty cell. */
export const EMPTY = '';

/** Share of every character relative to the most frequent one, 0–1. Capital and small letters count together. */
export function measureFrequency(characters) {
  const counts = new Map();
  for (const character of characters) {
    const key = character.toLowerCase();
    if (character !== EMPTY) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const most = Math.max(...counts.values(), 1);
  return (character) => (counts.get(character.toLowerCase()) ?? 0) / most;
}

/** Fills the cells with the text, one character each, and repeats it until no cell is left. */
export function fillCells(text, count) {
  // Two UTF-16 units make one character at most, so a huge text is cut before the slow part.
  const characters = [...text.trim().slice(0, count * 2).replace(/\s+/g, ' ')].slice(0, count).map((c) => (c === ' ' ? EMPTY : c));
  if (!characters.length) return [];
  if (characters.length < count) characters.push(EMPTY);
  const frequency = measureFrequency(characters);

  let sentence = 0;
  const source = characters.map((character, i) => {
    const cell = { character, sentence, frequency: frequency(character) };
    if (SENTENCE_END.test(character) && characters[i + 1] === EMPTY) sentence += 1;
    return cell;
  });
  return Array.from({ length: count }, (_, i) => source[i % source.length]);
}
