const SENTENCE_END = /[.!?]+$/;
const PARAGRAPH_BREAK = /\n\s*\n/;

/** Words in the same sense as the word counter: runs of characters without whitespace. */
export function listWords(text) {
  const words = [];
  let sentence = 0;
  let previousEnd = 0;
  for (const { 0: word, index: start } of text.matchAll(/\S+/g)) {
    const startsParagraph = words.length > 0 && PARAGRAPH_BREAK.test(text.slice(previousEnd, start));
    previousEnd = start + word.length;
    words.push({ word, start, end: previousEnd, sentence, startsParagraph });
    if (SENTENCE_END.test(word)) sentence += 1;
  }
  return words;
}

/** Joins neighbours when there are more words than bars; the longest word stands for its group. */
export function groupWords(words, maxBars) {
  const size = Math.max(1, Math.ceil(words.length / maxBars));
  if (size === 1) return { size, bars: words };
  const bars = [];
  for (let i = 0; i < words.length; i += size) {
    const group = words.slice(i, i + size);
    const longest = group.reduce((a, b) => (b.word.length > a.word.length ? b : a));
    bars.push({ ...longest, startsParagraph: group.some((item) => item.startsParagraph) });
  }
  return { size, bars };
}

/** Positions of the bars in steps; a new paragraph is moved away by an empty place. */
export function placeBars(bars) {
  let place = 0;
  const places = bars.map((bar, i) => {
    if (i > 0) place += bar.startsParagraph ? 2 : 1;
    return place;
  });
  return { places, total: bars.length ? place + 1 : 0 };
}
