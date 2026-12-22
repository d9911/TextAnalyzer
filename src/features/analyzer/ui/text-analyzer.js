import { getStatistics } from '../domain/statistics.js';

/** Reads the text field and shows the figures. */
export class TextAnalyzer {
  constructor() {
    this.textarea = null;
    this.wordCountElement = null;
    this.charCountWithSpacesElement = null;
    this.charCountWithoutSpacesElement = null;
    this.lineCountElement = null;
    this.paragraphCountElement = null;
    this.sentenceCountElement = null;
    this.avgWordLengthElement = null;

    this.updateEvents = ['input', 'paste', 'keyup'];
    this.analysisTimeout = null;
    this.isInitialized = false;

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  analyzeText() {
    if (!this.textarea) return;

    const statistics = this.getStatistics();
    Object.entries(statistics).forEach(([elementId, value]) => this.updateDisplay(elementId, value));
    document.dispatchEvent(new CustomEvent('textAnalyzed', { detail: statistics }));
  }

  updateDisplay(elementId, value) {
    const element = document.getElementById(elementId);
    if (!element) return;

    element.textContent = value;
  }

  debouncedAnalyze() {
    // Clear existing timeout
    if (this.analysisTimeout) {
      clearTimeout(this.analysisTimeout);
    }

    // Set new timeout for debounced analysis
    this.analysisTimeout = setTimeout(() => {
      this.analyzeText();
    }, 100); // 100ms debounce
  }

  init() {
    // Get DOM elements
    this.getDOMElements();

    // Only proceed if we have the required elements
    if (!this.textarea) {
      console.warn('TextAnalyzer: Required DOM elements not found, skipping initialization');
      return;
    }

    // Add event listeners with debouncing
    this.updateEvents.forEach(eventType => {
      this.textarea.addEventListener(eventType, () => {
        this.debouncedAnalyze();
      });
    });

    // Initial analysis
    this.analyzeText();

    this.isInitialized = true;
    console.log('TextAnalyzer initialized successfully');
  }

  getDOMElements() {
    this.textarea = document.getElementById('textInput');
    this.wordCountElement = document.getElementById('wordCount');
    this.charCountWithSpacesElement = document.getElementById('charCountWithSpaces');
    this.charCountWithoutSpacesElement = document.getElementById('charCountWithoutSpaces');
    this.lineCountElement = document.getElementById('lineCount');
    this.paragraphCountElement = document.getElementById('paragraphCount');
    this.sentenceCountElement = document.getElementById('sentenceCount');
    this.avgWordLengthElement = document.getElementById('avgWordLength');
  }

  // Public method to refresh analysis (useful for external calls)
  refresh() {
    this.analyzeText();
  }

  // Public method to set text programmatically
  setText(text) {
    if (this.textarea) {
      this.textarea.value = text;
      this.analyzeText();
    }
  }

  // Public method to get current statistics
  getStatistics() {
    return getStatistics(this.textarea?.value ?? '');
  }
}
