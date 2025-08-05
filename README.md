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
