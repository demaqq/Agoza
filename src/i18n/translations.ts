import { Language } from '../types';
import { UI_STRINGS, deepMerge, type UiStrings, type DeepPartial } from './ui';
import { getLoadedLocale } from './locales';

export { fmt } from './ui';

export interface BaseTranslations {
  appTagline: string;
  navUserDashboard: string;
  listCollectible: string;
  heroHeadline: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  openToSwaps: string;
  filterSwapsOnly: string;
  listingPrice: string;
  makeOffer: string;
  viewAndBuy: string;
  buyWithEscrow: string;
  proposeSwap: string;
  showContact: string;
  inspectionCode: string;
  escrowOrders: string;
  liveActivityFeed: string;
  alertCenter: string;
  duplicateWarning: string;
  prohibitedItemWarning: string;
  physicalCondition: string;
  resetFilters: string;
  categories: {
    all: string;
    art?: string;
    phones: string;
    electronics: string;
    vehicles: string;
    property: string;
    fashion: string;
    home: string;
    agriculture: string;
    books?: string;
    jobs: string;
  };
}

export type Translations = BaseTranslations & UiStrings;

const BASE: { en: BaseTranslations } = {
  en: {
    appTagline: 'Ethiopia\'s Trusted Peer-to-Peer Marketplace',
    navUserDashboard: 'My Dashboard',
    listCollectible: 'Post Ad Free',
    heroHeadline: 'Buy, Sell & Swap Anything Across Ethiopia',
    heroSubtitle: 'Phones, electronics, vehicles, fashion, real estate and more — traded safely across Ethiopia. Inspect every item before you pay.',
    searchPlaceholder: 'What are you looking for? (e.g. iPhone 15, Toyota RAV4, 2-Bed Bole Apartment)...',
    openToSwaps: 'Open to Swap',
    filterSwapsOnly: 'Swaps & Barter Only',
    listingPrice: 'Price',
    makeOffer: 'Make Offer',
    viewAndBuy: 'View & Contact',
    buyWithEscrow: 'Reserve this item',
    proposeSwap: 'Propose Item Swap',
    showContact: 'Show Phone Number',
    inspectionCode: 'Private Inspection Code',
    escrowOrders: 'Verified Deals',
    liveActivityFeed: 'Community Activity Feed',
    alertCenter: 'SMS & Email Alerts',
    duplicateWarning: 'Duplicate Ad Blocked: You cannot post the exact same ad with an identical photo.',
    prohibitedItemWarning: 'Safety Policy Violation: Drugs, narcotics, weapons, and harmful items are strictly prohibited on Agoza.',
    physicalCondition: 'Physical Condition',
    resetFilters: 'Reset All',
    categories: {
      all: 'All Categories',
      phones: 'Phones & Tablets',
      electronics: 'Electronics & Laptops',
      vehicles: 'Cars & Vehicles',
      property: 'Property & Real Estate',
      fashion: 'Fashion & Clothes',
      home: 'Home & Furniture',
      agriculture: 'Agri & Food',
      jobs: 'Jobs & Services',
    },
  },
};

const cache = new Map<Language, Translations>();

/**
 * Full translation table for `lang`, with English filling any missing keys.
 * Until a language pack has downloaded (see i18n/locales), this returns English.
 */
export function getTranslations(lang: Language): Translations {
  const hit = cache.get(lang);
  if (hit) return hit;
  const enFull: Translations = { ...BASE.en, ...UI_STRINGS.en };
  if (lang === 'en') {
    cache.set('en', enFull);
    return enFull;
  }
  const pack = getLoadedLocale(lang);
  if (!pack) return enFull; // not downloaded yet; don't cache so it upgrades once loaded
  const result = deepMerge(enFull, { ...pack.base, ...pack.ui } as DeepPartial<Translations>);
  cache.set(lang, result);
  return result;
}

/** BCP-47 tags for <html lang> and Intl formatting. */
export const LANGUAGE_LOCALES: Record<Language, string> = {
  en: 'en-ET',
  am: 'am-ET',
  ti: 'ti-ET',
  om: 'om-ET',
  so: 'so-ET',
};
