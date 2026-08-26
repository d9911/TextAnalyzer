# TextAnalyzer

<p align="center">
  <strong>Быстрый анализ текста прямо в браузере</strong>
</p>

<p align="center">
  <a href="https://analyzer.d9911.org/">Открыть приложение</a>
  ·
  <a href="https://github.com/d9911/TextAnalyzer">GitHub</a>
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" />
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=111" />
  <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?logo=cloudflare&logoColor=white" />
  <img alt="License GPL-3.0" src="https://img.shields.io/badge/License-GPL--3.0-blue" />
</p>

TextAnalyzer — статическое веб-приложение для моментального подсчёта основных показателей текста. Оно не требует регистрации, сборки или серверной части.

## Возможности

- анализ текста в реальном времени;
- количество слов;
- количество символов с пробелами и без них;
- количество строк, абзацев и предложений;
- средняя длина слова;
- интерфейс на русском, английском и испанском языках;
- светлая и тёмная темы;
- адаптивный интерфейс для компьютеров и мобильных устройств;
- обработка введённого текста локально в браузере.

## Использование

1. Откройте [analyzer.d9911.org](https://analyzer.d9911.org/).
2. Введите или вставьте текст в поле.
3. Статистика обновится автоматически.

## Локальный запуск

Для проекта не нужны npm-зависимости или этап сборки. Запустите любой статический HTTP-сервер из корня репозитория:

```bash
python3 -m http.server 8000
```

Затем откройте [http://localhost:8000](http://localhost:8000).

## Структура проекта

```text
TextAnalyzer/
├── index.html                  # Страница приложения
├── src/
│   ├── i18n/                   # Переводы EN, ES и RU
│   ├── img/                    # Иконки приложения
│   ├── script/
│   │   ├── analyzer/           # Подсчёт и вывод метрик
│   │   ├── core/               # Темы, локализация и общие утилиты
│   │   └── template/           # Инициализация интерфейса
│   ├── style/                  # Базовые и компонентные стили
│   ├── favicon.ico
│   └── manifest.json
├── resources/                  # Вспомогательные страницы и документация
├── robots.txt
├── sitemap.xml
├── .assetsignore               # Состав публикуемых статических файлов
└── wrangler.jsonc              # Конфигурация Cloudflare
```

## Развёртывание в Cloudflare

Репозиторий настроен на публикацию статических файлов через Wrangler. Для подключённой Git-сборки используются следующие параметры:

| Параметр | Значение |
| --- | --- |
| Production branch | `master` |
| Root directory | `/` |
| Build command | оставить пустым |
| Deploy command | `npx wrangler deploy` |

Файл `.assetsignore` исключает документацию и служебные файлы из статических ресурсов, а `wrangler.jsonc` публикует приложение из корня репозитория.

## Технологии

- семантический HTML5;
- CSS без стороннего UI-фреймворка;
- JavaScript без runtime-зависимостей;
- Cloudflare Workers Static Assets.

## Лицензия

Проект распространяется по лицензии [GNU General Public License v3.0](LICENSE).

Автор — [Denis Gutsuliak](https://d9911.org/).
