// The order matters: language, theme and breakpoints start before the page that uses them.
import { i18nManager } from '../features/language/index.js';
import '../features/theme/index.js';
import '../shared/responsive.js';
import './layout-template.js';
import { TextAnalyzer } from '../features/analyzer/index.js';
import { createDesignPrompt } from '../features/design-prompt/index.js';
import { createLetterField } from '../features/letters/index.js';
import { createRhythm } from '../features/rhythm/index.js';
import { createStage } from '../features/stage/index.js';
import { count, loadMotion, morph, playIntro } from '../shared/motion.js';

// Features do not import each other; this file is the only place where they meet.
const ANNOUNCE_DELAY_MS = 1000;
const FIGURES = ['wordCount', 'charCountWithSpaces', 'charCountWithoutSpaces', 'lineCount', 'paragraphCount', 'sentenceCount'];

const byId = (id) => document.getElementById(id);
const translate = (key) => i18nManager.getTranslation(key);
const textarea = byId('textInput');
const summary = byId('summary');
const clearButton = byId('clear-text');

const stage = createStage({ stage: document.querySelector('.stage'), textarea });
const letters = createLetterField({
  quiet: document.querySelectorAll('.logo, .nav-controls, .intro, .stage, .readout, .rhythm, .footer-links, .footer-bottom'),
});
textarea.addEventListener('input', () => letters.ping(stage.cursorPoint()));

const rhythm = createRhythm({
  chart: byId('rhythm-chart'),
  output: byId('rhythm-word'),
  note: byId('rhythm-note'),
  translate,
  morph,
  onPick({ start, end }) {
    textarea.focus();
    textarea.setSelectionRange(start, end);
  },
});

let previous = {};
let announceTimer;

document.addEventListener('textAnalyzed', ({ detail }) => {
  rhythm.setText(textarea.value);
  letters.setText(textarea.value);
  clearButton.disabled = !textarea.value;
  for (const id of FIGURES) {
    if (detail[id] !== previous[id]) count(byId(id), previous[id] ?? 0, detail[id]);
  }
  clearTimeout(announceTimer);
  if (previous.wordCount !== undefined) {
    announceTimer = setTimeout(() => {
      summary.textContent = `${translate('word_count')}: ${detail.wordCount}. ${translate('char_count_with_spaces')}: ${detail.charCountWithSpaces}.`;
    }, ANNOUNCE_DELAY_MS);
  }
  previous = detail;
});

/** Replaces the text the way typing does, so the browser's Undo brings the old text back. */
function replaceText(text) {
  textarea.focus({ preventScroll: true });
  textarea.select();
  if (!document.execCommand(text ? 'insertText' : 'delete', false, text)) textAnalyzer.setText(text);
  textarea.setSelectionRange(0, 0);
  textarea.scrollTop = 0;
}

byId('sample-text').addEventListener('click', () => replaceText(translate('sample_text')));
clearButton.addEventListener('click', () => replaceText(''));

document.addEventListener('languageChanged', () => rhythm.refresh());
document.addEventListener('themeChanged', () => {
  rhythm.refresh();
  letters.refresh();
});
matchMedia('(forced-colors: active)').addEventListener('change', () => rhythm.refresh());

createDesignPrompt({ translate });

await i18nManager.ready;
const textAnalyzer = new TextAnalyzer();
window.textAnalyzer = textAnalyzer;

await loadMotion();
playIntro({ frame: document.querySelector('.stage__frame rect'), title: document.querySelector('.intro h1') });
