import React, { useEffect, useRef, useState } from 'react';
import type { CollectibleCategory } from '../types';
import { sizedImage, sizedSrcSet } from '../utils/image';
import { CategoryArt } from './CategoryArt';

interface Props {
  src?: string;
  alt: string;
  category?: CollectibleCategory;
  /** CSS pixel width the image is displayed at (used to request a right-sized file). */
  width?: number;
  className?: string;
  compact?: boolean;
  /** Set on the first, above-the-fold image to load it eagerly. */
  priority?: boolean;
  caption?: string;
  fit?: 'cover' | 'contain';
}

/**
 * Listing photo with a right-sized request, lazy loading and an illustrated
 * category fallback. While the photo loads the illustration shows underneath,
 * so a slow connection never produces a blank grey box.
 */
export const ProductImage: React.FC<Props> = ({ src, alt, category, width = 480, className = '', compact, priority, caption, fit = 'cover' }) => {
  const [failed, setFailed] = useState(!src);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(!src);
    // A data: URL (every uploaded photo) can finish loading before this effect runs;
    // resetting to "not loaded" then would hide the photo for good.
    const img = imgRef.current;
    setLoaded(Boolean(img && img.complete && img.naturalWidth > 0));
  }, [src]);

  return (
    <div className="relative w-full h-full">
      <CategoryArt category={category} title={caption ?? alt} compact={compact} />
      {!failed && src && (
        <img
          ref={imgRef}
          src={sizedImage(src, width)}
          srcSet={sizedSrcSet(src, width)}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} object-center transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      )}
    </div>
  );
};
