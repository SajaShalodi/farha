/**
 * Simple i18n System for Initial Testing
 * This is a basic version to get the app running.
 * We'll add the full Arabic/English system once the app loads successfully.
 */

// Simple current language state
let currentLanguage = 'en';

/**
 * Basic translation function - just returns the key for now
 */
export function t(key, params = {}) {
    // For now, just return the key itself
    // Later we'll add real translations
    return key;
}

/**
 * Simple language switching
 */
export function setLanguage(languageCode) {
    currentLanguage = languageCode;
    console.log(`Language switched to: ${languageCode}`);
    return true;
}

/**
 * Get current language info
 */
export function getCurrentLanguage() {
    return {
        code: currentLanguage,
        name: currentLanguage === 'en' ? 'English' : 'Arabic',
        direction: currentLanguage === 'en' ? 'ltr' : 'rtl'
    };
}

/**
 * Simple initialization
 */
export function initializeI18n() {
    console.log('Simple i18n system initialized');
    return {
        success: true,
        language: currentLanguage
    };
}

/**
 * Simple date formatting
 */
export function formatDate(date) {
    return date.toLocaleDateString();
}

/**
 * Simple number formatting
 */
export function formatNumber(number) {
    return number.toLocaleString();
}

// Export as default
export default t;