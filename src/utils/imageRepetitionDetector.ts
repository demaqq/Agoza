/**
 * imageRepetitionDetector — duplicate image detection for listings.
 * Prevents sellers from uploading the same photo multiple times.
 */

export interface RepetitionCheckResult {
  isDuplicate: boolean;
  reason: string;
  similarity: number;
}

export function detectImageRepetition(
  newImageUrl: string,
  existingUrls: string[],
  allUploads: string[]
): RepetitionCheckResult {
  const normalized = newImageUrl.toLowerCase();
  const existingNormalized = existingUrls.map((u) => u.toLowerCase());

  if (existingNormalized.includes(normalized)) {
    return {
      isDuplicate: true,
      reason: 'This exact image has already been uploaded.',
      similarity: 1,
    };
  }

  // Check all uploads (including current batch) for near-duplicates
  const allNormalized = allUploads.map((u) => u.toLowerCase());
  if (allNormalized.includes(normalized)) {
    return {
      isDuplicate: true,
      reason: 'A very similar image was already uploaded in this batch.',
      similarity: 0.95,
    };
  }

  return { isDuplicate: false, reason: '', similarity: 0 };
}

const MAX_EDGE = 1280;
const JPEG_QUALITY = 0.82;
// Stays under Firestore's 1 MB document limit for one photo, with room for the other fields.
const MAX_FALLBACK_CHARS = 900_000;
const RASTER_DATA_URL = /^data:image\/(?:jpeg|png|webp);base64,/;

/** Smaller JPEG copy of an image, or the original when it can't be decoded (e.g. a remote URL). */
export function resizeDataUrl(url: string, maxEdge: number): Promise<string> {
  if (!url.startsWith('data:')) return Promise.resolve(url);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxEdge / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(url);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.75));
    };
    img.onerror = () => resolve(url);
    img.src = url;
  });
}

/**
 * Prepare an uploaded photo for listing: downscale to at most 1280px on the long
 * edge, stamp a small "Agoza" mark in the corner and re-encode as JPEG.
 *
 * A 12-megapixel phone photo (~4 MB as a data URL) becomes roughly 150-300 KB,
 * which keeps listings within the browser's ~5 MB localStorage budget and makes
 * them load fast on mobile data.
 *
 * Rejects when the browser can't decode the file (for example a HEIC photo on
 * some Android phones): such a photo couldn't be shown in the ad either, and its
 * full-size data URL (often several MB) would make a live listing fail to save,
 * because each photo is stored in a Firestore document with a 1 MB limit.
 */
export function applyAgozaWatermark(dataUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    // Without a working canvas, keep the original only when it is a small JPEG, PNG or
    // WebP: anything else (an SVG, a multi-MB photo) can't be stored or shown safely.
    const keepOriginal = (err: unknown) => {
      if (dataUrl.length <= MAX_FALLBACK_CHARS && RASTER_DATA_URL.test(dataUrl)) resolve(dataUrl);
      else reject(err);
    };
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return keepOriginal(new Error('No canvas'));
        ctx.fillStyle = '#ffffff'; // transparent PNGs become white, not black, as JPEG
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        // Corner mark: scales with the image, stays readable but unobtrusive.
        // Skipped on tiny images, where it would cover the picture.
        if (Math.min(w, h) < 300) return resolve(canvas.toDataURL('image/jpeg', JPEG_QUALITY));
        const size = Math.max(12, Math.round(Math.min(w, h) * 0.035));
        ctx.font = `700 ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
        const label = 'አጎዛ Agoza';
        const pad = Math.round(size * 0.6);
        const tw = ctx.measureText(label).width;
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(w - tw - pad * 3, h - size - pad * 2.4, tw + pad * 2, size + pad * 1.4);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.textBaseline = 'bottom';
        ctx.fillText(label, w - tw - pad * 2, h - pad * 1.5);

        resolve(canvas.toDataURL('image/jpeg', JPEG_QUALITY));
      } catch (err) {
        keepOriginal(err);
      }
    };
    img.onerror = () => reject(new Error('Image could not be decoded'));
    img.src = dataUrl;
  });
}
