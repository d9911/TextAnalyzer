// Enhanced Text Analyzer
class TextAnalyzer {
    constructor() {
        this.textarea = document.getElementById('textInput');
        this.wordCountElement = document.getElementById('wordCount');
        this.charCountWithSpacesElement = document.getElementById('charCountWithSpaces');
        this.charCountWithoutSpacesElement = document.getElementById('charCountWithoutSpaces');
        this.lineCountElement = document.getElementById('lineCount');
        this.paragraphCountElement = document.getElementById('paragraphCount');
        this.sentenceCountElement = document.getElementById('sentenceCount');
        this.avgWordLengthElement = document.getElementById('avgWordLength');
        
        this.updateEvents = ['input', 'paste', 'keyup'];
        this.analysisTimeout = null;
        
        this.init();
    }

    analyzeText() {
        const text = this.textarea.value;
        
        // Basic counts
        const wordCount = this.countWords(text);
        const charCountWithSpaces = text.length;
        const charCountWithoutSpaces = text.replace(/\s/g, '').length;
        
        // Additional statistics
        const lineCount = this.countLines(text);
        const paragraphCount = this.countParagraphs(text);
        const sentenceCount = this.countSentences(text);
        const avgWordLength = this.calculateAverageWordLength(text);
        
        // Update display with animation
        this.updateDisplay('wordCount', wordCount);
        this.updateDisplay('charCountWithSpaces', charCountWithSpaces);
        this.updateDisplay('charCountWithoutSpaces', charCountWithoutSpaces);
        this.updateDisplay('lineCount', lineCount);
        this.updateDisplay('paragraphCount', paragraphCount);
        this.updateDisplay('sentenceCount', sentenceCount);
        this.updateDisplay('avgWordLength', avgWordLength);
        
        // Update UI states
        this.updateUIStates(text);
    }

    countWords(text) {
        if (!text.trim()) return 0;
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        return words.length;
    }

    countLines(text) {
        if (!text) return 0;
        const lines = text.split('\n');
        return lines.length;
    }

    countParagraphs(text) {
        if (!text.trim()) return 0;
        const paragraphs = text.split(/\n\s*\n/).filter(para => para.trim().length > 0);
        return paragraphs.length;
    }

    countSentences(text) {
        if (!text.trim()) return 0;
        // Split by sentence endings (., !, ?) followed by space or end of string
        const sentences = text.split(/[.!?]+(?=\s|$)/).filter(sentence => sentence.trim().length > 0);
        return sentences.length;
    }

    calculateAverageWordLength(text) {
        if (!text.trim()) return 0;
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        if (words.length === 0) return 0;
        
        const totalLength = words.reduce((sum, word) => sum + word.length, 0);
        const average = totalLength / words.length;
        return Math.round(average * 10) / 10; // Round to 1 decimal place
    }

    updateDisplay(elementId, value) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const currentValue = parseInt(element.textContent) || 0;
        const newValue = value;
        
        if (currentValue !== newValue) {
            element.textContent = newValue;
            element.classList.add('updated');
            
            // Remove animation class after animation completes
            setTimeout(() => {
                element.classList.remove('updated');
            }, 300);
        }
    }

    updateUIStates(text) {
        const isEmpty = !text.trim();
        
        // Update input state
        const inputSection = document.querySelector('.analyzer-input');
        if (inputSection) {
            inputSection.classList.toggle('empty', isEmpty);
        }
        
        // Update stats state
        const statsSection = document.querySelector('.analyzer-stats');
        if (statsSection) {
            statsSection.classList.toggle('empty', isEmpty);
        }
        
        // Update details state
        const detailsSection = document.querySelector('.analyzer-details');
        if (detailsSection) {
            detailsSection.classList.toggle('empty', isEmpty);
        }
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
        // Add event listeners with debouncing
        this.updateEvents.forEach(eventType => {
            this.textarea.addEventListener(eventType, () => {
                this.debouncedAnalyze();
            });
        });
        
        // Initial analysis
        this.analyzeText();
        
        // Handle placeholder translation
        this.updatePlaceholder();
    }

    updatePlaceholder() {
        // Update placeholder text when language changes
        if (window.i18nManager) {
            const placeholder = window.i18nManager.getTranslation('text_placeholder');
            if (placeholder) {
                this.textarea.placeholder = placeholder;
            }
        }
    }

    // Public method to refresh analysis (useful for external calls)
    refresh() {
        this.analyzeText();
    }

    // Public method to get current statistics
    getStatistics() {
        const text = this.textarea.value;
        return {
            wordCount: this.countWords(text),
            charCountWithSpaces: text.length,
            charCountWithoutSpaces: text.replace(/\s/g, '').length,
            lineCount: this.countLines(text),
            paragraphCount: this.countParagraphs(text),
            sentenceCount: this.countSentences(text),
            avgWordLength: this.calculateAverageWordLength(text)
        };
    }
} 