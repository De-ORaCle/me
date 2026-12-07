import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·#—+';

interface SplitFlapTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

/**
 * Mechanical letterpress / split-flap text scramble inspired by tactile print presses.
 * Preserves exact character length to avoid layout shift while cycling glyphs cleanly.
 */
export const SplitFlapText: React.FC<SplitFlapTextProps> = ({
  text,
  className = '',
  durationMs = 420,
}) => {
  const [rendered, setRendered] = useState(text);
  const prevTextRef = useRef(text);

  useEffect(() => {
    if (prevTextRef.current === text) return;
    prevTextRef.current = text;

    let frameId = 0;
    const start = performance.now();
    const target = text;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const lockedCount = Math.floor(progress * target.length);

      let next = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === ' ' || i < lockedCount) {
          next += ch;
        } else {
          const seed = Math.floor((elapsed / 28 + i * 7) % GLYPHS.length);
          next += GLYPHS[Math.abs(seed)];
        }
      }

      setRendered(next);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setRendered(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [text, durationMs]);

  return <span className={className}>{rendered}</span>;
};
