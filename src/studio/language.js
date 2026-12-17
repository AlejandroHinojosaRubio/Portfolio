import { translate } from './i18n.js';

const storageKey = 'portfolio.language';
const selector = document.querySelector('.language-selector');
const buttons = selector.querySelectorAll('button');

function applyLanguage(language) {
  if (language === document.documentElement.lang) return;
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = translate(element.dataset.i18n, language);
  }
  for (const attribute of ['aria-label', 'aria-roledescription', 'title', 'alt', 'content']) {
    const key = 'data-i18n-' + attribute;
    for (const element of document.querySelectorAll('[' + key + ']')) {
      element.setAttribute(attribute, translate(element.getAttribute(key), language));
    }
  }
  // Discard old gallery announcements when the page language changes.
  for (const status of document.querySelectorAll('.chapter [role="status"]')) {
    status.textContent = '';
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
}

function savedLanguage() {
  try {
    return localStorage.getItem(storageKey) === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

applyLanguage(savedLanguage());
selector.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    applyLanguage(language);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Keep the selected language for the current page.
    }
  });
}
