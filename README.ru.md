# TextAnalyzer

<img src="src/img/icon-192x192.png" alt="TextAnalyzer icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![UI HTML & CSS](https://img.shields.io/badge/UI-HTML%20%26%20CSS-E34F26?logo=html5&logoColor=white)
[![Check](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/TextAnalyzer/actions/workflows/check.yml)

TextAnalyzer — браузерный счётчик текста, обновляющий отображаемую статистику при вводе текста.

**Онлайн:** [analyzer.d9911.org](https://analyzer.d9911.org/)

![Интерфейс TextAnalyzer](docs/screenshot.png)

## Подтверждённые возможности

- Обновляется по событиям ввода, вставки и отпускания клавиши.
- Считает слова; символы с пробелами и без них; строки; абзацы; предложения; среднюю длину слова.
- Использует доступную live-область для основной статистики.
- Обрабатывает введённый текст JavaScript-кодом в браузере.

## Локальный запуск

Переводы загружаются через `fetch`, поэтому репозиторий нужно раздавать по HTTP:

```bash
python3 -m http.server 8000
```

Откройте [http://localhost:8000](http://localhost:8000).

## Структура

- `index.html` содержит приложение и его семантический интерфейс.
- `src/script/analyzer/` рассчитывает и выводит статистику текста.
- `src/script/core/` и `src/script/template/` управляют локализацией, темами, адаптивностью и инициализацией интерфейса.
- `src/i18n/`, `src/style/` и `src/img/` содержат переводы, стили, иконки и манифест.

## Интернационализация и темы

Английские, испанские и русские JSON-переводы загружаются из `src/i18n/`; выбранный язык сохраняется в локальном хранилище. Менеджер тем поддерживает светлый, тёмный и системный режимы и сохраняет выбранный режим.

## Развёртывание

`wrangler.jsonc` объявляет приложение `analyzer` и раздаёт статические ресурсы из корня репозитория (`.`).

## Технологии

Статические HTML, CSS и браузерный JavaScript; в корне репозитория нет манифеста пакетов.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
