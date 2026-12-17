import translations from './translations.json';

export function translate(key, language = 'en') {
  const value = translations[key]?.[language];
  if (!value) throw new Error(`Missing ${language} translation for ${key}`);
  return value;
}

// Render English in the initial HTML and retain the key for live language changes.
export function translatedAttributes(keys) {
  const attributes = {};
  for (const [name, key] of Object.entries(keys)) {
    attributes[name] = translate(key);
    attributes['data-i18n-' + name] = key;
  }
  return attributes;
}
