// Main application initialization for Text Analyzer
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Text Analyzer: Initializing application...');
    
    // Wait for template systems to be available
    await waitForTemplateSystems();
    
    // Initialize text analyzer
    try {
        window.textAnalyzer = new TextAnalyzer();
        console.log('Text Analyzer: Text analyzer initialized successfully');
    } catch (error) {
        console.error('Text Analyzer: Failed to initialize text analyzer:', error);
    }
    
    // Set up language change handler
    setupLanguageChangeHandler();
    
    // Note: Theme change handler is already set up by the template's main.js
    // No need to duplicate the event listener setup
    
    console.log('Text Analyzer: Application initialization complete');
});

// Wait for template systems to be available
async function waitForTemplateSystems() {
    return new Promise((resolve) => {
        // Check if template is already initialized
        if (window.layoutTemplate && window.layoutTemplate.isInitialized) {
            console.log('Text Analyzer: Template already initialized');
            window.i18n = window.i18nManager;
            resolve();
            return;
        }
        
        // Listen for template initialization event
        const handleTemplateInit = () => {
            document.removeEventListener('templateInitialized', handleTemplateInit);
            console.log('Text Analyzer: Template initialized via event');
            window.i18n = window.i18nManager;
            resolve();
        };
        
        document.addEventListener('templateInitialized', handleTemplateInit);
        
        // Fallback: check periodically
        const maxWaitTime = 10000; // 10 seconds
        const checkInterval = 100; // Check every 100ms
        let elapsed = 0;
        
        const checkIntervalId = setInterval(() => {
            elapsed += checkInterval;
            
            if (window.i18nManager && window.themeManager) {
                clearInterval(checkIntervalId);
                console.log('Text Analyzer: Template systems available via polling');
                window.i18n = window.i18nManager;
                resolve();
            } else if (elapsed >= maxWaitTime) {
                clearInterval(checkIntervalId);
                console.warn('Text Analyzer: Template systems not available after timeout, continuing anyway');
                resolve();
            }
        }, checkInterval);
    });
}

// Set up language change handler
function setupLanguageChangeHandler() {
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        // Remove any existing listeners to avoid duplicates
        const newLanguageSelect = languageSelect.cloneNode(true);
        languageSelect.parentNode.replaceChild(newLanguageSelect, languageSelect);
        
        newLanguageSelect.addEventListener('change', (e) => {
            const selectedLang = e.target.value;
            if (window.i18nManager) {
                window.i18nManager.setLanguage(selectedLang);
                
                // Update placeholder text
                if (window.textAnalyzer) {
                    window.textAnalyzer.updatePlaceholder();
                }
                
                // Update theme button text
                if (window.themeManager) {
                    window.themeManager.updateThemeButton();
                }
            }
        });
    }
}

// Theme change handler is handled by the template's main.js
// This function is kept for reference but not used to avoid duplicate event listeners
function setupThemeChangeHandler() {
    // This is handled by the template's main.js to avoid duplicate event listeners
    console.log('Text Analyzer: Theme handler setup skipped (handled by template)');
}

// Utility function to load translations
async function loadTranslations() {
    const supportedLanguages = ['en', 'es', 'ru'];
    const translations = {};
    
    for (const lang of supportedLanguages) {
        try {
            const response = await fetch(`src/i18n/${lang}.json`);
            if (response.ok) {
                translations[lang] = await response.json();
            }
        } catch (error) {
            console.error(`Text Analyzer: Failed to load ${lang} translations:`, error);
        }
    }
    
    return translations;
}

// Export for potential external use
window.TextAnalyzerApp = {
    getStatistics: () => {
        return window.textAnalyzer ? window.textAnalyzer.getStatistics() : null;
    },
    
    refresh: () => {
        if (window.textAnalyzer) {
            window.textAnalyzer.refresh();
        }
    },
    
    setText: (text) => {
        if (window.textAnalyzer) {
            window.textAnalyzer.setText(text);
        } else {
            console.warn('TextAnalyzerApp: TextAnalyzer not available');
        }
    }
}; 