/**
 * Ad links. An ad lives at /item/<id>; the older /?item=<id> form still opens it.
 * Firebase Hosting sends /item/* to the seoPages function, which adds the ad's own
 * title, description, photo and structured data for search engines and link previews
 * (see functions/seoPages.js). Without that function the page is the normal app.
 */

const ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

export function isListingId(id: string | null | undefined): id is string {
  return typeof id === 'string' && ID_RE.test(id);
}

/** Path of an ad, e.g. /item/ad-123. */
export function listingPath(id: string): string {
  return `/item/${encodeURIComponent(id)}`;
}

/** The ad id a URL points to (/item/<id> or ?item=<id>), or null. */
export function linkedListingId(url: { pathname: string; search: string }): string | null {
  const m = url.pathname.match(/^\/item\/([^/]+)\/?$/);
  let id: string | null = null;
  if (m) {
    try {
      id = decodeURIComponent(m[1]);
    } catch {
      id = null;
    }
  } else {
    id = new URLSearchParams(url.search).get('item');
  }
  return isListingId(id) ? id : null;
}

/**
 * `current` changed to show the ad `id` (or the home page when id is null).
 * Keeps other query values such as ?lang=, drops the old ?item= and any #hash.
 */
export function urlForListing(current: string, id: string | null): string {
  const u = new URL(current);
  u.searchParams.delete('item');
  u.hash = '';
  if (id) u.pathname = listingPath(id);
  else if (u.pathname.startsWith('/item/')) u.pathname = '/';
  return u.toString();
}

/** A clean link to share for an ad: origin + /item/<id>, plus ?lang= when given. */
export function shareUrlForListing(origin: string, id: string, lang?: string): string {
  const u = new URL(listingPath(id), origin);
  if (lang && lang !== 'en') u.searchParams.set('lang', lang);
  return u.toString();
}
