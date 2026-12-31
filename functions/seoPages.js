/**
 * Server-side pages for search engines and link previews, kept free of Firebase
 * imports so it can be tested with plain Node (`npm test`).
 *
 * Firebase Hosting sends these paths here (see firebase.json):
 *   /item/<id>        the app's page, with that ad's title, description, photo,
 *                     canonical link, language versions and Product data in <head>,
 *                     and its text in the page, for crawlers that don't run JavaScript.
 *   /item/<id>/image  the ad's thumbnail as an image file, for og:image (ads keep
 *                     photos as data: URLs, which link previews can't use).
 *   /sitemap.xml      the home page and the newest active ads.
 *
 * Ads are read with Firestore's REST API without credentials, so the security rules
 * apply exactly as for a signed-out visitor (listings are public). Nothing is written.
 * Keep the wording in step with src/utils/seoMetaManager.ts.
 */

export const LANGS = ['en', 'am', 'ti', 'om', 'so'];
export const SITEMAP_LIMIT = 1000;
const ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const IMAGE_RE = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;
const MAX_IMAGE_BYTES = 1_000_000;
const SHELL_TTL_MS = 5 * 60_000;

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

// ---- escaping ----
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
/** JSON for inside <script>: a listing title can't close the tag. */
export function jsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function clip(text, max = 160) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

export function birr(n) {
  const v = Number.isFinite(n) ? n : 0;
  return `${Math.round(v).toLocaleString('en-US')} Br`;
}

export function pageUrl(siteUrl, path, lang) {
  const u = new URL(path, siteUrl);
  if (lang && lang !== 'en') u.searchParams.set('lang', lang);
  return u.toString();
}

// ---- Firestore REST values -> plain JS ----
export function decodeValue(v) {
  if (!v || typeof v !== 'object') return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('mapValue' in v) return decodeFields(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(decodeValue);
  return undefined;
}
export function decodeFields(fields) {
  const out = {};
  for (const [k, v] of Object.entries(fields || {})) out[k] = decodeValue(v);
  return out;
}

const docsBase = (projectId) =>
  `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;

/** One ad, or null when it doesn't exist. Throws when Firestore can't be reached. */
export async function fetchListing(id, { projectId, fetchImpl = fetch }) {
  const res = await fetchImpl(`${docsBase(projectId)}/listings/${encodeURIComponent(id)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`firestore ${res.status}`);
  const doc = await res.json();
  return { id, ...decodeFields(doc.fields) };
}

/** Newest ads (id, status, moderation, dates only). */
export async function fetchRecentListings({ projectId, fetchImpl = fetch, limit = SITEMAP_LIMIT }) {
  const res = await fetchImpl(`${docsBase(projectId)}:runQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'listings' }],
        select: { fields: ['status', 'moderationStatus', 'listedAt', 'updatedAt'].map((fieldPath) => ({ fieldPath })) },
        orderBy: [{ field: { fieldPath: 'listedAt' }, direction: 'DESCENDING' }],
        limit,
      },
    }),
  });
  if (!res.ok) throw new Error(`firestore ${res.status}`);
  const rows = await res.json();
  return (Array.isArray(rows) ? rows : [])
    .filter((r) => r.document)
    .map((r) => ({ id: r.document.name.split('/').pop(), ...decodeFields(r.document.fields) }));
}

/** Ads that may appear in search: live and not hidden by a moderator. */
export function isPublic(item) {
  return !!item && (item.status === 'active' || item.status === 'in-escrow') && item.moderationStatus !== 'flagged';
}

// ---- page building ----
const SCHEMA_CONDITION = {
  'Brand New': 'https://schema.org/NewCondition',
  Refurbished: 'https://schema.org/RefurbishedCondition',
};

export function productSchema(item, url, image) {
  const availability =
    item.status === 'sold' || item.status === 'traded'
      ? 'https://schema.org/SoldOut'
      : item.status === 'in-escrow'
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: String(item.title || ''),
    description: clip(item.description || item.title, 500),
    image: image ? [image] : undefined,
    url,
    category: item.category,
    itemCondition: SCHEMA_CONDITION[item.condition] || 'https://schema.org/UsedCondition',
    offers: {
      '@type': 'Offer',
      url,
      price: Math.round(Number(item.priceETB) || 0),
      priceCurrency: 'ETB',
      availability,
      seller: item.seller?.name ? { '@type': 'Person', name: String(item.seller.name) } : undefined,
      areaServed: item.seller?.city ? { '@type': 'City', name: String(item.seller.city) } : undefined,
    },
  };
}

function imageFor(item, siteUrl) {
  const src = String(item.imageUrl || '');
  if (/^https:\/\//.test(src)) return src;
  if (IMAGE_RE.test(src)) return `${siteUrl}/item/${encodeURIComponent(item.id)}/image`;
  return `${siteUrl}/og-image.png`;
}

/** The head tags for one ad (or a "not found" page when item is null). */
export function listingHead(item, { siteUrl, lang }) {
  if (!item) {
    return [
      '<title>Ad not found | Agoza (አጎዛ)</title>',
      '<meta name="robots" content="noindex" />',
    ].join('\n    ');
  }
  const path = `/item/${encodeURIComponent(item.id)}`;
  const canonical = pageUrl(siteUrl, path, lang);
  const price = birr(Number(item.priceETB));
  const place = item.seller?.city || item.seller?.location || '';
  const title = `${clip(item.title, 70)} · ${price} | Agoza`;
  const description = clip([price, place].filter(Boolean).join(' · ') + '. ' + (item.description || ''));
  const image = imageFor(item, siteUrl);
  const indexable = isPublic(item);
  const e = escapeHtml;
  return [
    `<title>${e(title)}</title>`,
    `<meta name="description" content="${e(description)}" />`,
    `<meta name="robots" content="${indexable ? 'index, follow' : 'noindex, follow'}" />`,
    `<link rel="canonical" href="${e(canonical)}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${e(pageUrl(siteUrl, path, l))}" />`),
    `<link rel="alternate" hreflang="x-default" href="${e(pageUrl(siteUrl, path, 'en'))}" />`,
    '<meta property="og:site_name" content="Agoza (አጎዛ)" />',
    '<meta property="og:type" content="product" />',
    `<meta property="og:title" content="${e(title)}" />`,
    `<meta property="og:description" content="${e(description)}" />`,
    `<meta property="og:url" content="${e(canonical)}" />`,
    `<meta property="og:image" content="${e(image)}" />`,
    `<meta property="og:image:alt" content="${e(clip(item.title, 100))}" />`,
    `<meta property="product:price:amount" content="${Math.round(Number(item.priceETB) || 0)}" />`,
    '<meta property="product:price:currency" content="ETB" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${e(title)}" />`,
    `<meta name="twitter:description" content="${e(description)}" />`,
    `<meta name="twitter:image" content="${e(image)}" />`,
    `<script id="listing-structured-data" type="application/ld+json">${jsonForScript(productSchema(item, canonical, image))}</script>`,
  ].join('\n    ');
}

/** The ad as plain HTML inside #root; React replaces it when the app starts. */
export function listingBody(item) {
  if (!item) return '';
  const e = escapeHtml;
  const place = item.seller?.city || item.seller?.location || '';
  return (
    '<main class="max-w-3xl mx-auto p-6">' +
    `<h1 class="text-2xl font-bold">${e(item.title)}</h1>` +
    `<p>${e(birr(Number(item.priceETB)))}${place ? ` · ${e(place)}` : ''}</p>` +
    `<p>${e(clip(item.description, 1000))}</p>` +
    '</main>'
  );
}

/** Put an ad's head tags and text into the app's index.html. */
export function injectListing(shell, item, { siteUrl, lang }) {
  // Replacer functions, not strings: ad text may contain "$&" or "$'", which a string replacement would expand.
  const head = `<!--seo:start-->\n    ${listingHead(item, { siteUrl, lang })}\n    <!--seo:end-->`;
  const body = `<div id="root">${listingBody(item)}</div>`;
  return shell
    .replace(/<!--seo:start[\s\S]*?<!--seo:end-->/, () => head)
    .replace(/<html lang="[^"]*"/, () => `<html lang="${LANGS.includes(lang) ? lang : 'en'}"`)
    .replace('<div id="root"></div>', () => body);
}

export function sitemapXml(items, siteUrl) {
  const e = escapeHtml;
  const urls = [`  <url><loc>${e(siteUrl)}/</loc><changefreq>hourly</changefreq></url>`];
  for (const it of items) {
    if (!isPublic(it) || !ID_RE.test(it.id)) continue;
    const when = String(it.updatedAt || it.listedAt || '').slice(0, 10);
    const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(when) ? `<lastmod>${when}</lastmod>` : '';
    urls.push(`  <url><loc>${e(siteUrl)}/item/${encodeURIComponent(it.id)}</loc>${lastmod}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// ---- request handling ----
let shellCache = { html: '', at: 0 };
/** The built index.html, read from Hosting itself (a real file, so it isn't sent back here). */
async function loadShell(siteUrl, fetchImpl, now) {
  if (shellCache.html && now - shellCache.at < SHELL_TTL_MS) return shellCache.html;
  const res = await fetchImpl(`${siteUrl}/index.html`);
  if (!res.ok) throw new Error(`shell ${res.status}`);
  shellCache = { html: await res.text(), at: now };
  return shellCache.html;
}
export function resetShellCache() {
  shellCache = { html: '', at: 0 };
}

const html = (status, body, maxAge) => ({
  status,
  headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': `public, max-age=${maxAge}, s-maxage=${maxAge * 2}` },
  body,
});

/**
 * @param {{method:string, path:string, query?:Record<string,any>}} req
 * @param {{siteUrl:string, projectId:string, fetchImpl?:typeof fetch, now?:number}} deps
 * @returns {Promise<{status:number, headers:Record<string,string>, body:string|Buffer}>}
 */
export async function handle(req, deps) {
  const fetchImpl = deps.fetchImpl || fetch;
  const siteUrl = String(deps.siteUrl || '').replace(/\/$/, '');
  const now = deps.now ?? Date.now();
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return { status: 405, headers: { ...SECURITY_HEADERS, Allow: 'GET, HEAD' }, body: '' };
  }
  const lang = LANGS.includes(String(req.query?.lang)) ? String(req.query.lang) : 'en';

  if (req.path === '/sitemap.xml') {
    try {
      const items = await fetchRecentListings({ projectId: deps.projectId, fetchImpl });
      return {
        status: 200,
        headers: { ...SECURITY_HEADERS, 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
        body: sitemapXml(items, siteUrl),
      };
    } catch {
      return { status: 503, headers: { ...SECURITY_HEADERS, 'Retry-After': '600' }, body: '' };
    }
  }

  const m = String(req.path || '').match(/^\/item\/([^/]+)(\/image)?\/?$/);
  const id = m ? safeDecode(m[1]) : null;
  const wantsImage = !!m?.[2];

  if (!id || !ID_RE.test(id)) return notFound(siteUrl, fetchImpl, now, wantsImage, lang);

  let item;
  try {
    item = await fetchListing(id, { projectId: deps.projectId, fetchImpl });
  } catch {
    item = undefined; // Firestore unreachable: still serve the app, without the ad's tags
  }
  const hidden = item && (item.status === 'deleted' || item.moderationStatus === 'flagged');

  if (wantsImage) {
    const match = item && !hidden ? IMAGE_RE.exec(String(item.imageUrl || '')) : null;
    if (!match) return { status: 404, headers: { ...SECURITY_HEADERS, 'Cache-Control': 'public, max-age=300' }, body: '' };
    const bytes = Buffer.from(match[2], 'base64');
    if (bytes.length > MAX_IMAGE_BYTES) return { status: 404, headers: { ...SECURITY_HEADERS }, body: '' };
    return {
      status: 200,
      headers: {
        ...SECURITY_HEADERS,
        'Content-Type': match[1],
        'Content-Security-Policy': "default-src 'none'; sandbox",
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
      body: bytes,
    };
  }

  if (item === null || hidden) return notFound(siteUrl, fetchImpl, now, false, lang);

  let shell;
  try {
    shell = await loadShell(siteUrl, fetchImpl, now);
  } catch {
    return { status: 503, headers: { ...SECURITY_HEADERS, 'Retry-After': '60' }, body: 'Agoza is busy. Please reload in a minute.' };
  }
  if (item === undefined) return html(200, shell, 60);
  return html(200, injectListing(shell, item, { siteUrl, lang }), 300);
}

async function notFound(siteUrl, fetchImpl, now, image, lang) {
  if (image) return { status: 404, headers: { ...SECURITY_HEADERS }, body: '' };
  try {
    const shell = await loadShell(siteUrl, fetchImpl, now);
    // The app still opens (and shows the marketplace); search engines drop the address.
    return html(404, injectListing(shell, null, { siteUrl, lang }), 300);
  } catch {
    return { status: 404, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' }, body: 'Not found' };
  }
}

function safeDecode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return null;
  }
}
