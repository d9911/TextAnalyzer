# TextAnalyzer

<img src="../src/img/icon-192x192.png" alt="TextAnalyzer" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
![Motion anime.js](https://img.shields.io/badge/Motion-anime.js%205-A6E36E)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

Считает слова, символы и предложения, пока вы печатаете, и рисует ритм текста.

**Сайт:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Пример текста превращается в столбики; столбик выделяет своё слово](demo.gif)

## Возможности

- Считает слова, символы с пробелами и без них, строки, абзацы, предложения и среднюю длину слова, пока вы печатаете.
- Рисует ритм текста: столбик на каждое слово, новый цвет на каждое предложение. Нажатие на столбик выделяет слово в тексте; графиком можно управлять и с клавиатуры.
- Помещает текст в измерительную рамку: деление верхней линейки — один символ, две отметки следуют за курсором.
- Обрабатывает текст в браузере и никуда его не отправляет.
- Показывает всё сразу, если в системе включено уменьшение движения.

## Локальный запуск

Это статический сайт из ES-модулей, поэтому ему нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты правил
```

Без Node.js запустите `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
wrangler.jsonc   настройки публикации в Cloudflare
index.html       разметка и метаданные
src/             код приложения
  app/           точка входа, которая соединяет функции, и общие стили
  features/
    analyzer/    цифры: domain → ui
    rhythm/      график слов: domain → ui
    stage/       линейки вокруг текста
    language/    меню языков и переводы
    theme/       светлая, тёмная и системная темы
  shared/        анимация, контрольные точки
  vendor/        anime.js 5.1.0 (MIT)
  fonts/         Geologica, JetBrains Mono (SIL OFL 1.1)
  img/           иконки
```

В `domain` лежат правила без API браузера, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки.

В `docs/archive/` лежат старые заметки и тестовые страницы, которые сайт не использует; они не публикуются.

## Технологии

HTML, CSS, JavaScript, Canvas API, Web Storage API и [anime.js](https://animejs.com/).

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
