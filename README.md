# TextAnalyzer

English | [Español](README.es.md) | [Русский](README.ru.md)

TextAnalyzer is a browser-based text counter that updates its displayed statistics as text is entered.

## Purpose

Provide immediate, local text measurements without a server-side analysis component.

## Web address

[analyzer.d9911.org](https://analyzer.d9911.org/)

## Confirmed features

- Updates on input, paste, and keyup events.
- Counts words; characters with and without whitespace; lines; paragraphs; sentences; and average word length.
- Uses an accessible live region for the primary statistics.
- Processes the entered text in browser JavaScript.

## Use

1. Open the application.
2. Type or paste text into the text area.
3. Read the automatically refreshed statistics.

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

## License

See [LICENSE](LICENSE) for the complete license text and project-specific terms.

## Author

[Denis Gutsuliak](https://d9911.org/)
