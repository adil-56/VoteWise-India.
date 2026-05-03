/**
 * Language Controller
 * Manages the current application language state and UI translations.
 */

import { t } from '../data/translations.js';

let currentLanguage = 'English';

const listeners = [];

/**
 * Get the current language.
 * @returns {string} Language name (e.g., 'English', 'Hindi')
 */
export function getCurrentLanguage() {
  return currentLanguage;
}

export function setLanguage(langName) {
  if (currentLanguage !== langName) {
    currentLanguage = langName;
    updateUI(langName);
    listeners.forEach(listener => listener(currentLanguage));
  }
}

/**
 * Update all elements with data-t attributes to the target language.
 * @param {string} lang 
 */
export function updateUI(lang) {
  const elements = document.querySelectorAll('[data-t]');
  elements.forEach(el => {
    const key = el.getAttribute('data-t');
    if (key) {
      el.textContent = t(key, lang);
    }
  });
}

/**
 * Subscribe to language changes.
 * @param {Function} callback 
 */
export function onLanguageChange(callback) {
  listeners.push(callback);
}
