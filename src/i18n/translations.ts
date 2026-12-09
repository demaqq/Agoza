import { Language } from '../types';
import { UI_STRINGS, deepMerge, type UiStrings, type DeepPartial } from './ui';
import { getLoadedLocale } from './locales';

export { fmt } from './ui';

export interface BaseTranslations {
  appName: string;
  appTagline: string;
  navTreasures: string;
  navVault: string;
  navActivity: string;
  navUserDashboard: string;
  navAdminDashboard: string;
  listCollectible: string;
  heroHeadline: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  allRegions: string;
  escrowProtectedBadge: string;
  openToSwaps: string;
  filterSwapsOnly: string;
  listingPrice: string;
  makeOffer: string;
  viewAndBuy: string;
  conditionGrade: string;
  buyWithEscrow: string;
  proposeSwap: string;
  directChat: string;
  showContact: string;
  inspectionCode: string;
  myVaultTitle: string;
  escrowOrders: string;
  bargainsAndSwaps: string;
  savedWatchlist: string;
  myListings: string;
  liveActivityFeed: string;
  alertCenter: string;
  smsNotifications: string;
  emailNotifications: string;
  duplicateWarning: string;
  duplicateImageAllowedNote: string;
  prohibitedItemWarning: string;
  rarityFilter: string;
  historicalEra: string;
  physicalCondition: string;
  advancedFilters: string;
  instantSearch: string;
  resetFilters: string;
  rarityLevels: {
    all: string;
    common: string;
    uncommon: string;
    rare: string;
    ultraRare: string;
    unique: string;
  };
  eraPeriods: {
    all: string;
    ancient: string;
    imperial: string;
    vintage: string;
    millennium: string;
    modern: string;
  };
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
    appName: 'Agoza',
    appTagline: 'Ethiopia\'s Trusted Peer-to-Peer Marketplace',
    navTreasures: 'Explore Marketplace',
    navVault: 'My Vault',
    navActivity: 'Live Activity',
    navUserDashboard: 'My Dashboard',
    navAdminDashboard: 'Admin Panel',
    listCollectible: 'Post Ad Free',
    heroHeadline: 'Buy, Sell & Swap Anything Across Ethiopia',
    heroSubtitle: 'Ethiopia\'s premier verified marketplace for smartphones, vehicles, electronics, apartments, fashion, and home goods. Transact safely with buyer protection and safe meetup lounges.',
    searchPlaceholder: 'What are you looking for? (e.g. iPhone 15, Toyota RAV4, 2-Bed Bole Apartment)...',
    allRegions: 'All Ethiopia',
    escrowProtectedBadge: '100% Verified Protected',
    openToSwaps: 'Open to Swap',
    filterSwapsOnly: 'Swaps & Barter Only',
    listingPrice: 'Price',
    makeOffer: 'Make Offer',
    viewAndBuy: 'View & Contact',
    conditionGrade: 'Condition',
    buyWithEscrow: 'Buy with Buyer Safeguard',
    proposeSwap: 'Propose Item Swap',
    directChat: 'Direct Chat',
    showContact: 'Show Phone Number',
    inspectionCode: 'Private Inspection Code',
    myVaultTitle: 'Seller & Buyer Dashboard',
    escrowOrders: 'Verified Deals',
    bargainsAndSwaps: 'Offers & Swaps',
    savedWatchlist: 'Saved Items',
    myListings: 'My Active Ads',
    liveActivityFeed: 'Community Activity Feed',
    alertCenter: 'SMS & Email Alerts',
    smsNotifications: 'SMS Notifications',
    emailNotifications: 'Email Notifications',
    duplicateWarning: 'Duplicate Ad Blocked: You cannot post the exact same ad with an identical photo.',
    duplicateImageAllowedNote: 'Requirement: You cannot re-list the exact same item with identical photo. Please provide a new photo of your item to proceed.',
    prohibitedItemWarning: 'Safety Policy Violation: Drugs, narcotics, weapons, and harmful items are strictly prohibited on Agoza.',
    rarityFilter: 'Rarity',
    historicalEra: 'Model Year',
    physicalCondition: 'Physical Condition',
    advancedFilters: 'Advanced Filters',
    instantSearch: 'Instant Search',
    resetFilters: 'Reset All',
    rarityLevels: {
      all: 'All Availability',
      common: 'Standard',
      uncommon: 'Selected',
      rare: 'High Demand',
      ultraRare: 'Premium',
      unique: 'Custom / Bespoke',
    },
    eraPeriods: {
      all: 'All Years / Models',
      ancient: 'Pre-2015',
      imperial: '2015-2019',
      vintage: '2020-2021',
      millennium: '2022-2023',
      modern: '2024-2025 (Latest)',
    },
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
