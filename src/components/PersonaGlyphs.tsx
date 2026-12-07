import React from 'react';
import type { LensId } from '../data/portfolioData';

export const PersonaGlyph: React.FC<{ lens: LensId; size?: number; className?: string }> = ({
  lens,
  size = 18,
  className = '',
}) => {
  if (lens === 'soldier') {
    // Geometric Blade / Crossguard
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M12 2L14.5 15H9.5L12 2Z" />
        <path d="M7 15H17" />
        <path d="M12 15V21" />
        <circle cx="12" cy="21.5" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (lens === 'poet') {
    // Geometric Fountain Pen Nib with Star Breather Hole
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M12 2L19 13L15 21H9L5 13L12 2Z" />
        <line x1="12" y1="2" x2="12" y2="12" />
        <circle cx="12" cy="13.5" r="2" />
      </svg>
    );
  }

  if (lens === 'king') {
    // 3-Point Orion Crown
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M3 18L5 7L9.5 13L12 4L14.5 13L19 7L21 18H3Z" />
        <line x1="3" y1="21" x2="21" y2="21" />
      </svg>
    );
  }

  // 'all' — Orion's 3-Star Belt Alignment
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="4" y1="20" x2="20" y2="4" strokeOpacity="0.45" strokeDasharray="2 2" />
      <circle cx="6" cy="18" r="2.2" fill="currentColor" />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
      <circle cx="18" cy="6" r="2.2" fill="currentColor" />
    </svg>
  );
};
