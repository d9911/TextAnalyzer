# Design: a measuring lab for text

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://analyzer.d9911.org/

## Idea

The object of the page stands in a measuring frame on a dark bench. Every mark around it measures something: a tick on the top ruler is one character, a tick on the left ruler is one line, a bar in the chart is one word. The background is measured too: it is made of the letters of the text itself. If a line measures nothing, remove it.

## Tokens

```css
:root {
  --bg: #0b0c0f;
  --panel: #111318;
  --panel-raised: #191c23;
  --line: #2b2f38;
  --control-line: #6b7280;
  --ink: #ecebe6;
  --muted: #a0a5b0;
  --accent: #a6e36e;
  --accent-ink: #10180a;
  --accent-soft: rgb(166 227 110 / 0.1);
  --tick: #565c69;
  --bar: #a6e36e;
  --bar-alt: #55a88b;
  --cursor: #ffffff;
  --letters: 1.5;
  color-scheme: dark;
}

:root[data-theme='light'] {
  --bg: #eef0ea;
  --panel: #fafbf8;
  --panel-raised: #ffffff;
  --line: #cdd2c5;
  --control-line: #757d6b;
  --ink: #15180f;
  --muted: #555c4c;
  --accent: #356c0c;
  --accent-ink: #ffffff;
  --accent-soft: rgb(53 108 12 / 0.09);
  --tick: #99a18e;
  --bar: #4b8a17;
  --bar-alt: #1f7f78;
  --cursor: #15180f;
  --letters: 1.15;
  color-scheme: light;
}
```

The accent belongs to the frame, the main figure, the chart and one main button. `--cursor` marks what is selected or focused.

## Typography

- Geologica for the interface, JetBrains Mono for the measured text and all figures. Both are SIL OFL and cover Latin and Cyrillic; host them with the project.
- Title `clamp(2.1rem, 3.3vw, 2.9rem)`, weight 550, tracking -0.025em, line height 1.08.
- Main figure `clamp(3rem, 5.5vw, 4.75rem)`, weight 300, in the accent colour. Other figures 1.2rem.
- Body 1rem, labels 0.9375rem. Sentence case, no uppercase labels.

## Layout

- Up to 1360px wide. Three columns: title and actions, the stage, the figures. The chart runs under all three.
- Below 1100px the title goes on top. Below 720px there is one column: title, stage, chart, figures.
- Figures are a list with hairlines, not cards. Only the stage is a panel: radius 20px, 1.5px accent outline, a faint accent glow inside.
- Footer: links in a row, then years on the left, the project icon in the centre, the author on the right.

## Components

- Rulers: `repeating-linear-gradient` with a step of `1ch` and of the line height, a longer tick and a number every 10 characters. Two marks in `--cursor` follow the text cursor.
- Chart: 14px per bar at most, narrower when there are many; two colours alternate by sentence; an empty place separates paragraphs. It works as a slider from the keyboard.
- Buttons: 44px high, fully round, 1px outline; one of them is filled.

## Background

A WebGL shader without libraries, fixed behind the page. A grid of 16 × 28px cells holds the text of the user, one JetBrains Mono character of 17px in a cell; a space is an empty cell and the text repeats until the window is full. `--bar` and `--bar-alt` alternate by sentence, a frequent letter is brighter than a rare one. `--letters` is the strength of the whole field.

- Two slow crossing waves light the letters: opacity about 5–10% at rest and up to 44% on a crest, times `--letters`.
- Typing sends a circle from the text cursor at 520px per second; it fades in 2.2s.
- Under every block of content the letters drop to 11% of their strength and come back over 64px.
- At most 24 frames per second, fewer pixels on a slow device, a stop in a hidden tab. A still picture with reduced motion; hidden in forced colours, with more contrast and in print.

## Motion (anime.js v4 or later)

- Once on load: the frame draws itself in 1.1s and the letters of the title rise with an 18ms stagger.
- After an action: bars grow with a small overshoot, big changes of a figure run for 0.7s.
- Only the background moves by itself. The finished state is in the HTML, so with `prefers-reduced-motion` or without the library everything is in place at once.

## Accessibility

- Text contrast of at least 4.5:1, controls 3:1, targets 44px, visible focus.
- Rulers are hidden from assistive technology; a summary is announced a second after typing stops.
- In forced colours the canvas uses system colours.
