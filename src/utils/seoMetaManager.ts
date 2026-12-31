/**
 * seoMetaManager — keeps the page's <head> in step with what is on screen:
 * title, description, canonical address, language versions (hreflang), Open Graph
 * and Twitter tags, and Product structured data for an open ad.
 *
 * The first HTML of an ad page comes from functions/seoPages.js, which writes the
 * same tags on the server for search engines and link previews that don't run
 * JavaScript. Keep the wording of the two in step.
 */
import type { Collectible, Language } from '../types';
import { listingPath } from './listingUrl.ts';

export interface MetaSnapshot {
  title: string;
  description: string;
  canonicalUrl: string;
  isItemSpecific: boolean;
  ogImage: string;
  ogType: string;
  robots: string;
  schemaJson: string;
}

export const SEO_LANGUAGES: Language[] = ['en', 'am', 'ti', 'om', 'so'];
const SITE_NAME = 'Agoza (አጎዛ)';
const DEFAULT_IMAGE_PATH = '/og-image.png';
const MAX_DESCRIPTION = 160;

/** Text cut to `max` characters at a word break, with an ellipsis when cut. */
export function clip(text: string, max = MAX_DESCRIPTION): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

/** 12000 -> "12,000 Br" (the app's own Birr format). */
export function birr(priceETB: number): string {
  return `${Math.round(Number.isFinite(priceETB) ? priceETB : 0).toLocaleString('en-US')} Br`;
}

/** Address of a page in a language: English has no ?lang=. */
export function pageUrl(origin: string, path: string, lang: Language): string {
  const u = new URL(path, origin);
  if (lang !== 'en') u.searchParams.set('lang', lang);
  return u.toString();
}

const SCHEMA_CONDITION: Record<string, string> = {
  'Brand New': 'https://schema.org/NewCondition',
  Refurbished: 'https://schema.org/RefurbishedCondition',
};

/** schema.org Product for one ad. States only what the ad says; no ratings or guarantees. */
export function productSchema(item: Collectible, url: string, image: string) {
  const availability =
    item.status === 'sold' || item.status === 'traded'
      ? 'https://schema.org/SoldOut'
      : item.status === 'in-escrow'
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.title,
    description: clip(item.description || item.title, 500),
    image: image ? [image] : undefined,
    url,
    category: item.category,
    itemCondition: SCHEMA_CONDITION[item.condition] || 'https://schema.org/UsedCondition',
    offers: {
      '@type': 'Offer',
      url,
      price: Math.round(item.priceETB),
      priceCurrency: 'ETB',
      availability,
      seller: item.seller?.name ? { '@type': 'Person', name: item.seller.name } : undefined,
      areaServed: item.seller?.city ? { '@type': 'City', name: item.seller.city } : undefined,
    },
  };
}

/** What the head should say for the current screen. */
export function updatePageMeta(
  selectedCollectible: Collectible | null,
  lang: Language = 'en',
  home?: { title?: string; description?: string },
  origin: string = typeof window !== 'undefined' ? window.location.origin : ''
): MetaSnapshot {
  const defaults = captureDefaults();
  const item = selectedCollectible;
  const path = item ? listingPath(item.id) : '/';
  const canonicalUrl = pageUrl(origin, path, lang);
  const defaultImage = new URL(DEFAULT_IMAGE_PATH, origin).toString();

  if (!item) {
    const english = lang === 'en';
    return {
      title: !english && home?.title ? `${SITE_NAME} | ${home.title}` : defaults.title,
      description: !english && home?.description ? clip(home.description) : defaults.description,
      canonicalUrl,
      isItemSpecific: false,
      ogImage: defaultImage,
      ogType: 'website',
      robots: 'index, follow',
      schemaJson: '',
    };
  }

  // Search results and link previews show the price in Birr, whatever currency the visitor picked.
  const price = birr(item.priceETB);
  const place = item.seller?.city || item.seller?.location || '';
  const image = /^https:\/\//.test(item.imageUrl || '') ? item.imageUrl : defaultImage;
  return {
    title: `${clip(item.title, 70)} · ${price} | Agoza`,
    description: clip([price, place].filter(Boolean).join(' · ') + '. ' + (item.description || '')),
    canonicalUrl,
    isItemSpecific: true,
    ogImage: image,
    ogType: 'product',
    // Sold ads drop out of search results; their link still opens.
    robots: item.status === 'sold' || item.status === 'traded' ? 'noindex, follow' : 'index, follow',
    schemaJson: JSON.stringify(productSchema(item, canonicalUrl, image)),
  };
}

let defaultsCache: { title: string; description: string } | null = null;
/** The English title and description written in index.html, read once. */
function captureDefaults() {
  if (defaultsCache) return defaultsCache;
  if (typeof document === 'undefined') return { title: SITE_NAME, description: '' };
  defaultsCache = {
    title: document.title || SITE_NAME,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
  };
  return defaultsCache;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(sel);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Write a snapshot into document.head. `path` is the page's path without ?lang=. */
export function applyPageMeta(meta: MetaSnapshot, path: string, origin: string = window.location.origin) {
  document.title = meta.title;
  setMeta('name', 'description', meta.description);
  setMeta('name', 'robots', meta.robots);
  setLink('canonical', meta.canonicalUrl);
  for (const l of SEO_LANGUAGES) setLink('alternate', pageUrl(origin, path, l), l);
  setLink('alternate', pageUrl(origin, path, 'en'), 'x-default');
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', meta.canonicalUrl);
  setMeta('property', 'og:type', meta.ogType);
  setMeta('property', 'og:image', meta.ogImage);
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'twitter:image', meta.ogImage);

  const id = 'listing-structured-data';
  const existing = document.getElementById(id);
  if (!meta.schemaJson) {
    existing?.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = id;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = meta.schemaJson;
  if (!existing) document.head.appendChild(script);
}
