# TextAnalyzer

<img src="../src/img/icon-192x192.png" alt="TextAnalyzer" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=f7df1e)
![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a6e36e?logo=webgl&logoColor=white)
![Motion anime.js 5](https://img.shields.io/badge/Motion-anime.js_5-ff4b4b)
![npm packages 0](https://img.shields.io/badge/npm_packages-0-55a88b?logo=npm&logoColor=white)
![Build none](https://img.shields.io/badge/Build-none-55a88b)
![Languages EN, ES, RU](https://img.shields.io/badge/Languages-EN%2C_ES%2C_RU-7cc4ff)
![Themes dark, light, system](https://img.shields.io/badge/Themes-dark%2C_light%2C_system-c6a4ff)
![Your text stays in the browser](https://img.shields.io/badge/Your_text-stays_in_the_browser-a6e36e)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

Считает слова, символы и предложения, пока вы печатаете, и рисует ритм текста.

Буквы за страницей и есть ваш текст: по ним бежит свет, а каждая клавиша пускает волну от курсора.

**Сайт:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Набранные слова заполняют фон, пример текста превращается в столбики, столбик выделяет своё слово](demo.gif)

## Возможности

- Считает слова, символы с пробелами и без них, строки, абзацы, предложения и среднюю длину слова, пока вы печатаете.
- Рисует ритм текста: столбик на каждое слово, новый цвет на каждое предложение. Нажатие на столбик выделяет слово в тексте; графиком можно управлять и с клавиатуры.
- Помещает текст в измерительную рамку: деление верхней линейки равно одному символу, две отметки следуют за курсором.
- Превращает текст в живой фон: клетка равна одному символу, цвета чередуются по предложениям, частые буквы светят ярче.
- Работает на английском, испанском и русском, в тёмной, светлой и системной теме, и запоминает выбор.
- Обрабатывает текст в браузере и никуда его не отправляет.
- Не двигается и показывает всё сразу, если в системе включено уменьшение движения.

## Скриншоты

| Три языка, две темы |
| --- |
| ![Три языка, две темы](screenshot.png) |

| Английский, тёмная | Русский, светлая | Испанский, ритм и цифры |
| --- | --- | --- |
| ![Телефон: Английский, тёмная](phone-1.png) | ![Телефон: Русский, светлая](phone-2.png) | ![Телефон: Испанский, ритм и цифры](phone-3.png) |

## Технологии

Без фреймворка, без сборки, **0 пакетов npm**: браузер загружает те же файлы, что лежат в репозитории. Единственная библиотека, anime.js, хранится рядом с кодом.

```mermaid
flowchart LR
  text["Ваш текст"] --> rules{{"Правила без браузера"}}
  rules --> figures["Цифры"]
  rules --> bars["Столбики слов"]
  rules --> field["Поле букв"]
  cursor["Курсор в тексте"] --> marks["Отметки на линейках"]
  cursor --> wave["Волна света"]
  wave --> field
  bars -. "нажать столбик" .-> text
```

Всё на странице растёт из одного текста. Правила в `domain` ничего не знают о странице, поэтому Node.js проверяет их напрямую.

### Из чего сделано

| Технология | Что делает здесь | Код |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a6e36e?logo=webgl&logoColor=white) | Рисует фон: каждая буква один раз записывается в небольшой атлас, потом один шейдер подсвечивает тысячи клеток. Не больше 24 кадров в секунду, меньше пикселей на слабом устройстве, полная остановка в скрытой вкладке. | [letter-field.js](../src/features/letters/ui/letter-field.js) |
| ![Canvas 2D rhythm chart](https://img.shields.io/badge/Canvas_2D-rhythm_chart-55a88b?logo=html5&logoColor=white) | Рисует столбик на каждое слово и объединяет соседние, если слов больше, чем помещается на экран. | [rhythm-view.js](../src/features/rhythm/ui/rhythm-view.js) |
| ![CSS 1ch ruler](https://img.shields.io/badge/CSS-1ch_ruler-663399?logo=css&logoColor=white) | Единица `ch` равна ширине одного символа, поэтому линейка правда измеряет текст и обходится без картинок. | [stage.css](../src/features/stage/ui/stage.css) |
| ![Selection API cursor marks](https://img.shields.io/badge/Selection_API-cursor_marks-6b7280) | Находит курсор в тексте и двигает его отметки по обеим линейкам. | [stage.js](../src/features/stage/ui/stage.js) |
| ![anime.js 5.1.0](https://img.shields.io/badge/anime.js-5.1.0-ff4b4b) | Выращивает столбики, прокручивает цифры и один раз рисует рамку. Без неё страница просто сразу показывает результат. | [motion.js](../src/shared/motion.js) |
| ![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES_modules-f7df1e?logo=javascript&logoColor=f7df1e) | Функции не знают друг о друге, их соединяет один файл. | [main.js](../src/app/main.js) |
| ![Unicode whole characters](https://img.shields.io/badge/Unicode-whole_characters-5a7bd8) | Для фона эмодзи остаётся одним символом, а не двумя половинками. | [letters.js](../src/features/letters/domain/letters.js) |
| ![Web Storage language, theme](https://img.shields.io/badge/Web_Storage-language%2C_theme-7cc4ff) | Запоминает язык и тему, и только в этом браузере. | [i18n-manager.js](../src/features/language/i18n-manager.js) |
| ![Variable fonts Geologica, JetBrains Mono](https://img.shields.io/badge/Variable_fonts-Geologica%2C_JetBrains_Mono-4285f4?logo=googlefonts&logoColor=white) | У интерфейса и у измеряемого текста свои шрифты, в обоих есть латиница и кириллица. | [fonts.css](../src/fonts/fonts.css) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | При каждом пуше проверяет синтаксис, ссылки на файлы и тесты. | [check.yml](../.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Раздаёт файлы как есть, серверного кода нет. | [wrangler.jsonc](../wrangler.jsonc) |

### Что измеряет фон

| Вы видите | Это значит |
| --- | --- |
| Одна клетка | один символ вашего текста |
| Тёмный промежуток | пробел |
| Зелёный или бирюзовый | чётные и нечётные предложения, как на графике |
| Буква ярче других | она чаще встречается в тексте |
| Бегущий круг | здесь только что что-то напечатали |

Рядом с содержимым буквы гаснут, чтобы не мешать читать.

### Сколько весит сайт

![Свой JavaScript 73,3 КБ → 25,8 КБ gzip](https://img.shields.io/badge/%D0%A1%D0%B2%D0%BE%D0%B9_JavaScript-73%2C3_%D0%9A%D0%91_%E2%86%92_25%2C8_%D0%9A%D0%91_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![anime.js 131,1 КБ → 45,7 КБ gzip](https://img.shields.io/badge/anime.js-131%2C1_%D0%9A%D0%91_%E2%86%92_45%2C7_%D0%9A%D0%91_gzip-ff4b4b)
![CSS 15,3 КБ → 6,1 КБ gzip](https://img.shields.io/badge/CSS-15%2C3_%D0%9A%D0%91_%E2%86%92_6%2C1_%D0%9A%D0%91_gzip-663399?logo=css&logoColor=white)
![Шрифты 131,5 КБ](https://img.shields.io/badge/%D0%A8%D1%80%D0%B8%D1%84%D1%82%D1%8B-131%2C5_%D0%9A%D0%91-4285f4?logo=googlefonts&logoColor=white)

Измерено по файлам сайта 23 декабря 2026, каждый файл сжат отдельно в gzip.

## Запуск локально

Страница состоит из ES-модулей, поэтому ей нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты правил
```

Без Node.js запустите `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
wrangler.jsonc      настройки публикации в Cloudflare
index.html          разметка и метаданные
src/                код приложения
  app/              точка входа, которая соединяет функции, и общие стили
  features/
    analyzer/       цифры: domain → ui
    rhythm/         график слов: domain → ui
    letters/        фон: domain → ui
    stage/          линейки вокруг текста
    language/       меню языков и переводы
    theme/          светлая, тёмная и системная темы
    design-prompt/  описание дизайна
  shared/           анимация, контрольные точки
  vendor/           anime.js 5.1.0 (MIT)
  fonts/            Geologica, JetBrains Mono (SIL OFL 1.1)
  img/              иконки
```

В `docs/archive/` лежат старые заметки и тестовые страницы, которые сайт не использует; они не публикуются.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Код распространяется по GNU General Public License v3 с дополнительными условиями автора в конце файла: публиковать копии и использовать проект коммерчески можно только с письменного разрешения. Полный текст в файле [LICENSE](../LICENSE).

Шрифты [Geologica](../src/fonts/geologica-LICENSE.txt) и [JetBrains Mono](../src/fonts/jetbrains-mono-LICENSE.txt) распространяются по SIL Open Font License 1.1, [anime.js](../src/vendor/anime-LICENSE.md) по лицензии MIT.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Geologica OFL-1.1](https://img.shields.io/badge/Geologica-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/geologica-LICENSE.txt)
[![JetBrains Mono OFL-1.1](https://img.shields.io/badge/JetBrains_Mono-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/jetbrains-mono-LICENSE.txt)
[![anime.js MIT](https://img.shields.io/badge/anime.js-MIT-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/anime-LICENSE.md)
