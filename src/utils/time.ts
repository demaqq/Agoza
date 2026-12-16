import type { Language } from '../types';
import { getTranslations, fmt } from '../i18n/translations';

const ISO = /^\d{4}-\d{2}-\d{2}T/;
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
];

const formatters = new Map<string, Intl.RelativeTimeFormat | null>();

/**
 * "3 hours ago" / "ከ3 ሰዓቶች በፊት" / "3 saacadood kahor" for an ISO timestamp, in the UI
 * language. Non-ISO values (older cached data such as "14:20") are returned unchanged.
 */
export function relativeTime(value: string | undefined, lang: Language): string {
  if (!value) return '';
  if (!ISO.test(value)) {
    // Cached data from older builds stored the literal text "Just now".
    return value === 'Just now' ? getTranslations(lang).time.now : value;
  }
  const t = Date.parse(value);
  if (Number.isNaN(t)) return value;
  const seconds = (t - Date.now()) / 1000;

  // Use the browser's wording only when it really supports this language (Chrome ships
  // Amharic but falls back to English for Tigrinya, Afaan Oromoo and Somali).
  let intl = formatters.get(lang);
  if (intl === undefined) {
    try {
      const f = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
      intl = f.resolvedOptions().locale.split('-')[0] === lang ? f : null;
    } catch {
      intl = null;
    }
    formatters.set(lang, intl);
  }
  if (intl) {
    for (const [unit, size] of UNITS) {
      if (Math.abs(seconds) >= size) return intl.format(Math.round(seconds / size), unit);
    }
    return intl.format(0, 'second');
  }

  // Our own strings (past times only; future timestamps read as "just now").
  const w = getTranslations(lang).time;
  const ago = Math.max(0, -seconds);
  const n = (size: number) => Math.max(1, Math.floor(ago / size));
  if (ago < 60) return w.now;
  if (ago < 3600) return fmt(w.minutes, { n: n(60) });
  if (ago < 86400) return fmt(w.hours, { n: n(3600) });
  if (ago < 2 * 86400) return w.yesterday;
  if (ago < 7 * 86400) return fmt(w.days, { n: n(86400) });
  if (ago < 30 * 86400) return fmt(w.weeks, { n: n(7 * 86400) });
  if (ago < 365 * 86400) return fmt(w.months, { n: n(30 * 86400) });
  return fmt(w.years, { n: n(365 * 86400) });
}

/** ISO timestamp for now. */
export const nowIso = () => new Date().toISOString();
