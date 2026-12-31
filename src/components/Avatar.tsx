import React, { useEffect, useState } from 'react';
import { sizedImage } from '../utils/image';

interface Props {
  src?: string;
  name: string;
  className?: string;
}

const PALETTE = ['#1b5e20', '#0f3d5c', '#7a1f1f', '#5d4a2e', '#3b3a6b', '#245c4a', '#6b2c5f'];

/** Person avatar: photo when available, otherwise coloured initials (never an empty <img src="">). */
export const Avatar: React.FC<Props> = ({ src, name, className = 'w-10 h-10' }) => {
  const [failed, setFailed] = useState(!src);
  useEffect(() => setFailed(!src), [src]);

  const initials =
    name
      .replace(/\(.*?\)/g, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0] || '')
      .join('')
      .toUpperCase() || '?';
  const color = PALETTE[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];

  if (!failed && src) {
    return (
      <img
        src={sizedImage(src, 96)}
        alt={name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} rounded-full object-cover shrink-0`}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={name}
      className={`${className} rounded-full shrink-0 inline-flex items-center justify-center text-white text-xs font-bold`}
      style={{ background: color }}
    >
      {initials}
    </span>
  );
};
