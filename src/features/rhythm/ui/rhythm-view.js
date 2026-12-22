import { groupWords, listWords, placeBars } from '../domain/words.js';

const MIN_STEP = 3; // px per bar; more words are joined into groups
const MAX_STEP = 14;
const TICK_STEP = 14;
const TALLEST_WORD = 14; // characters; a longer word raises the scale

/** A bar for every word. `morph(bars, draw)` animates `bar.height` to `bar.target`. */
export function createRhythm({ chart, output, note, translate, morph, onPick }) {
  const canvas = chart.querySelector('canvas');
  const context = canvas.getContext('2d');
  let words = [];
  let bars = [];
  let size = 1;
  let step = MAX_STEP;
  let active = -1;
  let width = 0;
  let height = 0;

  function draw() {
    const style = getComputedStyle(chart);
    const color = (name) => style.getPropertyValue(name).trim();
    const ratio = devicePixelRatio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);

    context.fillStyle = color('--tick');
    for (let i = 0; i * TICK_STEP < width; i += 1) context.fillRect(i * TICK_STEP, height - (i % 5 ? 4 : 8), 1, i % 5 ? 4 : 8);

    const colors = [color('--bar'), color('--bar-alt')];
    const barWidth = Math.max(2, step * 0.62);
    bars.forEach((bar, i) => {
      context.fillStyle = i === active ? color('--cursor') : colors[bar.sentence % 2];
      context.fillRect(bar.place * step, height - 14 - bar.height, barWidth, bar.height);
    });
  }

  function describe() {
    const bar = bars[active];
    const text = bar ? translate('rhythm_value').replace('{count}', bar.word.length).replace('{word}', () => bar.word) : '';
    output.textContent = text;
    chart.setAttribute('aria-disabled', String(!bars.length));
    chart.setAttribute('aria-valuemin', bars.length ? 1 : 0);
    chart.setAttribute('aria-valuemax', bars.length);
    chart.setAttribute('aria-valuenow', active + 1);
    chart.setAttribute('aria-valuetext', text || translate(bars.length ? 'rhythm_title' : 'rhythm_empty'));
    note.textContent = translate(!bars.length ? 'rhythm_empty' : size > 1 ? 'rhythm_grouped' : 'rhythm_note').replace('{count}', size);
  }

  function layout() {
    const old = bars;
    const grouped = groupWords(words, Math.max(1, Math.floor(width / MIN_STEP)));
    const { places, total } = placeBars(grouped.bars);
    size = grouped.size;
    step = Math.min(MAX_STEP, width / Math.max(1, total));
    const scale = (height - 18) / grouped.bars.reduce((max, { word }) => Math.max(max, word.length), TALLEST_WORD);
    bars = grouped.bars.map((bar, i) => ({ ...bar, place: places[i], height: old[i]?.height ?? 0, target: Math.max(3, bar.word.length * scale) }));
    if (active >= bars.length) active = -1;
    describe();
    morph(bars, draw);
  }

  function select(index) {
    if (index === active) return;
    active = index;
    describe();
    draw();
  }

  function barAt(clientX) {
    if (!bars.length) return -1;
    const place = (clientX - chart.getBoundingClientRect().left) / step;
    let nearest = 0;
    bars.forEach((bar, i) => {
      if (bar.place <= place) nearest = i;
    });
    return place > bars.at(-1).place + 1 ? -1 : nearest;
  }

  const pick = () => bars[active] && onPick(bars[active]);

  chart.addEventListener('pointermove', (event) => select(barAt(event.clientX)));
  chart.addEventListener('pointerleave', () => document.activeElement !== chart && select(-1));
  chart.addEventListener('click', (event) => {
    select(barAt(event.clientX));
    pick();
  });
  chart.addEventListener('focus', () => active < 0 && bars.length && select(0));
  chart.addEventListener('blur', () => select(-1));
  chart.addEventListener('keydown', (event) => {
    const last = bars.length - 1;
    const moves = {
      ArrowRight: active + 1,
      ArrowUp: active + 1,
      ArrowLeft: active - 1,
      ArrowDown: active - 1,
      PageUp: active + 10,
      PageDown: active - 10,
      Home: 0,
      End: last,
    };
    if (event.key === 'Enter') {
      event.preventDefault();
      pick();
    } else if (event.key in moves && last >= 0) {
      event.preventDefault();
      select(Math.min(last, Math.max(0, moves[event.key])));
    }
  });

  new ResizeObserver(() => {
    width = chart.clientWidth;
    height = chart.clientHeight;
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    layout();
  }).observe(chart);

  return {
    setText(text) {
      words = listWords(text);
      layout();
    },
    refresh() {
      describe();
      draw();
    },
  };
}
