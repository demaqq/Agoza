import React from 'react';
import {
  Sparkles, Palette, Smartphone, Laptop, Car, Home, Shirt, Armchair, Wheat, BookOpen, Briefcase,
} from 'lucide-react';
import type { CollectibleCategory } from '../types';

const ART: Record<CollectibleCategory, { Icon: React.ElementType; from: string; to: string; accent: string }> = {
  all: { Icon: Sparkles, from: '#1b5e20', to: '#2e7d32', accent: '#f4c430' },
  'art-collectibles': { Icon: Palette, from: '#7c3f1d', to: '#b5651d', accent: '#fcd9a8' },
  'phones-tablets': { Icon: Smartphone, from: '#0f3d5c', to: '#1b6a8f', accent: '#bfe6f7' },
  'electronics-laptops': { Icon: Laptop, from: '#2b2f4a', to: '#4a4f7a', accent: '#cfd3ff' },
  'vehicles-cars': { Icon: Car, from: '#7a1f1f', to: '#b43a3a', accent: '#ffd0d0' },
  'property-realestate': { Icon: Home, from: '#245c4a', to: '#3b8a70', accent: '#cdeede' },
  'fashion-clothes': { Icon: Shirt, from: '#6b2c5f', to: '#9c4a8c', accent: '#f6d3ee' },
  'home-furniture': { Icon: Armchair, from: '#5d4a2e', to: '#8b6f43', accent: '#f1e1c1' },
  'agriculture-food': { Icon: Wheat, from: '#6b5a14', to: '#a58a1f', accent: '#fbefb0' },
  'books-cultural': { Icon: BookOpen, from: '#3b3a6b', to: '#5d5ba3', accent: '#dddcff' },
  'jobs-services': { Icon: Briefcase, from: '#2a4d3b', to: '#3f7a5c', accent: '#d2f0e0' },
};

interface Props {
  category?: CollectibleCategory;
  title?: string;
  className?: string;
  /** Hide the caption (for small thumbnails). */
  compact?: boolean;
}

/** Illustrated placeholder used when a listing photo is missing, slow or blocked. */
export const CategoryArt: React.FC<Props> = ({ category = 'all', title, className = '', compact = false }) => {
  const a = ART[category] || ART.all;
  const { Icon } = a;
  return (
    <div
      role="img"
      aria-label={title || category}
      className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
    >
      <span aria-hidden="true" className="absolute -top-8 -right-8 h-28 w-28 rounded-full opacity-20" style={{ background: a.accent }} />
      <span aria-hidden="true" className="absolute -bottom-10 -left-6 h-32 w-32 rounded-full opacity-10" style={{ background: a.accent }} />
      <Icon className={compact ? 'w-1/2 h-1/2' : 'w-14 h-14'} style={{ color: a.accent }} strokeWidth={1.4} aria-hidden="true" />
      {!compact && title && (
        <span className="relative mt-3 px-4 text-center text-[11px] font-medium leading-snug line-clamp-2" style={{ color: a.accent }}>
          {title}
        </span>
      )}
    </div>
  );
};

export const CATEGORY_ART = ART;
