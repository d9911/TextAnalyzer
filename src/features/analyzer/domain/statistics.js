// Counting rules of the analyzer. No browser APIs.

export function countWords(text) {
  if (!text.trim()) return 0;
  const words = text
    .trim()
    .split(/\s+/)
    .filter(word => word.length > 0);
  return words.length;
}

export function countLines(text) {
  if (!text) return 0;
  const lines = text.split('\n');
  return lines.length;
}

export function countParagraphs(text) {
  if (!text.trim()) return 0;
  const paragraphs = text.split(/\n\s*\n/).filter(para => para.trim().length > 0);
  return paragraphs.length;
}

export function countSentences(text) {
  if (!text.trim()) return 0;
  // Split by sentence endings (., !, ?) followed by space or end of string
  const sentences = text.split(/[.!?]+(?=\s|$)/).filter(sentence => sentence.trim().length > 0);
  return sentences.length;
}

export function calculateAverageWordLength(text) {
  if (!text.trim()) return 0;
  const words = text
    .trim()
    .split(/\s+/)
    .filter(word => word.length > 0);
  if (words.length === 0) return 0;

  const totalLength = words.reduce((sum, word) => sum + word.length, 0);
  const average = totalLength / words.length;
  return Math.round(average * 10) / 10; // Round to 1 decimal place
}

/** All figures of a text. */
export function getStatistics(text) {
  return {
    wordCount: countWords(text),
    charCountWithSpaces: text.length,
    charCountWithoutSpaces: text.replace(/\s/g, '').length,
    lineCount: countLines(text),
    paragraphCount: countParagraphs(text),
    sentenceCount: countSentences(text),
    avgWordLength: calculateAverageWordLength(text),
  };
}
