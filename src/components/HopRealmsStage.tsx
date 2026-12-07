import React, { useEffect, useRef, useState, useCallback } from 'react';
import { LENSES } from '../data/portfolioData';

type WorldKey = 'soldier' | 'poet' | 'king';

interface WorldStop {
  id: WorldKey;
  index: number;
  code: string;
  star: string;
  archetype: string;
  name: string;
  shortName: string;
  xPct: number; // Horizontal anchor percentage on the stage
  tagline: string;
  description: string;
  highlights: string[];
  accent: string;
}

const WORLDS: WorldStop[] = [
  {
    id: 'soldier',
    index: 0,
    code: '01',
    star: 'ALNITAK',
    archetype: 'SOLDIER',
    name: 'The Ship',
    shortName: 'THE SHIP',
    xPct: 18,
    tagline: 'Social Deduction, Reactor Lab & Holo-Arcade',
    description:
      'Eject the Impostor fact at the Emergency Table, deploy real-world fixes in the Reactor Lab, and launch Flip Oracle or Kapoww.',
    highlights: ['Find the Impostor', 'Reactor Lab', 'Flip Oracle & Cryo Bay'],
    accent: '#FF9900',
  },
  {
    id: 'poet',
    index: 1,
    code: '02',
    star: 'ALNILAM',
    archetype: 'POET',
    name: 'Orion’s Sky',
    shortName: 'ORION’S SKY',
    xPct: 50,
    tagline: '19 Interactive Star Letters & Rooftop Soundtrack',
    description:
      'Stargaze across Ibadan’s night sky where every star opens a verbatim dispatch from Letters from an Oracle alongside Bukola’s soft-pop rotation.',
    highlights: ['19 Substack Letters', '4 Constellations', 'Spotify Sanctuary'],
    accent: '#FFB340',
  },
  {
    id: 'king',
    index: 2,
    code: '03',
    star: 'MINTAKA',
    archetype: 'KING',
    name: 'The Oracle’s Village',
    shortName: 'THE VILLAGE',
    xPct: 82,
    tagline: 'Town Hall 16 (#LOG98QVY2), Anfield & GDG Citadel',
    description:
      'Inspect Bukola’s Town Hall 16 citadel, take a Kop End penalty at Anfield, visit Hop’s burrow, and explore the GDG UI watchtower.',
    highlights: ['TH16 · #LOG98QVY2', 'Anfield Penalty', 'GDG UI Citadel'],
    accent: '#FF9900',
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface HopState {
  phase: 'idle' | 'crouch' | 'air' | 'land';
  xPct: number;
  yOffsetPx: number;
  facing: 1 | -1;
  scaleX: number;
  scaleY: number;
  rotationDeg: number;
  earTiltDeg: number;
}

/**
 * Stylized architectural SVG sprite for Hop the Rabbit (white body, #FF9900 orange-tipped ears,
 * explorer scarf & satchel) with velocity-driven ear tilt and squash/stretch.
 */
const HopSprite: React.FC<{ hop: HopState }> = ({ hop }) => {
  return (
    <div
      style={{
        left: `${hop.xPct}%`,
        bottom: `calc(24% + ${hop.yOffsetPx.toFixed(1)}px)`,
        transform: `translateX(-50%) scaleX(${hop.facing}) rotate(${hop.rotationDeg.toFixed(
          1
        )}deg) scale(${hop.scaleX.toFixed(3)}, ${hop.scaleY.toFixed(3)})`,
        transformOrigin: '50% 100%',
      }}
      className="pointer-events-none absolute z-30 will-change-transform"
      aria-hidden="true"
    >
      {/* Ground contact shadow when close to pedestal */}
      <svg width="64" height="68" viewBox="0 0 64 68" fill="none" className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]">
        {/* Back Ear (Orange-tipped, pivots with velocity) */}
        <g
          style={{
            transform: `rotate(${(hop.earTiltDeg - 8).toFixed(1)}deg)`,
            transformOrigin: '34px 24px',
          }}
        >
          <path
            d="M32 25 C28 13, 30 4, 36 4 C41 4, 42 13, 38 25 Z"
            fill="#EAE6DD"
            stroke="#141413"
            strokeWidth="1.6"
          />
          <path d="M31.5 11 C32.5 5.5, 35 4, 36 4 C38.5 4, 40 7, 39.8 11.5 Z" fill="#FF9900" />
        </g>

        {/* Front Ear (Orange-tipped, slightly wider swing) */}
        <g
          style={{
            transform: `rotate(${(hop.earTiltDeg + 6).toFixed(1)}deg)`,
            transformOrigin: '27px 25px',
          }}
        >
          <path
            d="M25 26 C20 13, 21 3, 27 3 C33 3, 34 13, 30 26 Z"
            fill="#F4F1EA"
            stroke="#141413"
            strokeWidth="1.6"
          />
          <path d="M23 11 C23.5 5, 25.5 3, 27 3 C29.8 3, 31.6 6.5, 31.5 11.5 Z" fill="#FF9900" />
        </g>

        {/* Fluffy Tail */}
        <circle cx="14" cy="49" r="5.5" fill="#F4F1EA" stroke="#141413" strokeWidth="1.5" />

        {/* Body */}
        <ellipse cx="29" cy="48" rx="15" ry="12.5" fill="#F4F1EA" stroke="#141413" strokeWidth="1.6" />

        {/* Explorer Satchel Strap + Mini Pouch */}
        <path d="M22 39 L37 54" stroke="#C95B00" strokeWidth="2.4" strokeLinecap="round" />
        <rect
          x="21"
          y="46"
          width="9"
          height="7.5"
          rx="1.5"
          fill="#FF9900"
          stroke="#141413"
          strokeWidth="1.3"
        />

        {/* Explorer Scarf */}
        <path
          d="M23 36 Q32 41 42 36 L40 41 Q32 45 23 40 Z"
          fill="#FF9900"
          stroke="#141413"
          strokeWidth="1.3"
        />

        {/* Head */}
        <ellipse cx="36" cy="30" rx="11.5" ry="10" fill="#F4F1EA" stroke="#141413" strokeWidth="1.6" />

        {/* Eye + Highlight */}
        <circle cx="40.5" cy="28.5" r="2.2" fill="#141413" />
        <circle cx="41.2" cy="27.8" r="0.7" fill="#FFFFFF" />

        {/* Tiny Orange Nose */}
        <circle cx="46.8" cy="31.2" r="1.4" fill="#FF9900" />

        {/* Hind Paw */}
        <ellipse cx="24" cy="60.5" rx="7.5" ry="3.2" fill="#F4F1EA" stroke="#141413" strokeWidth="1.5" />
        {/* Front Paw */}
        <ellipse cx="39" cy="60" rx="5.2" ry="2.8" fill="#F4F1EA" stroke="#141413" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

export const HopRealmsStage: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [prevIdx, setPrevIdx] = useState<number>(0);
  const [revealKey, setRevealKey] = useState<number>(0);
  const [revealOriginX, setRevealOriginX] = useState<number>(WORLDS[0].xPct);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('PERCHED AT THE SHIP');

  const [hop, setHop] = useState<HopState>({
    phase: 'idle',
    xPct: WORLDS[0].xPct,
    yOffsetPx: 0,
    facing: 1,
    scaleX: 1,
    scaleY: 1,
    rotationDeg: 0,
    earTiltDeg: 0,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const activeIdxRef = useRef<number>(0);
  const isAnimatingRef = useRef<boolean>(false);
  const jumpRafRef = useRef<number | null>(null);
  const stageSizeRef = useRef({ w: 1200, h: 520 });

  const spawnBurst = useCallback((xPct: number, count: number) => {
    const { w, h } = stageSizeRef.current;
    const px = (xPct / 100) * w;
    const py = h * 0.76;

    ripplesRef.current.push(
      { x: px, y: py, radius: 8, maxRadius: Math.max(w, h) * 0.42, alpha: 0.85 },
      { x: px, y: py, radius: 2, maxRadius: Math.max(w, h) * 0.24, alpha: 0.65 }
    );

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI + Math.random() * Math.PI * 1.15 - 0.08;
      const speed = 1.6 + Math.random() * 4.4;
      particlesRef.current.push({
        x: px + (Math.random() - 0.5) * 16,
        y: py + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        life: 1,
        maxLife: 0.65 + Math.random() * 0.55,
        size: 1.5 + Math.random() * 2.8,
        color: i % 3 === 0 ? '#FFE2B3' : '#FF9900',
      });
    }
  }, []);

  const hopToWorld = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIdxRef.current || isAnimatingRef.current) return;

      const fromIdx = activeIdxRef.current;
      const fromWorld = WORLDS[fromIdx];
      const toWorld = WORLDS[targetIdx];
      const dir: 1 | -1 = toWorld.xPct >= fromWorld.xPct ? 1 : -1;
      const span = Math.abs(targetIdx - fromIdx);
      const peakHeight = span > 1 ? 195 : 135;

      isAnimatingRef.current = true;
      setStatusText(`HOPPING TO ${toWorld.shortName}...`);

      if (jumpRafRef.current) cancelAnimationFrame(jumpRafRef.current);

      const crouchMs = 150;
      const airMs = span > 1 ? 760 : 620;
      const landMs = 210;
      const totalMs = crouchMs + airMs + landMs;
      let startTime: number | null = null;
      let landedTriggered = false;

      const step = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;

        if (elapsed < crouchMs) {
          // 1. Anticipation crouch
          const t = elapsed / crouchMs;
          const ease = Math.sin(t * Math.PI * 0.5);
          setHop({
            phase: 'crouch',
            xPct: fromWorld.xPct,
            yOffsetPx: -4 * ease,
            facing: dir,
            scaleX: 1 + 0.16 * ease,
            scaleY: 1 - 0.2 * ease,
            rotationDeg: 0,
            earTiltDeg: -14 * ease,
          });
        } else if (elapsed < crouchMs + airMs) {
          // 2. Parabolic flight arc with stardust comet trail
          const t = (elapsed - crouchMs) / airMs;
          const xPct = fromWorld.xPct + (toWorld.xPct - fromWorld.xPct) * t;
          const yOffsetPx = 4 * peakHeight * t * (1 - t); // Pure mathematical parabola!
          const dySlope = 1 - 2 * t; // Positive ascending, negative descending

          // Emit stardust trail particles along Hop's arc
          if (Math.random() < 0.72) {
            const { w, h } = stageSizeRef.current;
            particlesRef.current.push({
              x: (xPct / 100) * w - dir * 10,
              y: h * 0.76 - yOffsetPx - 16,
              vx: -dir * (0.4 + Math.random() * 0.9),
              vy: 0.3 + Math.random() * 0.8,
              life: 1,
              maxLife: 0.55 + Math.random() * 0.35,
              size: 1.5 + Math.random() * 2.2,
              color: Math.random() > 0.3 ? '#FF9900' : '#FFF1D6',
            });
          }

          setHop({
            phase: 'air',
            xPct,
            yOffsetPx,
            facing: dir,
            scaleX: 0.92 + 0.08 * (1 - Math.abs(dySlope)),
            scaleY: 1.12 - 0.12 * (1 - Math.abs(dySlope)),
            rotationDeg: -dySlope * 16,
            earTiltDeg: -22 - dySlope * 8,
          });
        } else if (elapsed < totalMs) {
          // 3. Landing squash + trigger world portal iris bloom!
          if (!landedTriggered) {
            landedTriggered = true;
            setPrevIdx(fromIdx);
            activeIdxRef.current = targetIdx;
            setActiveIdx(targetIdx);
            setRevealOriginX(toWorld.xPct);
            setRevealKey((k) => k + 1);
            setStatusText(`PERCHED AT ${toWorld.shortName}`);
            spawnBurst(toWorld.xPct, 26);
          }

          const t = (elapsed - crouchMs - airMs) / landMs;
          const bounce = Math.sin(t * Math.PI);
          setHop({
            phase: 'land',
            xPct: toWorld.xPct,
            yOffsetPx: -3 * bounce,
            facing: dir,
            scaleX: 1 + 0.2 * bounce,
            scaleY: 1 - 0.22 * bounce,
            rotationDeg: 0,
            earTiltDeg: 10 * bounce,
          });
        } else {
          // 4. Settled idle
          isAnimatingRef.current = false;
          setHop({
            phase: 'idle',
            xPct: toWorld.xPct,
            yOffsetPx: 0,
            facing: dir,
            scaleX: 1,
            scaleY: 1,
            rotationDeg: 0,
            earTiltDeg: 0,
          });
          jumpRafRef.current = null;
          return;
        }

        jumpRafRef.current = requestAnimationFrame(step);
      };

      jumpRafRef.current = requestAnimationFrame(step);
    },
    [spawnBurst]
  );

  // Auto-hop cycle every 5.2s (pauses cleanly when hovered or manually paused)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      if (!isAnimatingRef.current) {
        const next = (activeIdxRef.current + 1) % WORLDS.length;
        hopToWorld(next);
      }
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, hopToWorld]);

  useEffect(() => {
    return () => {
      if (jumpRafRef.current) cancelAnimationFrame(jumpRafRef.current);
    };
  }, []);

  // 60 FPS Canvas Layer: Parabolic math guides, stardust trails, landing shockwaves & ambient world motes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, canvas.offsetWidth);
      const h = Math.max(1, canvas.offsetHeight);
      stageSizeRef.current = { w, h };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Ambient floating world motes (embers / starlight / lanterns)
    const ambient = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 7919) % 1000) / 1000,
      y: ((i * 4211) % 1000) / 1000,
      r: 0.9 + (i % 3) * 0.7,
      speedY: 0.00025 + (i % 5) * 0.00014,
      phase: i * 1.1,
    }));

    let frame = 0;
    const render = () => {
      frame += 1;
      const { w, h } = stageSizeRef.current;
      ctx.clearRect(0, 0, w, h);

      const baseY = h * 0.76;

      // 1. Subtle mathematical parabolic trajectory arcs linking the 3 World Pedestals
      ctx.save();
      ctx.setLineDash([3, 7]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 153, 0, 0.28)';

      const drawGuideArc = (x1Pct: number, x2Pct: number, arcHeight: number) => {
        const x1 = (x1Pct / 100) * w;
        const x2 = (x2Pct / 100) * w;
        const midX = (x1 + x2) / 2;
        ctx.beginPath();
        ctx.moveTo(x1, baseY);
        ctx.quadraticCurveTo(midX, baseY - arcHeight * 2, x2, baseY);
        ctx.stroke();
      };

      drawGuideArc(WORLDS[0].xPct, WORLDS[1].xPct, 135);
      drawGuideArc(WORLDS[1].xPct, WORLDS[2].xPct, 135);
      ctx.setLineDash([]);
      ctx.restore();

      // 2. Ambient world-reactive atmosphere motes
      const worldIndex = activeIdxRef.current;
      for (const m of ambient) {
        m.y -= m.speedY;
        if (m.y < 0.05) m.y = 0.92;
        const twinkle = 0.4 + 0.6 * Math.sin(frame * 0.04 + m.phase);
        const mx = m.x * w + Math.sin(frame * 0.015 + m.phase) * 8;
        const my = m.y * h;
        ctx.fillStyle =
          worldIndex === 1
            ? `rgba(255, 226, 179, ${(0.55 * twinkle).toFixed(3)})`
            : `rgba(255, 153, 0, ${(0.48 * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Expanding landing shockwave rings
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius += (r.maxRadius - r.radius) * 0.09 + 2.5;
        r.alpha *= 0.93;
        if (r.alpha < 0.02) {
          ripplesRef.current.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(255, 153, 0, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Stardust trail & landing spark particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06; // subtle gravity
        p.life -= 0.022 / p.maxLife;
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const currentWorld = WORLDS[activeIdx];
  const previousWorld = WORLDS[prevIdx];
  const currentCfg = LENSES[currentWorld.id];
  const prevCfg = LENSES[previousWorld.id];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="border border-[var(--line-strong)] bg-[var(--bg-page)] overflow-hidden"
    >
      {/* Top Stage Telemetry Header */}
      <div className="px-4 sm:px-5 py-2.5 rule-b bg-[var(--bg-panel)] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-2 h-2 bg-[#FF9900]" />
          <span className="text-[var(--oracle-ink)] font-semibold">HOP TRAVERSE</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span className="text-[var(--text-main)]">{statusText}</span>
        </div>

        <div className="flex items-center gap-3 text-[var(--text-secondary)]">
          <span className="hidden sm:inline">CLICK ANY PORTAL BELOW TO SEND HOP</span>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="px-2 py-0.5 border border-[var(--line-strong)] text-[9.5px] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
          >
            {isPaused ? 'RESUME HOP ▶' : 'AUTO-HOP ●'}
          </button>
        </div>
      </div>

      {/* =====================================================================
          LIVING PANORAMIC WORLD-BLOOMING STAGE
         ===================================================================== */}
      <div className="relative h-[460px] sm:h-[520px] lg:h-[560px] w-full bg-[#121110] overflow-hidden select-none">
        {/* Previous World Layer (stays visible underneath while the new world irises open!) */}
        <img
          src={prevCfg.realmArt}
          alt={previousWorld.name}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />

        {/* Newly Bloomed World Layer — Expands as a Circular Portal Iris from Hop's Landing Paws */}
        <div
          key={`iris-${revealKey}-${currentWorld.id}`}
          style={
            {
              '--iris-x': `${revealOriginX}%`,
            } as React.CSSProperties
          }
          className="absolute inset-0 world-iris-reveal"
        >
          <img
            src={currentCfg.realmArt}
            alt={currentWorld.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Cinematic Readability Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0D0C]/80 via-transparent to-[#0E0D0C]/92"
        />

        {/* 60 FPS Interactive Canvas: Parabolic Arcs, Stardust Comet Trail, Impact Ripples & Ambient Motes */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 w-full h-full z-20"
        />

        {/* Top Floating Editorial World Dossier Strip */}
        <div className="relative z-20 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div
            key={`meta-${currentWorld.id}`}
            className="peer-enter max-w-lg bg-[#141413]/82 backdrop-blur-sm border border-[#EAE6DD]/20 p-4 sm:p-5 text-[#EAE6DD] space-y-2.5"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#FF9900]">
              <span>REALM {currentWorld.code}</span>
              <span className="opacity-45">·</span>
              <span>
                {currentWorld.archetype} ({currentWorld.star})
              </span>
            </div>
            <h3 className="font-display text-4xl sm:text-5xl font-black uppercase leading-[0.88] text-[#EAE6DD]">
              {currentWorld.name}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#EAE6DD]/82 leading-relaxed">
              {currentWorld.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[9px] uppercase">
              {currentWorld.highlights.map((h) => (
                <span
                  key={h}
                  className="px-2 py-0.5 border border-[#EAE6DD]/25 bg-[#EAE6DD]/[0.06] text-[#EAE6DD]"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <a
              href={currentCfg.realmUrl}
              className="reticle-btn px-4 py-2.5 bg-[#FF9900] text-[#141413] hover:bg-[#EAE6DD] text-[10px] font-semibold shadow-[3px_3px_0px_#141413]"
            >
              ENTER {currentWorld.shortName} ↗
            </a>
          </div>
        </div>

        {/* Animated Hop the Rabbit Character Leaping Across the Parabolic Arc */}
        <HopSprite hop={hop} />

        {/* Three Interactive World Portal Pedestals Along the Horizon (18%, 50%, 82%) */}
        <div className="absolute inset-x-0 bottom-4 sm:bottom-6 z-30 h-28 pointer-events-none">
          {WORLDS.map((w) => {
            const isActive = activeIdx === w.index;
            const cfg = LENSES[w.id];
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => hopToWorld(w.index)}
                style={{ left: `${w.xPct}%` }}
                className="pointer-events-auto absolute bottom-0 -translate-x-1/2 flex flex-col items-center gap-2 group focus:outline-none"
                aria-label={`Send Hop to ${w.name}`}
              >
                {/* Glowing Portal Pedestal Ring */}
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-0.5 transition-all duration-300 ${
                    isActive
                      ? 'border-2 border-[#FF9900] scale-110 shadow-[0_0_24px_rgba(255,153,0,0.45)]'
                      : 'border border-[#EAE6DD]/40 opacity-80 group-hover:opacity-100 group-hover:border-[#FF9900] group-hover:scale-105'
                  }`}
                >
                  <img
                    src={cfg.realmArt}
                    alt={w.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                  <span
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 font-mono text-[8px] uppercase font-semibold ${
                      isActive
                        ? 'bg-[#FF9900] text-[#141413]'
                        : 'bg-[#141413] text-[#EAE6DD] border border-[#EAE6DD]/30'
                    }`}
                  >
                    {w.code}
                  </span>
                </div>

                {/* Pedestal Label */}
                <div className="text-center whitespace-nowrap">
                  <div
                    className={`font-display text-lg sm:text-xl font-black uppercase leading-none tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#FF9900]'
                        : 'text-[#EAE6DD]/85 group-hover:text-[#EAE6DD]'
                    }`}
                  >
                    {w.shortName}
                  </div>
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#EAE6DD]/60 hidden sm:block">
                    {w.archetype} · {w.star}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Companion Strip */}
      <div className="px-4 sm:px-5 py-3 rule-t bg-[var(--bg-panel)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src="/images/redesign/hop-mascot.jpg"
            alt="Hop the Rabbit"
            className="w-9 h-9 object-cover border border-[#FF9900] shrink-0"
          />
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            <span className="text-[var(--oracle-ink)] font-semibold mr-2">HOP THE RABBIT</span>
            <span>YOUR GUIDE ACROSS ALL THREE PLAYABLE WORLDS IN /REALMS</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] uppercase">
          {WORLDS.map((w) => (
            <a
              key={w.id}
              href={LENSES[w.id].realmUrl}
              className={`px-2.5 py-1 border transition-colors ${
                activeIdx === w.index
                  ? 'border-[#FF9900] text-[var(--oracle-ink)] bg-[#FF9900]/10 font-semibold'
                  : 'border-[var(--line-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              {w.shortName} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
