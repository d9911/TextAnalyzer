# TextAnalyzer

<img src="src/img/icon-192x192.png" alt="TextAnalyzer" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Motion anime.js](https://img.shields.io/badge/Motion-anime.js%205-A6E36E)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

Counts words, characters, and sentences as you type and draws the rhythm of the text.

**Live:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![A sample text grows into bars; a bar selects its word](docs/demo.gif)

## Features

- Counts words, characters with and without spaces, lines, paragraphs, sentences, and average word length as you type.
- Draws the rhythm of the text: a bar for every word, a new colour for every sentence. Pressing a bar selects the word in the text; the chart also works from the keyboard.
- Puts the text into a measuring frame: a tick on the top ruler is one character, and two marks follow the text cursor.
- Processes the text in the browser and does not send it anywhere.
- Shows everything at once when the system asks for reduced motion.

## Run locally

This is a static site made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # domain tests
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
wrangler.jsonc   Cloudflare deployment settings
index.html       markup and metadata
src/             application code
  app/           entry point that connects the features, global styles
  features/
    analyzer/    figures: domain → ui
    rhythm/      word chart: domain → ui
    stage/       rulers around the text
    language/    language menu and translations
    theme/       light, dark and system themes
  shared/        motion, breakpoints
  vendor/        anime.js 5.1.0 (MIT)
  fonts/         Geologica, JetBrains Mono (SIL OFL 1.1)
  img/           icons
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

`docs/archive/` keeps old notes and test pages that the site does not use; it is not published.

## Technologies

HTML, CSS, JavaScript, Canvas API, Web Storage API, and [anime.js](https://animejs.com/).

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
