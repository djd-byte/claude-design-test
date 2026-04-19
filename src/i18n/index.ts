import { createI18n } from 'vue-i18n';
import en from './en';
import uk from './uk';
import type { Locale } from '@/types';

const STORAGE_KEY = 'nam.locale';

function initialLocale(): Locale {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
  if (stored === 'en' || stored === 'uk') return stored;
  const nav = typeof navigator !== 'undefined' ? navigator.language.toLowerCase() : 'en';
  return nav.startsWith('uk') ? 'uk' : 'en';
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: { en, uk }
});

export function setLocale(l: Locale) {
  (i18n.global.locale as any).value = l;
  try {
    localStorage.setItem(STORAGE_KEY, l);
  } catch {}
  document.documentElement.lang = l;
}
