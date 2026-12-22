// All motion of the page. The finished state is in the HTML, so without this module nothing is missing.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const COUNT_FROM = 5; // a smaller change is shown at once

let anime;

export async function loadMotion() {
  if (reduced.matches) return;
  try {
    anime = await import('../vendor/anime.esm.min.js');
  } catch (error) {
    console.error('Motion is off:', error);
  }
}

const isOn = () => anime && !reduced.matches && !document.hidden;

/** Draws the frame around the text and raises the letters of the title. Runs once. */
export function playIntro({ frame, title }) {
  if (!isOn()) return;
  const { animate, stagger } = anime;
  frame.setAttribute('pathLength', 1);
  frame.style.strokeDasharray = 1;
  animate(frame, {
    strokeDashoffset: [1, 0],
    duration: 1100,
    ease: 'inOutQuart',
    onComplete: () => {
      frame.removeAttribute('pathLength');
      frame.removeAttribute('style');
    },
  });

  const text = title.textContent;
  const letters = [];
  title.setAttribute('aria-label', text);
  title.replaceChildren(
    ...text.split(/(\s+)/).map((part) => {
      if (!part.trim()) return ' ';
      const word = document.createElement('span');
      word.append(
        ...[...part].map((letter) => {
          const span = document.createElement('span');
          span.textContent = letter;
          letters.push(span);
          return span;
        }),
      );
      return word;
    }),
  );
  const restore = () => {
    title.removeAttribute('aria-label');
    if (letters[0].isConnected) title.textContent = text;
  };
  animate(letters, { y: ['0.5em', 0], opacity: [0, 1], duration: 500, delay: stagger(18), ease: 'outExpo', onComplete: restore });
}

let bars;

/** Moves `height` of every bar to its `target`. New bars grow one after another. */
export function morph(items, draw) {
  bars?.cancel();
  const moving = items.filter((item) => Math.abs(item.height - item.target) > 0.5);
  if (!isOn() || !moving.length) {
    for (const item of items) item.height = item.target;
    draw();
    return;
  }
  bars = anime.animate(moving, {
    height: (item) => item.target,
    duration: 650,
    delay: moving.length > 3 ? anime.stagger(Math.min(12, 500 / moving.length)) : 0,
    ease: 'outBack(1.4)',
    onUpdate: draw,
    onComplete: draw,
  });
}

const counters = new WeakMap();

/** Runs a figure from its old value to the new one after a paste or a sample text. */
export function count(element, from, to) {
  counters.get(element)?.cancel();
  if (!isOn() || Math.abs(to - from) < COUNT_FROM) {
    element.textContent = to;
    return;
  }
  const state = { value: from };
  const show = () => {
    element.textContent = Math.round(state.value);
  };
  show();
  counters.set(element, anime.animate(state, { value: to, duration: 700, ease: 'outExpo', onUpdate: show, onComplete: show }));
}
