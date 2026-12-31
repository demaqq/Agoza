/**
 * On-demand language packs. English ships with the app; every other language is
 * a separate chunk downloaded only when that language is selected, so most
 * visitors don't download ~120 KB of strings they never see.
 */
import type { Language } from '../../types';

export type LocalePack = typeof import('./am');

const loaders: Record<Exclude<Language, 'en'>, () => Promise<LocalePack>> = {
  am: () => import('./am'),
  ti: () => import('./ti'),
  om: () => import('./om'),
  so: () => import('./so'),
};

const loaded = new Map<Language, LocalePack>();
const pending = new Map<Language, Promise<void>>();

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'am', 'ti', 'om', 'so'];

/** The pack for `lang` if it has already been downloaded (undefined for English). */
export function getLoadedLocale(lang: Language): LocalePack | undefined {
  return loaded.get(lang);
}

export function isLocaleReady(lang: Language): boolean {
  return lang === 'en' || loaded.has(lang);
}

/** Download a language pack (no-op for English or when already loaded). */
export function loadLocale(lang: Language): Promise<void> {
  if (lang === 'en' || loaded.has(lang)) return Promise.resolve();
  const existing = pending.get(lang);
  if (existing) return existing;
  const p = loaders[lang as Exclude<Language, 'en'>]()
    .then((pack) => {
      loaded.set(lang, pack);
    })
    .catch((e) => {
      console.warn(`[i18n] could not load "${lang}", using English`, e);
    })
    .finally(() => pending.delete(lang));
  pending.set(lang, p);
  return p;
}

/** Language to start in: ?lang= in the address, else the saved choice, else the browser's language if supported, else English. */
export function initialLanguage(): Language {
  try {
    // Links like /?lang=am (used for search engines' language versions) open in that language.
    const fromUrl = new URLSearchParams(window.location.search).get('lang') as Language | null;
    if (fromUrl && SUPPORTED_LANGUAGES.includes(fromUrl)) return fromUrl;
  } catch {
    /* no window (tests) */
  }
  try {
    const saved = localStorage.getItem('agoza_language') as Language | null;
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) return saved;
  } catch {
    /* storage blocked */
  }
  const browser = (typeof navigator !== 'undefined' ? navigator.language || 'en' : 'en').slice(0, 2) as Language;
  return SUPPORTED_LANGUAGES.includes(browser) ? browser : 'en';
}
