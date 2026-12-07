import React, { useEffect, useState } from 'react';
import type { ProjectGallerySlide } from '../data/portfolioData';

interface ProjectMediaSliderProps {
  slides: ProjectGallerySlide[];
  altBase: string;
  frameClassName?: string;
  autoPlayMs?: number;
  resetKey?: string;
}

export const ProjectMediaSlider: React.FC<ProjectMediaSliderProps> = ({
  slides,
  altBase,
  frameClassName = 'h-[280px] xl:h-[310px]',
  autoPlayMs = 5400,
  resetKey,
}) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Reset cleanly when switching projects in the Master Ledger
  useEffect(() => {
    setIndex(0);
  }, [resetKey]);

  const count = slides.length;
  const safeIndex = count > 0 ? index % count : 0;

  // Quiet auto-advance with soft crossfade (pauses on hover/focus or reduced motion)
  useEffect(() => {
    if (count <= 1 || paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [count, paused, autoPlayMs]);

  if (count === 0) return null;

  const current = slides[safeIndex];

  const step = (delta: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + delta + count) % count);
  };

  const jumpTo = (target: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex(target);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${altBase} photo gallery`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="w-full border border-[var(--line)] bg-[var(--bg-page)] overflow-hidden select-none"
    >
      {/* Unobstructed Photographic Frame */}
      <div className={`relative w-full ${frameClassName} bg-[#161614] overflow-hidden`}>
        {slides.map((slide, idx) => {
          const active = idx === safeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.caption ? `${altBase} — ${slide.caption}` : `${altBase} photo ${idx + 1}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
              style={{ objectPosition: slide.objectPosition || '50% 35%' }}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                active
                  ? 'opacity-100 scale-100 z-[1]'
                  : 'opacity-0 scale-[1.018] z-0 pointer-events-none'
              }`}
            />
          );
        })}
      </div>

      {/* Hairline Segmented Index Rail */}
      {count > 1 && (
        <div
          className="flex gap-[2px] h-[2.5px] bg-[var(--line)]"
          role="tablist"
          aria-label="Choose gallery frame"
        >
          {slides.map((slide, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View slide ${idx + 1}: ${slide.caption || altBase}`}
                onClick={(e) => jumpTo(idx, e)}
                className={`flex-1 h-full transition-colors duration-300 ${
                  active ? 'bg-[#FF9900]' : 'bg-transparent hover:bg-[#FF9900]/40'
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Docked Architectural Caption & Stepper Rail (100% Legible, Never Covers Photo) */}
      <div className="px-3 py-2 flex items-center justify-between gap-3 bg-[var(--bg-page)] rule-t min-w-0">
        <div className="min-w-0 flex-1 flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 shrink-0 bg-[#FF9900]" />
          <p className="font-mono text-[10px] tracking-[0.03em] text-[var(--text-main)] truncate min-w-0">
            {current.caption || `${altBase} · Frame ${String(safeIndex + 1).padStart(2, '0')}`}
          </p>
        </div>

        {count > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)] tabular-nums">
              {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <div className="flex border border-[var(--line-strong)]">
              <button
                type="button"
                onClick={(e) => step(-1, e)}
                aria-label="Previous photo"
                className="px-2 py-0.5 font-mono text-[10px] text-[var(--text-main)] border-r border-[var(--line-strong)] hover:bg-[#FF9900] hover:text-[#141413] transition-colors"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(e) => step(1, e)}
                aria-label="Next photo"
                className="px-2 py-0.5 font-mono text-[10px] text-[var(--text-main)] hover:bg-[#FF9900] hover:text-[#141413] transition-colors"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
