import React from 'react';
import type { LensId } from '../data/portfolioData';

interface OracleMarkProps {
  lens?: LensId;
  size?: number;
  className?: string;
}

/**
 * The Oracle Reticle — Bukola Olapade's committed brand emblem.
 * Fuses the site's Swiss architectural optical reticle (corner brackets = O / Drafting Viewfinder)
 * with Orion's three diagonal belt stars (Alnitak · Alnilam · Mintaka = Soldier · Poet · King)
 * plotted along a 45° mathematical axis.
 */
export const OracleMark: React.FC<OracleMarkProps> = ({
  lens = 'all',
  size = 24,
  className = '',
}) => {
  const isSoldier = lens === 'all' || lens === 'soldier';
  const isPoet = lens === 'all' || lens === 'poet';
  const isKing = lens === 'all' || lens === 'king';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 ${className}`}
      aria-label="Bukola Olapade — The Oracle Mark"
    >
      {/* Architectural Optical Reticle Brackets (O / Precision Drafting Aperture) */}
      <path
        d="M12 34V12H34M66 12H88V34M88 66V88H66M34 88H12V66"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* 45° Mathematical Constellation Axis */}
      <line
        x1="28"
        y1="72"
        x2="72"
        y2="28"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeOpacity="0.28"
      />

      {/* Star I — Alnitak (The Soldier) */}
      <path
        d="M31 59.5L40.5 69L31 78.5L21.5 69Z"
        fill={isSoldier ? '#FF9900' : 'currentColor'}
        style={{
          opacity: isSoldier ? 1 : 0.26,
          transition: 'opacity 260ms ease, fill 260ms ease',
        }}
      />

      {/* Star II — Alnilam (The Poet) */}
      <path
        d="M50 38.5L61.5 50L50 61.5L38.5 50Z"
        fill={isPoet ? '#FF9900' : 'currentColor'}
        style={{
          opacity: isPoet ? 1 : 0.26,
          transition: 'opacity 260ms ease, fill 260ms ease',
        }}
      />

      {/* Star III — Mintaka (The King) */}
      <path
        d="M69 21.5L78.5 31L69 40.5L59.5 31Z"
        fill={isKing ? '#FF9900' : 'currentColor'}
        style={{
          opacity: isKing ? 1 : 0.26,
          transition: 'opacity 260ms ease, fill 260ms ease',
        }}
      />
    </svg>
  );
};
