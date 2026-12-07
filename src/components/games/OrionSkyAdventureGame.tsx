import React, { useEffect, useRef, useState } from 'react';
import { ESSAYS, SPOTIFY_ARTISTS, type EssayItem } from '../../data/portfolioData';
import type { WorldGameProps } from './ShipAdventureGame';

interface OrionSkyGameProps extends WorldGameProps {
  selectedEssay: EssayItem;
  onSelectEssay: (essay: EssayItem) => void;
  onTuneArtist: (artistIdx: number) => void;
}

interface ShootingComet {
  id: number;
  artistIdx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  caught: boolean;
}

const BELT_SLUGS = ['soldier-poet-king', 'orion', 'how-to-be-me'] as const;
const CONSTELLATIONS = [
  'Systems & Power',
  'Belief & Rebellion',
  'Mind & Paradox',
  'Identity & Myth',
] as const;

export const OrionSkyAdventureGame: React.FC<OrionSkyGameProps> = ({
  relicUnlocked,
  onUnlockRelic,
  onHopMessage,
  selectedEssay,
  onSelectEssay,
  onTuneArtist,
}) => {
  const skyRef = useRef<HTMLDivElement | null>(null);
  const [reticle, setReticle] = useState({ x: 56, y: 38 });
  const [hoveredEssay, setHoveredEssay] = useState<EssayItem | null>(null);

  // Quest state
  const [litBelt, setLitBelt] = useState<string[]>([]);
  const [chartedConstellations, setChartedConstellations] = useState<string[]>([]);
  const [caughtComets, setCaughtComets] = useState<number>(0);
  const [comets, setComets] = useState<ShootingComet[]>([]);
  const [burst, setBurst] = useState<{ x: number; y: number; label: string } | null>(null);
  const cometIdRef = useRef(1);

  const beltDone = litBelt.length === 3;
  const cometsDone = caughtComets >= 3;
  const constellationsDone = chartedConstellations.length === 4;

  // Unlock relic when all 3 astronomical quests complete
  useEffect(() => {
    if (beltDone && cometsDone && constellationsDone && !relicUnlocked) {
      onUnlockRelic();
      onHopMessage(
        'Orion’s Belt blazes overhead, all 4 constellations charted, and the rooftop tape deck is tuned! You unlocked ALNILAM STARLIGHT INK.'
      );
    }
  }, [beltDone, cometsDone, constellationsDone, relicUnlocked, onUnlockRelic, onHopMessage]);

  // Spawn musical comets gently across the night sky
  useEffect(() => {
    const spawn = () => {
      const id = cometIdRef.current++;
      const artistIdx = id % SPOTIFY_ARTISTS.length;
      const fromLeft = id % 2 === 1;
      const newComet: ShootingComet = {
        id,
        artistIdx,
        x: fromLeft ? 4 : 96,
        y: 12 + Math.random() * 34,
        vx: fromLeft ? 0.28 + Math.random() * 0.14 : -(0.28 + Math.random() * 0.14),
        vy: 0.08 + Math.random() * 0.08,
        caught: false,
      };
      setComets((prev) => [...prev.slice(-2), newComet]);
    };

    const initial = window.setTimeout(spawn, 900);
    const interval = window.setInterval(spawn, 4200);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  // Animate comets at smooth 60fps
  useEffect(() => {
    let raf = 0;
    const step = () => {
      setComets((prev) =>
        prev
          .map((c) => ({
            ...c,
            x: c.x + c.vx,
            y: c.y + c.vy,
          }))
          .filter((c) => !c.caught && c.x > -8 && c.x < 108 && c.y < 86)
      );
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleSkyMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!skyRef.current) return;
    const rect = skyRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setReticle({ x: Math.max(4, Math.min(96, x)), y: Math.max(6, Math.min(92, y)) });
  };

  const handleStarClick = (essay: EssayItem) => {
    onSelectEssay(essay);

    if (
      (BELT_SLUGS as readonly string[]).includes(essay.slug) &&
      !litBelt.includes(essay.slug)
    ) {
      const nextBelt = [...litBelt, essay.slug];
      setLitBelt(nextBelt);
      setBurst({ x: essay.starCoords[0], y: essay.starCoords[1], label: `BELT STAR ${nextBelt.length}/3` });
      window.setTimeout(() => setBurst(null), 1300);
      onHopMessage(
        nextBelt.length === 3
          ? 'Orion’s Belt ignited across the sky! Now catch musical comets & chart all 4 constellations.'
          : `Lit Belt Star ${nextBelt.length}/3 ("${essay.title}"). Click the remaining golden diamonds!`
      );
    }

    if (!chartedConstellations.includes(essay.constellation)) {
      const nextC = [...chartedConstellations, essay.constellation];
      setChartedConstellations(nextC);
      if (!(BELT_SLUGS as readonly string[]).includes(essay.slug)) {
        setBurst({ x: essay.starCoords[0], y: essay.starCoords[1], label: essay.constellation });
        window.setTimeout(() => setBurst(null), 1300);
        onHopMessage(
          `Charted "${essay.title}" under ${essay.constellation} (${nextC.length}/4 constellations).`
        );
      }
    }
  };

  const handleCatchComet = (comet: ShootingComet, e: React.MouseEvent) => {
    e.stopPropagation();
    const artist = SPOTIFY_ARTISTS[comet.artistIdx];
    setComets((prev) => prev.filter((c) => c.id !== comet.id));
    setCaughtComets((n) => n + 1);
    onTuneArtist(comet.artistIdx);
    setBurst({ x: comet.x, y: comet.y, label: `♪ ${artist.artist}` });
    window.setTimeout(() => setBurst(null), 1500);
    onHopMessage(
      `Caught a musical comet! Tuned the rooftop vinyl deck to ${artist.artist} (${artist.vibe}).`
    );
  };

  const resetSky = () => {
    setLitBelt([]);
    setChartedConstellations([]);
    setCaughtComets(0);
    onHopMessage('Telescope recalibrated. Ignite the 3 golden Belt Stars and catch 3 passing comets!');
  };

  // Compute belt star coordinates for glowing connector lines
  const beltEssays = BELT_SLUGS.map((slug) => ESSAYS.find((e) => e.slug === slug)).filter(
    (e): e is EssayItem => Boolean(e)
  );

  return (
    <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)] flex flex-col">
      {/* Top Telescope HUD */}
      <div className="px-4 py-2.5 rule-b bg-[var(--bg-page)] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.13em]">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 bg-[#FF9900] text-[#141413] font-semibold">
            PLAYABLE · 02 ORION’S SKY
          </span>
          <span className="text-[var(--text-secondary)] hidden sm:inline tabular-nums">
            RA {(5.5 + (reticle.x - 50) * 0.015).toFixed(2)}H · DEC {(reticle.y * -0.18).toFixed(1)}°
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[var(--text-main)] font-semibold tabular-nums">
            BELT {litBelt.length}/3 · COMETS {Math.min(caughtComets, 3)}/3 · REALMS {chartedConstellations.length}/4
          </span>
          <button
            type="button"
            onClick={resetSky}
            className="px-2 py-0.5 border border-[var(--line-strong)] text-[var(--text-secondary)] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900] transition-colors"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Live Observatory Sky Stage */}
      <div
        ref={skyRef}
        onMouseMove={handleSkyMove}
        className="relative w-full h-[430px] sm:h-[470px] bg-[#0D1018] overflow-hidden select-none cursor-crosshair"
      >
        {/* Rooftop Observatory Atmospheric Backdrop */}
        <img
          src="/images/redesign/realm-poet-sky.jpg"
          alt="Orion's Sky Rooftop Observatory"
          className="absolute inset-0 w-full h-full object-cover opacity-75 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090B12]/70 via-[#090B12]/35 to-[#0D0D0C]/85 pointer-events-none" />

        {/* Constellation Sightlines & Orion's Belt Laser Connector SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Faint Orion Belt guide line */}
          {beltEssays.length === 3 && (
            <polyline
              points={beltEssays.map((e) => `${e.starCoords[0]},${e.starCoords[1]}`).join(' ')}
              fill="none"
              stroke={beltDone ? '#FF9900' : 'rgba(255,153,0,0.32)'}
              strokeWidth={beltDone ? '0.6' : '0.28'}
              strokeDasharray={beltDone ? 'none' : '1.4 1.4'}
            />
          )}

          {/* Telescope Sightline to nearest hovered star */}
          {hoveredEssay && (
            <line
              x1={reticle.x}
              y1={reticle.y}
              x2={hoveredEssay.starCoords[0]}
              y2={hoveredEssay.starCoords[1]}
              stroke="rgba(255,153,0,0.6)"
              strokeWidth="0.25"
              strokeDasharray="1 1"
            />
          )}
        </svg>

        {/* All 19 Real Substack Essay Stars */}
        {ESSAYS.map((essay) => {
          const isBelt = (BELT_SLUGS as readonly string[]).includes(essay.slug);
          const isLit = litBelt.includes(essay.slug);
          const isSelected = selectedEssay.slug === essay.slug;
          const isCharted = chartedConstellations.includes(essay.constellation);

          return (
            <button
              key={essay.slug}
              type="button"
              onMouseEnter={() => setHoveredEssay(essay)}
              onMouseLeave={() => setHoveredEssay(null)}
              onClick={() => handleStarClick(essay)}
              style={{
                left: `${essay.starCoords[0]}%`,
                top: `${essay.starCoords[1]}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 p-2 group focus:outline-none"
              aria-label={`Inspect star letter: ${essay.title}`}
            >
              <span
                className={`block rotate-45 transition-all duration-300 ${
                  isBelt
                    ? isLit
                      ? 'w-3.5 h-3.5 bg-[#FF9900] shadow-[0_0_16px_#FF9900] ring-4 ring-[#FF9900]/35'
                      : 'w-3 h-3 bg-[#FF9900] animate-pulse ring-2 ring-[#FF9900]/40 group-hover:scale-125'
                    : isSelected
                    ? 'w-3 h-3 bg-[#FF9900] ring-4 ring-[#FF9900]/30'
                    : isCharted
                    ? 'w-2 h-2 bg-amber-200 group-hover:bg-[#FF9900] group-hover:scale-150'
                    : 'w-2 h-2 bg-[#F4F1EA]/85 group-hover:bg-[#FF9900] group-hover:scale-150'
                }`}
              />
              {/* Always label unlit Belt Stars subtly so players spot them effortlessly */}
              <span
                className={`pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-0.5 font-mono text-[9px] uppercase border transition-opacity ${
                  isSelected || (isBelt && !isLit)
                    ? 'opacity-100 bg-[#141413]/92 text-[#FF9900] border-[#FF9900]/70'
                    : 'opacity-0 group-hover:opacity-100 bg-[#141413]/92 text-[#F4F1EA] border-[#EAE6DD]/25'
                }`}
              >
                {isBelt ? `★ ${essay.title}` : essay.title}
              </span>
            </button>
          );
        })}

        {/* Interactive Musical Shooting Comets */}
        {comets.map((comet) => {
          const artist = SPOTIFY_ARTISTS[comet.artistIdx];
          return (
            <button
              key={comet.id}
              type="button"
              onClick={(e) => handleCatchComet(comet, e)}
              style={{ left: `${comet.x}%`, top: `${comet.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 px-2.5 py-1 bg-[#FF9900] text-[#141413] font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] border border-[#F4F1EA] shadow-[0_0_20px_rgba(255,153,0,0.85)] hover:scale-110 transition-transform cursor-pointer whitespace-nowrap"
            >
              ☄ CATCH · ♪ {artist.artist}
            </button>
          );
        })}

        {/* Floating Stardust Discovery Toast */}
        {burst && (
          <div
            style={{ left: `${burst.x}%`, top: `${Math.max(12, burst.y - 8)}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none px-2.5 py-1 bg-[#141413] border border-[#FF9900] font-mono text-[10px] text-[#FF9900] uppercase tracking-[0.12em] whitespace-nowrap"
          >
            ✦ {burst.label}
          </div>
        )}

        {/* Brass Optical Telescope Reticle following pointer */}
        <div
          style={{ left: `${reticle.x}%`, top: `${reticle.y}%` }}
          className="hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-[#FF9900]/45 pointer-events-none z-10"
        >
          <span className="absolute left-1/2 -top-2 w-px h-3 bg-[#FF9900]/70" />
          <span className="absolute left-1/2 -bottom-2 w-px h-3 bg-[#FF9900]/70" />
          <span className="absolute top-1/2 -left-2 h-px w-3 bg-[#FF9900]/70" />
          <span className="absolute top-1/2 -right-2 h-px w-3 bg-[#FF9900]/70" />
        </div>

        {/* Bottom Whisper Quote Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-4 py-3 bg-gradient-to-t from-[#0D0D0C]/95 via-[#0D0D0C]/75 to-transparent flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#FF9900]">
              {(hoveredEssay || selectedEssay).constellation} · {(hoveredEssay || selectedEssay).title}
            </div>
            <p className="font-literary italic text-sm sm:text-base text-[#F4F1EA] truncate mt-0.5">
              “{(hoveredEssay || selectedEssay).pullQuote}”
            </p>
          </div>
          <a
            href={selectedEssay.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3 py-1.5 bg-[#FF9900] text-[#141413] font-mono text-[9.5px] uppercase font-semibold hover:bg-[#F4F1EA] transition-colors"
          >
            READ LETTER ↗
          </a>
        </div>
      </div>

      {/* Bottom 4-Constellation Progress Rail */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[var(--line)] rule-t bg-[var(--bg-page)] font-mono text-[9px] uppercase">
        {CONSTELLATIONS.map((c) => {
          const charted = chartedConstellations.includes(c);
          return (
            <div
              key={c}
              className="px-3 py-2 flex items-center justify-between gap-1 text-[var(--text-secondary)]"
            >
              <span className="truncate">{c}</span>
              <span className={charted ? 'text-emerald-600 font-bold' : 'text-[var(--oracle-ink)]'}>
                {charted ? '★' : '○'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
