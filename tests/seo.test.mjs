// Ad links, page metadata and the build-time SEO plugin. Plain Node 22.18+, no extra packages.
import test from 'node:test';
import assert from 'node:assert/strict';
import { linkedListingId, urlForListing, shareUrlForListing, isListingId } from '../src/utils/listingUrl.ts';
import { updatePageMeta, clip, pageUrl } from '../src/utils/seoMetaManager.ts';
import { siteUrlFrom, resolveSiteUrl, robotsTxt } from '../vite-seo-plugin.ts';

const loc = (href) => new URL(href);

test('ad links: /item/<id> and the older ?item=<id> both open the ad', () => {
  assert.equal(linkedListingId(loc('https://a.et/item/ad-12')), 'ad-12');
  assert.equal(linkedListingId(loc('https://a.et/item/ad-12/')), 'ad-12');
  assert.equal(linkedListingId(loc('https://a.et/?item=ad-12&lang=am')), 'ad-12');
  assert.equal(linkedListingId(loc('https://a.et/')), null);
  assert.equal(linkedListingId(loc('https://a.et/item/..%2Fusers')), null);
  assert.equal(linkedListingId(loc('https://a.et/item/%E0%A4%A')), null);
  assert.equal(isListingId('x'.repeat(129)), false);
});

test('address bar follows the open ad and keeps ?lang=', () => {
  assert.equal(urlForListing('https://a.et/?lang=am', 'ad-1'), 'https://a.et/item/ad-1?lang=am');
  assert.equal(urlForListing('https://a.et/item/ad-1?lang=am', null), 'https://a.et/?lang=am');
  assert.equal(urlForListing('https://a.et/?item=ad-1#x', 'ad-1'), 'https://a.et/item/ad-1');
  assert.equal(urlForListing('https://a.et/?item=ad-1', null), 'https://a.et/');
  assert.equal(shareUrlForListing('https://a.et', 'ad-1'), 'https://a.et/item/ad-1');
});

const item = {
  id: 'ad-1', title: 'Toyota Vitz 2012', description: 'One owner. '.repeat(40), priceETB: 1250000,
  category: 'vehicles', condition: 'Used - Good', status: 'active', imageUrl: 'data:image/jpeg;base64,AAAA',
  seller: { id: 'u1', name: 'Sara', city: 'Adama', location: 'Adama', phone: '0911', rating: 0, totalTrades: 0 },
};

test('ad metadata: Birr price, city, canonical, Product data without phone or ratings', () => {
  const m = updatePageMeta(item, 'en', undefined, 'https://a.et');
  assert.equal(m.title, 'Toyota Vitz 2012 · 1,250,000 Br | Agoza');
  assert.ok(m.description.startsWith('1,250,000 Br · Adama. One owner.'));
  assert.ok(m.description.length <= 160);
  assert.equal(m.canonicalUrl, 'https://a.et/item/ad-1');
  assert.equal(m.ogImage, 'https://a.et/og-image.png', 'data: photos are not usable in previews');
  const ld = JSON.parse(m.schemaJson);
  assert.equal(ld.offers.price, 1250000);
  assert.equal(ld.offers.priceCurrency, 'ETB');
  assert.ok(!m.schemaJson.includes('0911'));
  assert.ok(!('aggregateRating' in ld));
  assert.equal(updatePageMeta({ ...item, status: 'sold' }, 'en', undefined, 'https://a.et').robots, 'noindex, follow');
  assert.equal(updatePageMeta(item, 'am', undefined, 'https://a.et').canonicalUrl, 'https://a.et/item/ad-1?lang=am');
});

test('home metadata uses the translated headline outside English', () => {
  const m = updatePageMeta(null, 'am', { title: 'ይግዙ ይሽጡ', description: 'ስልኮች' }, 'https://a.et');
  assert.equal(m.title, 'Agoza (አጎዛ) | ይግዙ ይሽጡ');
  assert.equal(m.canonicalUrl, 'https://a.et/?lang=am');
  assert.equal(m.schemaJson, '');
  assert.equal(pageUrl('https://a.et', '/', 'en'), 'https://a.et/');
  assert.equal(clip('short'), 'short');
});

test('build plugin: real address filled in, placeholder never published', () => {
  assert.equal(siteUrlFrom('https://agoza.et/'), 'https://agoza.et');
  assert.equal(siteUrlFrom('MY_APP_URL'), '');
  assert.equal(siteUrlFrom('javascript:alert(1)'), '');
  const html = '<link rel="canonical" href="__SITE_URL__/" />\n<meta name="x" content="y" />\n<script type="application/ld+json">{"url":"__SITE_URL__/"}</script>\n<script type="module" src="/m.js"></script>';
  assert.equal(resolveSiteUrl(html, 'https://agoza.et').includes('https://agoza.et/'), true);
  const none = resolveSiteUrl(html, '');
  assert.ok(!none.includes('__SITE_URL__'));
  assert.ok(none.includes('<meta name="x"') && none.includes('src="/m.js"'));
  assert.ok(robotsTxt('https://agoza.et').includes('Sitemap: https://agoza.et/sitemap.xml'));
  assert.ok(!robotsTxt('').includes('Sitemap'));
});
