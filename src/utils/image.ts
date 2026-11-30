/**
 * Request an appropriately sized, compressed image. Unsplash URLs get their
 * width/quality rewritten (smaller download on mobile data); other URLs
 * (user uploads, data: URIs) are returned untouched.
 */
export function sizedImage(url: string, width: number): string {
  if (!url || !url.startsWith('https://images.unsplash.com/')) return url;
  try {
    const u = new URL(url);
    u.searchParams.set('w', String(width));
    u.searchParams.set('q', '70');
    u.searchParams.set('auto', 'format');
    u.searchParams.set('fit', 'crop');
    return u.toString();
  } catch {
    return url;
  }
}

/** srcset for 1x / 2x displays. */
export function sizedSrcSet(url: string, width: number): string | undefined {
  if (!url || !url.startsWith('https://images.unsplash.com/')) return undefined;
  return `${sizedImage(url, width)} 1x, ${sizedImage(url, width * 2)} 2x`;
}
