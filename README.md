# TextAnalyzer

Веб-приложение для анализа текста с детальной статистикой и визуализацией результатов.

## 🎯 Назначение

TextAnalyzer предоставляет:

- **Детальный анализ текста** - подсчет символов, слов, строк, предложений
- **Статистику по типам символов** - буквы, цифры, знаки препинания
- **Визуализацию данных** - графики и диаграммы
- **Экспорт результатов** - сохранение анализа в различных форматах
- **Интеграцию с базовым шаблоном** - многоязычность, темы, адаптивность

## 📁 Структура проекта

```
TextAnalyzer/
├── src/
│   ├── i18n/                 # JSON-файлы переводов
│   │   ├── en.json          # Английский
│   │   ├── es.json          # Испанский
│   │   └── ru.json          # Русский
│   ├── script/
│   │   ├── core/            # Импорт базовой логики
│   │   │   └── base-imports.js # Импорты из i18n-layout-template
│   │   └── analyzer/        # Уникальная логика анализатора
│   │       ├── main.js      # Основной скрипт
│   │       └── text-analyzer.js # Логика анализа текста
│   └── style/
│       ├── core/            # Импорт базовых стилей
│       │   └── base-imports.css # Импорты из i18n-layout-template
│       └── analyzer/        # Уникальные стили
│           └── analyzer.css # Стили интерфейса анализатора
├── index.html               # Главная страница
├── debug.html               # Страница для отладки
├── test.html                # Страница для тестирования
└── README.md               # Этот файл
```

## 🚀 Быстрый старт

### 1. Зависимости

Убедитесь, что у вас есть доступ к базовому шаблону `i18n-layout-template`:

```
project/
├── i18n-layout-template/    # Базовый шаблон
└── TextAnalyzer/           # Этот проект
```

### 2. Запуск

Откройте `index.html` в браузере или используйте локальный сервер:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

### 3. Использование

1. Введите или вставьте текст в поле анализа
2. Нажмите "Анализировать" или дождитесь автоматического анализа
3. Изучите результаты в различных секциях
4. Экспортируйте результаты при необходимости

## 🎨 Особенности

### Анализ текста

- **Базовые метрики** - символы, слова, строки, предложения
- **Детальная статистика** - буквы, цифры, знаки препинания
- **Частотный анализ** - самые частые слова и символы
- **Временные оценки** - время чтения и написания
- **Сложность текста** - индекс читаемости

### Визуализация

- **Круговые диаграммы** - распределение типов символов
- **Столбчатые графики** - частотный анализ
- **Прогресс-бары** - заполненность текста
- **Цветовое кодирование** - для разных типов данных

### Интеграция с базовым шаблоном

- **Многоязычность** - поддержка EN, ES, RU
- **Система тем** - светлая/темная тема
- **Адаптивность** - работает на всех устройствах
- **Glass morphism** - современный дизайн

## 🔧 Техническая реализация

### Импорт базовой логики

```javascript
// src/script/core/base-imports.js
import '../../../../i18n-layout-template/src/script/core/utils.js';
import '../../../../i18n-layout-template/src/script/core/i18n.js';
import '../../../../i18n-layout-template/src/script/core/theme.js';
import '../../../../i18n-layout-template/src/script/core/responsive.js';
import '../../../../i18n-layout-template/src/script/core/simple-init.js';
```

### Импорт базовых стилей

```css
/* src/style/core/base-imports.css */
@import url('../../../../i18n-layout-template/src/style/base/variables.css');
@import url('../../../../i18n-layout-template/src/style/base/reset.css');
@import url('../../../../i18n-layout-template/src/style/base/base.css');
@import url('../../../../i18n-layout-template/src/style/base/responsive.css');
@import url('../../../../i18n-layout-template/src/style/base/utilities.css');
@import url('../../../../i18n-layout-template/src/style/components/header.css');
@import url('../../../../i18n-layout-template/src/style/components/footer.css');
@import url('../../../../i18n-layout-template/src/style/themes/theme-dark-glass.css');
@import url('../../../../i18n-layout-template/src/style/themes/pastel-breeze.css');
```

### Основные классы

- **TextAnalyzer** - основной класс для анализа текста
- **StatisticsManager** - управление статистикой
- **VisualizationManager** - создание графиков и диаграмм
- **ExportManager** - экспорт результатов

## 🌐 Интернационализация

### Переводы для TextAnalyzer

Добавьте в файлы `src/i18n/*.json`:

```json
{
  "app_title": "TextAnalyzer",
  "input_placeholder": "Введите текст для анализа...",
  "analyze_button": "Анализировать",
  "clear_button": "Очистить",
  "export_button": "Экспорт",
  "characters_label": "Символы",
  "words_label": "Слова",
  "sentences_label": "Предложения",
  "reading_time": "Время чтения"
}
```

## 📊 Метрики анализа

### Базовые показатели

- **Общее количество символов** (с пробелами и без)
- **Количество слов** (уникальных и повторяющихся)
- **Количество строк** (пустых и с текстом)
- **Количество предложений**

### Детальная статистика

- **Буквы** - латинские, кириллические, другие
- **Цифры** - арабские, римские
- **Знаки препинания** - точки, запятые, восклицательные знаки
- **Пробелы** - обычные, табуляции, переносы строк
- **Специальные символы** - эмодзи, символы валют

### Дополнительные метрики

- **Средняя длина слова**
- **Средняя длина предложения**
- **Индекс читаемости** (Flesch-Kincaid)
- **Время чтения** (средняя скорость)
- **Время написания** (средняя скорость печати)

## 🎨 Кастомизация

### Добавление новых метрик

1. Добавьте метод в `src/script/analyzer/text-analyzer.js`:

```javascript
analyzeCustomMetric(text) {
  // Ваша логика анализа
  return {
    name: 'Custom Metric',
    value: result,
    description: 'Описание метрики'
  };
}
```

2. Добавьте отображение в HTML:

```html
<div class="metric-card">
  <h3 data-i18n="custom_metric">Custom Metric</h3>
  <div class="metric-value" id="custom-metric-value">0</div>
</div>
```

### Изменение стилей

Отредактируйте `src/style/analyzer/analyzer.css`:

```css
.metric-card {
  /* Ваши стили */
}

.visualization-chart {
  /* Стили для графиков */
}
```

## 📱 Адаптивность

### Мобильная версия

- **Компактные карточки** метрик
- **Упрощенные графики** для маленьких экранов
- **Touch-friendly** кнопки
- **Оптимизированная навигация**

### Планшетная версия

- **Средний размер** элементов
- **Улучшенная читаемость** графиков
- **Оптимальное использование** пространства

## 🔧 Разработка

### Структура файлов

- **main.js** - точка входа, инициализация
- **text-analyzer.js** - логика анализа текста
- **analyzer.css** - стили интерфейса

### События

```javascript
// Слушаем изменения языка
document.addEventListener('languageChanged', e => {
  console.log('Language changed:', e.detail.language);
  // Обновляем интерфейс
});

// Слушаем изменения темы
document.addEventListener('themeChanged', e => {
  console.log('Theme changed:', e.detail.theme);
  // Обновляем графики
});
```

### API анализатора

```javascript
// Получить экземпляр анализатора
const analyzer = window.textAnalyzer;

// Анализировать текст
const results = analyzer.analyzeText('Your text here');

// Получить конкретную метрику
const wordCount = analyzer.getWordCount(text);

// Экспортировать результаты
analyzer.exportResults('json');
```

## 📋 Контрольный список

### Базовая функциональность

- [ ] Открыть приложение в браузере
- [ ] Ввести текст в поле анализа
- [ ] Проверить автоматический анализ
- [ ] Проверить кнопку "Анализировать"
- [ ] Проверить кнопку "Очистить"
- [ ] Проверить экспорт результатов

### Интеграция с базовым шаблоном

- [ ] Проверить переключение языков
- [ ] Проверить переключение тем
- [ ] Проверить адаптивность
- [ ] Проверить accessibility

### Для разработчиков

- [ ] Изучить структуру файлов
- [ ] Понять алгоритмы анализа
- [ ] Изучить API анализатора
- [ ] Познакомиться с системой метрик

## 🐛 Отладка

### Частые проблемы

1. **Не работает анализ** - проверьте JavaScript консоль
2. **Неправильные результаты** - проверьте алгоритмы анализа
3. **Не загружаются переводы** - проверьте пути к i18n файлам
4. **Проблемы с графиками** - проверьте библиотеку визуализации

### Логирование

```javascript
// Включить подробное логирование
localStorage.setItem('debug', 'true');

// Проверить результаты анализа
console.log(analyzer.getLastResults());
```

### Тестовые страницы

- **debug.html** - для отладки компонентов
- **test.html** - для тестирования функциональности

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Добавьте тесты для новой функциональности
4. Создайте Pull Request

## 📄 Лицензия

MIT License - см. файл LICENSE для деталей.

## 🆘 Поддержка

Если у вас есть вопросы или проблемы:

1. Проверьте раздел "Контрольный список"
2. Изучите раздел "Отладка"
3. Создайте Issue в репозитории

---

**Создано с ❤️ для детального анализа текста**

## EN

# Text Analyzer Template

A real-time text analyzer built with the i18n Layout Template system. This application provides instant statistics about your text including word count, character count, and more detailed analysis.

## Features

- **Real-time Analysis**: Get instant statistics as you type
- **Multiple Statistics**:
  - Word count
  - Character count (with and without spaces)
  - Line count
  - Paragraph count
  - Sentence count
  - Average word length
- **Internationalization**: Support for English, Spanish, and Russian
- **Theme System**: Light and dark themes with system preference detection
- **Responsive Design**: Works on all devices (mobile, tablet, desktop)
- **Glass Morphism UI**: Modern, beautiful interface with backdrop blur effects

## Technology Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS variables and glass morphism effects
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **i18n Layout Template**: Integrated with the reusable layout system

## Project Structure

```
text-analyzer-template/
├── index.html                 # Main HTML file
├── README.md                  # This file
└── src/
    ├── i18n/                  # Translation files
    │   ├── en.json           # English translations
    │   ├── es.json           # Spanish translations
    │   └── ru.json           # Russian translations
    ├── script/
    │   └── analyzer/
    │       ├── text-analyzer.js  # Main text analysis logic
    │       └── main.js           # Application initialization
    └── style/
        └── analyzer/
            └── analyzer.css      # Analyzer-specific styles
```

## Integration with i18n Layout Template

This project is fully integrated with the `i18n-layout-template` system:

- **Header & Footer**: Uses the template's semantic header and footer components
- **CSS Variables**: Leverages the template's design system and CSS variables
- **Theme System**: Integrates with the template's light/dark theme switching
- **Responsive Design**: Uses the template's responsive breakpoints and utilities
- **Internationalization**: Works with the template's i18n system

## Usage

1. **Open the application**: Navigate to `index.html` in your browser
2. **Enter text**: Type or paste text in the textarea
3. **View statistics**: See real-time updates of various text metrics
4. **Change language**: Use the language selector in the header
5. **TogT**: Click the theme toggle button for light/dark mode

## API

The application exposes a global `TextAnalyzerApp` object with the following methods:

```javascript
// Get current statistics
const stats = TextAnalyzerApp.getStatistics();
// Returns: { wordCount, charCountWithSpaces, charCountWithoutSpaces, lineCount, paragraphCount, sentenceCount, avgWordLength }

// Refresh analysis
TextAnalyzerApp.refresh();

// Set text programmatically
TextAnalyzerApp.setText('Your text here');
```

## Responsive Breakpoints

- **Mobile (≤480px)**: Single column layout, smaller text sizes
- **Tablet (≤768px)**: Two-column details grid, medium text sizes
- **Desktop (>768px)**: Full multi-column layout, large text sizes

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development

### Prerequisites

- Modern web browser
- Local web server (for development)

### Setup

1. Clone or download the project
2. Serve the files using a local web server
3. Open `index.html` in your browser

### Customization

- **Add new languages**: Create new JSON files in `src/i18n/` and update the language selector
- **Modify statistics**: Edit the `TextAnalyzer` class in `text-analyzer.js`
- **Change styling**: Modify `analyzer.css` using the template's CSS variables
- **Add features**: Extend the main.js file with additional functionality

## Dependencies

- **i18n-layout-template**: The base layout template system
  - CSS files: variables, reset, base, header, footer, responsive
  - JavaScript files: i18n, theme, responsive

## License

© 2024 Text Analyzer. All rights reserved.

## Credits

Built by Kilo Code using the i18n Layout Template system.

## Contact

For questions or support, contact: admin@d9911.org
