# TextAnalyzer

<img src="src/img/icon-192x192.png" alt="TextAnalyzer icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

TextAnalyzer is a browser-based text counter that updates its displayed statistics as text is entered.

**Live:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![TextAnalyzer interface](docs/screenshot.png)

## Confirmed features

- Updates on input, paste, and keyup events.
- Counts words; characters with and without whitespace; lines; paragraphs; sentences; and average word length.
- Uses an accessible live region for the primary statistics.
- Processes the entered text in browser JavaScript.

## Local start

Translations are loaded with `fetch`, so serve the repository over HTTP:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Structure

- `index.html` contains the application and its semantic interface.
- `src/script/analyzer/` calculates and displays text statistics.
- `src/script/core/` and `src/script/template/` manage localization, themes, responsive behavior, and interface initialization.
- `src/i18n/`, `src/style/`, and `src/img/` contain translations, styles, icons, and the manifest.

## Internationalization and themes

English, Spanish, and Russian JSON translations are loaded from `src/i18n/`; the selected language is saved in local storage. The theme manager supports light, dark, and system modes and persists the selected mode.

## Deployment

`wrangler.jsonc` declares the `analyzer` application and serves static assets from the repository root (`.`).

## Technology

Static HTML, CSS, and browser JavaScript; no package manifest is present in the repository root.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
