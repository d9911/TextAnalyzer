# TextAnalyzer

<img src="src/img/icon-192x192.png" alt="TextAnalyzer" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=f7df1e)
![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a6e36e?logo=webgl&logoColor=white)
![Motion anime.js 5](https://img.shields.io/badge/Motion-anime.js_5-ff4b4b)
![npm packages 0](https://img.shields.io/badge/npm_packages-0-55a88b?logo=npm&logoColor=white)
![Build none](https://img.shields.io/badge/Build-none-55a88b)
![Languages EN, ES, RU](https://img.shields.io/badge/Languages-EN%2C_ES%2C_RU-7cc4ff)
![Themes dark, light, system](https://img.shields.io/badge/Themes-dark%2C_light%2C_system-c6a4ff)
![Your text stays in the browser](https://img.shields.io/badge/Your_text-stays_in_the_browser-a6e36e)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](LICENSE)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

Counts words, characters and sentences as you type and draws the rhythm of the text.

The letters behind the page are your own text: light runs over them, and every key sends a wave from the cursor.

**Live:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Typed words fill the background, a sample text grows into bars, and a bar selects its word](docs/demo.gif)

## Features

- Counts words, characters with and without spaces, lines, paragraphs, sentences, and average word length as you type.
- Draws the rhythm of the text: a bar for every word, a new colour for every sentence. Pressing a bar selects the word in the text; the chart also works from the keyboard.
- Puts the text into a measuring frame: a tick on the top ruler is one character, and two marks follow the text cursor.
- Turns the text into a living background: one cell is one character, colours alternate by sentence, frequent letters shine brighter.
- Works in English, Spanish and Russian, in a dark, a light and a system theme, and remembers the choice.
- Processes the text in the browser and does not send it anywhere.
- Stays still and shows everything at once when the system asks for reduced motion.

## Screenshots

| Three languages, two themes |
| --- |
| ![Three languages, two themes](docs/screenshot.png) |

| English, dark | Russian, light | Spanish, rhythm and figures |
| --- | --- | --- |
| ![Phone: English, dark](docs/phone-1.png) | ![Phone: Russian, light](docs/phone-2.png) | ![Phone: Spanish, rhythm and figures](docs/phone-3.png) |

## Technologies

No framework, no build, **0 npm packages**: the browser loads the same files that you see in the repository. The only library, anime.js, lies next to the code.

```mermaid
flowchart LR
  text["Your text"] --> rules{{"Rules without the browser"}}
  rules --> figures["Figures"]
  rules --> bars["Bars of words"]
  rules --> field["Field of letters"]
  cursor["Text cursor"] --> marks["Marks on the rulers"]
  cursor --> wave["Wave of light"]
  wave --> field
  bars -. "press a bar" .-> text
```

Everything on the page grows from one text. The rules in `domain` know nothing about the page, so Node.js tests them directly.

### What it is made of

| Technology | What it does here | Code |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a6e36e?logo=webgl&logoColor=white) | Draws the background: every letter is written into a small atlas once, then one shader lights thousands of cells. At most 24 frames per second, fewer pixels on a slow device, a full stop in a hidden tab. | [letter-field.js](src/features/letters/ui/letter-field.js) |
| ![Canvas 2D rhythm chart](https://img.shields.io/badge/Canvas_2D-rhythm_chart-55a88b?logo=html5&logoColor=white) | Draws a bar for every word and joins neighbours when the text has more words than the screen has room for. | [rhythm-view.js](src/features/rhythm/ui/rhythm-view.js) |
| ![CSS 1ch ruler](https://img.shields.io/badge/CSS-1ch_ruler-663399?logo=css&logoColor=white) | The unit `ch` is the width of one character, so the ruler really measures the text and needs no pictures. | [stage.css](src/features/stage/ui/stage.css) |
| ![Selection API cursor marks](https://img.shields.io/badge/Selection_API-cursor_marks-6b7280) | Finds the text cursor and moves its marks along both rulers. | [stage.js](src/features/stage/ui/stage.js) |
| ![anime.js 5.1.0](https://img.shields.io/badge/anime.js-5.1.0-ff4b4b) | Grows the bars, runs the figures and draws the frame once. Without it the page simply shows the result. | [motion.js](src/shared/motion.js) |
| ![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES_modules-f7df1e?logo=javascript&logoColor=f7df1e) | Features do not know about each other; one file connects them. | [main.js](src/app/main.js) |
| ![Unicode whole characters](https://img.shields.io/badge/Unicode-whole_characters-5a7bd8) | The background treats an emoji as one character, not two halves. | [letters.js](src/features/letters/domain/letters.js) |
| ![Web Storage language, theme](https://img.shields.io/badge/Web_Storage-language%2C_theme-7cc4ff) | Remembers the language and the theme in this browser only. | [i18n-manager.js](src/features/language/i18n-manager.js) |
| ![Variable fonts Geologica, JetBrains Mono](https://img.shields.io/badge/Variable_fonts-Geologica%2C_JetBrains_Mono-4285f4?logo=googlefonts&logoColor=white) | The interface and the measured text each have their own font; both cover Latin and Cyrillic. | [fonts.css](src/fonts/fonts.css) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | Checks syntax, file links and tests on every push. | [check.yml](.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Serves the files as they are; there is no server code. | [wrangler.jsonc](wrangler.jsonc) |

### What the background measures

| You see | It means |
| --- | --- |
| One cell | one character of your text |
| A dark gap | a space |
| Green or teal | even and odd sentences, as in the chart |
| A brighter letter | it occurs more often in the text |
| A running circle | you have just typed something there |

Next to the content the letters fade, so they do not get in the way of reading.

### Size of the site

![Own JavaScript 73.3 KB → 25.8 KB gzip](https://img.shields.io/badge/Own_JavaScript-73.3_KB_%E2%86%92_25.8_KB_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![anime.js 131.1 KB → 45.7 KB gzip](https://img.shields.io/badge/anime.js-131.1_KB_%E2%86%92_45.7_KB_gzip-ff4b4b)
![CSS 15.3 KB → 6.1 KB gzip](https://img.shields.io/badge/CSS-15.3_KB_%E2%86%92_6.1_KB_gzip-663399?logo=css&logoColor=white)
![Fonts 131.5 KB](https://img.shields.io/badge/Fonts-131.5_KB-4285f4?logo=googlefonts&logoColor=white)

Measured on the files of the site, 23 December 2026; each file compressed separately with gzip.

## Run locally

The page is made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # tests of the rules
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
wrangler.jsonc      Cloudflare deployment settings
index.html          markup and metadata
src/                application code
  app/              entry point that connects the features, global styles
  features/
    analyzer/       figures: domain → ui
    rhythm/         word chart: domain → ui
    letters/        background: domain → ui
    stage/          rulers around the text
    language/       language menu and translations
    theme/          light, dark and system themes
    design-prompt/  description of the design
  shared/           motion, breakpoints
  vendor/           anime.js 5.1.0 (MIT)
  fonts/            Geologica, JetBrains Mono (SIL OFL 1.1)
  img/              icons
```

`docs/archive/` keeps old notes and test pages that the site does not use; it is not published.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

The code is under the GNU General Public License v3 with additional terms of the author at the end of the file: publishing copies and commercial use need written permission. The complete text is in [LICENSE](LICENSE).

The fonts [Geologica](src/fonts/geologica-LICENSE.txt) and [JetBrains Mono](src/fonts/jetbrains-mono-LICENSE.txt) are under the SIL Open Font License 1.1, [anime.js](src/vendor/anime-LICENSE.md) is under the MIT License.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](LICENSE)
[![Geologica OFL-1.1](https://img.shields.io/badge/Geologica-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/geologica-LICENSE.txt)
[![JetBrains Mono OFL-1.1](https://img.shields.io/badge/JetBrains_Mono-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/jetbrains-mono-LICENSE.txt)
[![anime.js MIT](https://img.shields.io/badge/anime.js-MIT-3da639?logo=opensourceinitiative&logoColor=white)](src/vendor/anime-LICENSE.md)
