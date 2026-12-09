import { catalog } from './i18n-catalog.js';
export const languages = Object.freeze({ 'pt-PT':'Português', en:'English', es:'Español', fr:'Français', de:'Deutsch' });
const key = 'cop.interface.language.v1';
export function detectLanguage(preferences = []) {
  for (const preference of preferences) {
    const base = String(preference || '').toLowerCase().split(/[-_]/)[0];
    if (base === 'pt') return 'pt-PT';
    if (['en','es','fr','de'].includes(base)) return base;
  }
  return 'pt-PT';
}
export function readPreference() {
  try {
    const value = localStorage.getItem(key);
    return Object.hasOwn(languages,value) ? value : 'auto';
  } catch { return 'auto'; }
}
export function resolveLanguage(preference, preferences) {
  return Object.hasOwn(languages,preference) ? preference : detectLanguage(preferences);
}
export function getLanguage() {
  const hints = typeof navigator === 'undefined' ? [] : [...(navigator.languages || []), navigator.language];
  return resolveLanguage(readPreference(),hints);
}
export function savePreference(value) {
  if (value !== 'auto' && !Object.hasOwn(languages,value)) return false;
  try {
    if (value === 'auto') localStorage.removeItem(key); else localStorage.setItem(key,value);
    return true;
  } catch { return false; }
}
export function translate(text, language = getLanguage()) {
  if (typeof text !== 'string' || language === 'pt-PT') return text;
  return catalog[text]?.[language] || text;
}
export const t = translate;
