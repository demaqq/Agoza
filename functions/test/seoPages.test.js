import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle, escapeHtml, jsonForScript, decodeFields, sitemapXml, injectListing, resetShellCache, clip } from '../seoPages.js';

const siteUrl = 'https://agoza.example';
const SHELL = `<!doctype html>
<html lang="en">
  <head>
    <!--seo:start (replaced on ad pages)-->
    <title>Agoza</title>
    <!--seo:end-->
  </head>
  <body><div id="root"></div></body>
</html>`;

const str = (v) => ({ stringValue: v });
const doc = (over = {}) => ({
  fields: {
    title: str('iPhone 13 <b>128GB</b>'),
    description: str('Clean phone, box included.'),
    priceETB: { integerValue: '45000' },
    category: str('phones'),
    condition: str('Used - Excellent'),
    status: str('active'),
    imageUrl: str('data:image/jpeg;base64,/9j/AAAA'),
    seller: { mapValue: { fields: { name: str('Abebe'), city: str('Addis Ababa'), phone: str('0911000000') } } },
    ...over,
  },
});

function fakeFetch(listing, { shellStatus = 200, queryRows = [] } = {}) {
  const calls = [];
  const f = async (url, init) => {
    calls.push({ url, init });
    if (url === `${siteUrl}/index.html`) return { ok: shellStatus === 200, status: shellStatus, text: async () => SHELL };
    if (url.endsWith(':runQuery')) return { ok: true, status: 200, json: async () => queryRows };
    if (listing === 'down') throw new Error('network');
    if (!listing) return { ok: false, status: 404, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => listing };
  };
  f.calls = calls;
  return f;
}
const get = (path, query = {}) => ({ method: 'GET', path, query });
const deps = (fetchImpl) => ({ siteUrl, projectId: 'demo-agoza', fetchImpl, now: Date.now() });

test('an ad page carries its own title, description, canonical, hreflang and Product data', async () => {
  resetShellCache();
  const r = await handle(get('/item/ad-1'), deps(fakeFetch(doc())));
  assert.equal(r.status, 200);
  const h = r.body;
  assert.match(h, /<title>iPhone 13 &lt;b&gt;128GB&lt;\/b&gt; · 45,000 Br \| Agoza<\/title>/);
  assert.match(h, /<meta name="description" content="45,000 Br · Addis Ababa\. Clean phone, box included\." \/>/);
  assert.match(h, /<link rel="canonical" href="https:\/\/agoza\.example\/item\/ad-1" \/>/);
  assert.match(h, /hreflang="am" href="https:\/\/agoza\.example\/item\/ad-1\?lang=am"/);
  assert.match(h, /hreflang="x-default"/);
  assert.match(h, /og:image" content="https:\/\/agoza\.example\/item\/ad-1\/image"/);
  assert.match(h, /<meta name="robots" content="index, follow" \/>/);
  const ld = JSON.parse(h.match(/application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(ld['@type'], 'Product');
  assert.equal(ld.offers.price, 45000);
  assert.equal(ld.offers.priceCurrency, 'ETB');
  assert.equal(ld.offers.availability, 'https://schema.org/InStock');
  assert.equal(ld.itemCondition, 'https://schema.org/UsedCondition');
  assert.equal(ld.aggregateRating, undefined);
  assert.ok(!h.includes('0911000000'), 'seller phone stays out of the page');
  assert.match(h, /<div id="root"><main[^>]*><h1[^>]*>iPhone 13 &lt;b&gt;/);
  assert.match(r.headers['Cache-Control'], /max-age=300/);
});

test('ad text cannot break out of tags or the JSON-LD script', async () => {
  resetShellCache();
  const evil = '</script><script>alert(1)</script>"><img src=x onerror=alert(1)> $& $\' $`';
  const r = await handle(get('/item/ad-2'), deps(fakeFetch(doc({ title: str(evil), description: str(evil) }))));
  assert.equal(r.status, 200);
  assert.ok(!r.body.includes('<script>alert(1)'));
  assert.ok(!r.body.includes('<img src=x'));
  assert.ok(r.body.includes('$&amp; $&#39;'), 'dollar patterns are kept as text, not expanded');
  assert.equal((r.body.match(/<\/script>/g) || []).length, 1);
});

test('language versions set <html lang> and the canonical', async () => {
  resetShellCache();
  const r = await handle(get('/item/ad-1', { lang: 'am' }), deps(fakeFetch(doc())));
  assert.match(r.body, /<html lang="am"/);
  assert.match(r.body, /rel="canonical" href="https:\/\/agoza\.example\/item\/ad-1\?lang=am"/);
  const bad = await handle(get('/item/ad-1', { lang: '"><x' }), deps(fakeFetch(doc())));
  assert.match(bad.body, /<html lang="en"/);
});

test('missing, deleted, flagged and malformed ads are 404 and noindex', async () => {
  for (const [path, listing] of [
    ['/item/nope', null],
    ['/item/ad-3', doc({ status: str('deleted') })],
    ['/item/ad-4', doc({ moderationStatus: str('flagged') })],
    ['/item/..%2Fusers%2Fx', doc()],
    ['/item/%E0%A4%A', doc()],
  ]) {
    resetShellCache();
    const f = fakeFetch(listing);
    const r = await handle(get(path), deps(f));
    assert.equal(r.status, 404, path);
    assert.match(String(r.body), /noindex/, path);
    assert.ok(f.calls.every((c) => !c.url.includes('users')), 'never reads outside listings');
  }
});

test('sold ads open but are noindex', async () => {
  resetShellCache();
  const r = await handle(get('/item/ad-5'), deps(fakeFetch(doc({ status: str('sold') }))));
  assert.equal(r.status, 200);
  assert.match(r.body, /noindex, follow/);
  assert.match(r.body, /SoldOut/);
});

test('Firestore down: the app still loads, briefly cached', async () => {
  resetShellCache();
  const r = await handle(get('/item/ad-1'), deps(fakeFetch('down')));
  assert.equal(r.status, 200);
  assert.equal(r.body, SHELL);
  assert.match(r.headers['Cache-Control'], /max-age=60/);
});

test('image endpoint serves only jpeg/png/webp thumbnails, sandboxed', async () => {
  const ok = await handle(get('/item/ad-1/image'), deps(fakeFetch(doc())));
  assert.equal(ok.status, 200);
  assert.equal(ok.headers['Content-Type'], 'image/jpeg');
  assert.equal(ok.headers['X-Content-Type-Options'], 'nosniff');
  assert.match(ok.headers['Content-Security-Policy'], /sandbox/);
  assert.ok(Buffer.isBuffer(ok.body));
  const svg = await handle(get('/item/ad-1/image'), deps(fakeFetch(doc({ imageUrl: str('data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=') }))));
  assert.equal(svg.status, 404);
  const html = await handle(get('/item/ad-1/image'), deps(fakeFetch(doc({ imageUrl: str('data:text/html;base64,PGgxPg==') }))));
  assert.equal(html.status, 404);
  const flagged = await handle(get('/item/ad-1/image'), deps(fakeFetch(doc({ moderationStatus: str('flagged') }))));
  assert.equal(flagged.status, 404);
});

test('https photos are used directly', async () => {
  resetShellCache();
  const r = await handle(get('/item/ad-1'), deps(fakeFetch(doc({ imageUrl: str('https://images.example/p.jpg') }))));
  assert.match(r.body, /og:image" content="https:\/\/images\.example\/p\.jpg"/);
});

test('sitemap lists home and public ads only', async () => {
  const row = (id, fields) => ({ document: { name: `projects/p/databases/(default)/documents/listings/${id}`, fields } });
  const rows = [
    row('ad-a', { status: str('active'), listedAt: str('2026-12-01T10:00:00Z') }),
    row('ad-b', { status: str('sold') }),
    row('ad-c', { status: str('active'), moderationStatus: str('flagged') }),
    row('ad-d', { status: str('in-escrow'), updatedAt: { timestampValue: '2026-12-20T08:00:00Z' } }),
    { readTime: 'x' },
  ];
  const f = fakeFetch(null, { queryRows: rows });
  const r = await handle(get('/sitemap.xml'), deps(f));
  assert.equal(r.status, 200);
  assert.match(r.headers['Content-Type'], /xml/);
  assert.match(r.body, /<loc>https:\/\/agoza\.example\/<\/loc>/);
  assert.match(r.body, /item\/ad-a<\/loc><lastmod>2026-12-01<\/lastmod>/);
  assert.match(r.body, /item\/ad-d<\/loc><lastmod>2026-12-20<\/lastmod>/);
  assert.ok(!r.body.includes('ad-b') && !r.body.includes('ad-c'));
  const q = JSON.parse(f.calls[0].init.body).structuredQuery;
  assert.equal(q.limit, 1000);
});

test('only GET and HEAD', async () => {
  const r = await handle({ method: 'POST', path: '/item/ad-1' }, deps(fakeFetch(doc())));
  assert.equal(r.status, 405);
});

test('helpers', () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  assert.ok(!jsonForScript({ a: '</script>' }).includes('</'));
  assert.deepEqual(decodeFields({ n: { doubleValue: 1.5 }, a: { arrayValue: { values: [str('x')] } }, z: { nullValue: null } }), { n: 1.5, a: ['x'], z: null });
  assert.equal(clip('word '.repeat(100), 20).length <= 20, true);
  assert.ok(sitemapXml([{ id: 'bad id', status: 'active' }], siteUrl).split('<url>').length === 2);
  assert.ok(!injectListing(SHELL, null, { siteUrl, lang: 'en' }).includes('seo:start ('));
});
