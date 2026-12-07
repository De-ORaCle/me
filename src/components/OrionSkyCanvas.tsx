import React, { useEffect, useRef } from 'react';
import { type LensId } from '../data/portfolioData';

export interface BeltStarMeta {
  lens: Exclude<LensId, 'all'>;
  code: string;
  star: string;
  role: string;
  raDec: string;
  left: string;
  top: string;
}

export const BELT_STARS: BeltStarMeta[] = [
  {
    lens: 'soldier',
    code: '01',
    star: 'ALNITAK',
    role: 'The Soldier · Build',
    raDec: 'RA 05h40m · DEC -01°56′',
    left: '63%',
    top: '57%',
  },
  {
    lens: 'poet',
    code: '02',
    star: 'ALNILAM',
    role: 'The Poet · Design & Write',
    raDec: 'RA 05h36m · DEC -01°12′',
    left: '71%',
    top: '48%',
  },
  {
    lens: 'king',
    code: '03',
    star: 'MINTAKA',
    role: 'The King · Lead',
    raDec: 'RA 05h32m · DEC -00°17′',
    left: '79%',
    top: '40%',
  },
];

interface OrionSkyCanvasProps {
  activeLens: LensId;
  onSelectLens: (lens: LensId) => void;
  onHoverStar?: (star: BeltStarMeta | null) => void;
  /** 0 = Drafting Daylight, 0..1 = Volumetric Sunset/Sunrise, 1 = Observatory Charcoal */
  skyProgress: number;
  xrayMode?: boolean;
}

type RGB = [number, number, number];

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRGB(c1: RGB, c2: RGB, t: number): string {
  const ct = clamp01(t);
  return `rgb(${Math.round(lerp(c1[0], c2[0], ct))}, ${Math.round(
    lerp(c1[1], c2[1], ct)
  )}, ${Math.round(lerp(c1[2], c2[2], ct))})`;
}

function sampleStops(stops: [number, RGB][], p: number): string {
  const cp = clamp01(p);
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (cp >= t0 && cp <= t1) {
      return lerpRGB(c0, c1, (cp - t0) / (t1 - t0 || 1));
    }
  }
  const last = stops[stops.length - 1][1];
  return `rgb(${last[0]}, ${last[1]}, ${last[2]})`;
}

// Matte Newsprint -> Volumetric Amber Dusk -> Warm Observatory Charcoal (Artemii + Rose Island)
const ZENITH_STOPS: [number, RGB][] = [
  [0.0, [234, 230, 221]], // #EAE6DD Newsprint
  [0.36, [66, 44, 48]],   // Warm dusk umber
  [0.68, [26, 24, 22]],   // Deep observatory charcoal
  [1.0, [22, 22, 20]],    // #161614 Charcoal paper
];

const MID_STOPS: [number, RGB][] = [
  [0.0, [228, 222, 210]], // Subtle atmospheric stone
  [0.36, [196, 86, 24]],  // Architectural burnt orange
  [0.68, [68, 34, 20]],   // Amber chiaroscuro shadow
  [1.0, [24, 23, 21]],    // Deep charcoal
];

const HORIZON_STOPS: [number, RGB][] = [
  [0.0, [222, 215, 200]], // Warm drafting horizon
  [0.4, [255, 153, 0]],   // Pure Oracle Orange #FF9900
  [0.74, [186, 74, 14]],  // Ember horizon
  [1.0, [22, 22, 20]],    // #161614
];

export const OrionSkyCanvas: React.FC<OrionSkyCanvasProps> = ({
  activeLens,
  onSelectLens,
  onHoverStar,
  skyProgress,
  xrayMode = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const progressRef = useRef(clamp01(skyProgress));
  const xrayRef = useRef(xrayMode);

  progressRef.current = clamp01(skyProgress);
  xrayRef.current = xrayMode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const setSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, canvas.offsetWidth);
      const h = Math.max(1, canvas.offsetHeight);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();
    window.addEventListener('resize', setSize);

    // 3D starfield distributed in perspective depth
    const stars = Array.from({ length: 150 }, (_, i) => ({
      x: ((i * 7919 + 137) % 1000) / 1000,
      y: ((i * 6271 + 419) % 1000) / 1000,
      z: 0.25 + ((i * 2971) % 100) / 100,
      r: i % 9 === 0 ? 1.7 : i % 3 === 0 ? 1.15 : 0.75,
      phase: (i * 1.13) % (Math.PI * 2),
      speed: 0.008 + (i % 5) * 0.003,
    }));

    // Orion skeleton coordinates framed cleanly in open mid-right celestial stage (zero collision with H1 or readout)
    const orionNodes = [
      { id: 'betelgeuse', x: 0.60, y: 0.30, r: 3.1, label: 'α ORI' },
      { id: 'bellatrix', x: 0.82, y: 0.32, r: 2.3, label: 'γ ORI' },
      { id: 'alnitak', x: 0.63, y: 0.57, r: 4.0, label: 'ζ ORI' },
      { id: 'alnilam', x: 0.71, y: 0.48, r: 4.6, label: 'ε ORI' },
      { id: 'mintaka', x: 0.79, y: 0.40, r: 4.0, label: 'δ ORI' },
      { id: 'saiph', x: 0.62, y: 0.72, r: 2.5, label: 'κ ORI' },
      { id: 'rigel', x: 0.84, y: 0.68, r: 3.3, label: 'β ORI' },
    ];

    const edges = [
      [0, 1],
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [5, 6],
    ];

    let t = 0;
    const render = () => {
      try {
        t += 1;
        const w = Math.max(1, canvas.offsetWidth);
        const h = Math.max(1, canvas.offsetHeight);
        const p = clamp01(progressRef.current);
        const isXray = xrayRef.current;

        // Smooth camera damping
        mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.06;
        mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.06;
        const mx = (mouseRef.current.x - 0.5) * 26;
        const my = (mouseRef.current.y - 0.5) * 18;

        // 1. Atmospheric Sky Surface
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, sampleStops(ZENITH_STOPS, p));
        skyGrad.addColorStop(0.58, sampleStops(MID_STOPS, p));
        skyGrad.addColorStop(1, sampleStops(HORIZON_STOPS, p));
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        // 2. Architectural Drafting Grid inside the Hero Sky
        const gridStep = 56;
        ctx.strokeStyle = isXray
          ? 'rgba(255, 153, 0, 0.22)'
          : p < 0.45
          ? 'rgba(20, 20, 19, 0.055)'
          : 'rgba(234, 230, 221, 0.048)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let gx = 0; gx < w; gx += gridStep) {
          ctx.moveTo(gx + 0.5, 0);
          ctx.lineTo(gx + 0.5, h);
        }
        for (let gy = 0; gy < h; gy += gridStep) {
          ctx.moveTo(0, gy + 0.5);
          ctx.lineTo(w, gy + 0.5);
        }
        ctx.stroke();

        // 3. Artemii-style Volumetric Amber Chiaroscuro Lighting (centered on Orion Belt)
        const cx = w * 0.71 + mx * 0.45;
        const cy = h * 0.49 + my * 0.45;
        const sunsetWave = Math.max(0, Math.sin(p * Math.PI));

        const volRadius = Math.max(120, Math.max(w, h) * lerp(0.42, 0.62, Math.max(sunsetWave, p * 0.65)));
        const volGrad = ctx.createRadialGradient(cx, cy, 6, cx, cy, volRadius);
        if (p < 0.48) {
          const dayAmber = lerp(0.11, 0.46, sunsetWave);
          volGrad.addColorStop(0, `rgba(255, 153, 0, ${dayAmber.toFixed(3)})`);
          volGrad.addColorStop(0.45, `rgba(217, 93, 0, ${(dayAmber * 0.35).toFixed(3)})`);
          volGrad.addColorStop(1, 'rgba(255, 153, 0, 0)');
        } else {
          // Warm chiaroscuro spotlight in charcoal observatory mode
          const nightAmber = lerp(0.36, 0.24, (p - 0.48) / 0.52);
          volGrad.addColorStop(0, `rgba(255, 153, 0, ${nightAmber.toFixed(3)})`);
          volGrad.addColorStop(0.38, `rgba(184, 72, 12, ${(nightAmber * 0.42).toFixed(3)})`);
          volGrad.addColorStop(1, 'rgba(22, 22, 20, 0)');
        }
        ctx.fillStyle = volGrad;
        ctx.fillRect(0, 0, w, h);

        // 4. 3D-Projected Rotating Celestial Astrolabe Sphere (Desktop only — covered by Dossier on mobile)
        const showConstellation = w >= 1024;
        if (showConstellation) {
          const sphereR = Math.min(w, h) * 0.24;
          const yaw = t * 0.0022 + (mouseRef.current.x - 0.5) * 0.65;
          const pitch = 0.32 + (mouseRef.current.y - 0.5) * 0.35;

          const strokePrimary = isXray
            ? 'rgba(255, 153, 0, 0.45)'
            : p < 0.48
            ? 'rgba(20, 20, 19, 0.14)'
            : 'rgba(255, 153, 0, 0.22)';

          const strokeSecondary = isXray
            ? 'rgba(255, 153, 0, 0.28)'
            : p < 0.48
            ? 'rgba(201, 91, 0, 0.18)'
            : 'rgba(234, 230, 221, 0.11)';

          ctx.save();
          // Outer precision graduated dial ring
          ctx.strokeStyle = strokePrimary;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, sphereR * 1.18, 0, Math.PI * 2);
          ctx.stroke();

          // 36 degree tick marks around outer astrolabe ring
          for (let deg = 0; deg < 360; deg += 10) {
            const rad = (deg * Math.PI) / 180 + yaw * 0.35;
            const inner = deg % 30 === 0 ? sphereR * 1.13 : sphereR * 1.16;
            const outer = sphereR * 1.18;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
            ctx.lineTo(cx + Math.cos(rad) * outer, cy + Math.sin(rad) * outer);
            ctx.stroke();
          }

          // 3D wireframe meridian rings projected to 2D
          const draw3DRing = (tiltX: number, tiltZ: number, radius: number, color: string) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            const segs = 64;
            for (let i = 0; i <= segs; i++) {
              const a = (i / segs) * Math.PI * 2;
              let x = Math.cos(a) * radius;
              let y = Math.sin(a) * radius;
              let z = 0;

              // Rotate around X
              const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
              const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
              // Rotate around Y (yaw)
              const x2 = x * Math.cos(yaw + tiltZ) + z1 * Math.sin(yaw + tiltZ);
              const z2 = -x * Math.sin(yaw + tiltZ) + z1 * Math.cos(yaw + tiltZ);
              // Rotate around X (pitch)
              const y3 = y1 * Math.cos(pitch) - z2 * Math.sin(pitch);
              const z3 = y1 * Math.sin(pitch) + z2 * Math.cos(pitch);

              const perspective = 680 / (680 + z3);
              const px = cx + x2 * perspective;
              const py = cy + y3 * perspective;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          };

          draw3DRing(Math.PI / 2.2, 0, sphereR, strokeSecondary);
          draw3DRing(Math.PI / 3.1, Math.PI / 3, sphereR * 0.92, strokeSecondary);
          draw3DRing(Math.PI / 1.7, -Math.PI / 4, sphereR * 0.78, strokePrimary);

          // Celestial axis crosshairs through Orion's center
          ctx.strokeStyle = strokePrimary;
          ctx.setLineDash([3, 6]);
          ctx.beginPath();
          ctx.moveTo(cx - sphereR * 1.45, cy);
          ctx.lineTo(cx + sphereR * 1.45, cy);
          ctx.moveTo(cx, cy - sphereR * 1.35);
          ctx.lineTo(cx, cy + sphereR * 1.35);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // 5. Perspective Starfield (Subtle architectural flecks in daylight, crisp stars at night)
        for (const s of stars) {
          const sx = s.x * w + mx * s.z;
          const sy = s.y * h + my * s.z;
          const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
          if (p < 0.38) {
            const a = clamp01((1 - p / 0.38) * 0.16 * twinkle);
            ctx.fillStyle = `rgba(20, 20, 19, ${a.toFixed(3)})`;
          } else {
            const em = clamp01((p - 0.3) / 0.65);
            const a = clamp01(em * (0.24 + 0.62 * twinkle));
            ctx.fillStyle = `rgba(234, 230, 221, ${a.toFixed(3)})`;
          }
          ctx.fillRect(sx, sy, s.r * 1.25, s.r * 1.25);
        }

        // 6. Orion Constellation Vector Lines & Outer Stars (Desktop only)
        if (showConstellation) {
          ctx.strokeStyle =
            p < 0.48
              ? 'rgba(201, 91, 0, 0.42)'
              : 'rgba(255, 153, 0, 0.45)';
          ctx.lineWidth = 1.2;
          for (const [a, b] of edges) {
            const na = orionNodes[a];
            const nb = orionNodes[b];
            ctx.beginPath();
            ctx.moveTo(na.x * w + mx * 0.45, na.y * h + my * 0.45);
            ctx.lineTo(nb.x * w + mx * 0.45, nb.y * h + my * 0.45);
            ctx.stroke();
          }

          // 7. Outer Orion Stars + Astronomical Bayer Designations (α ORI, β ORI, etc.)
          ctx.font = '10px "Fragment Mono", monospace';
          for (const node of orionNodes) {
            if (node.id === 'alnitak' || node.id === 'alnilam' || node.id === 'mintaka') continue;
            const nx = node.x * w + mx * 0.45;
            const ny = node.y * h + my * 0.45;
            ctx.fillStyle = p < 0.48 ? '#141413' : '#EAE6DD';
            ctx.beginPath();
            ctx.arc(nx, ny, node.r, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = p < 0.48 ? 'rgba(20, 20, 19, 0.5)' : 'rgba(234, 230, 221, 0.55)';
            ctx.fillText(node.label, nx + 7, ny + 3);
          }
        }
      } finally {
        animId = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setSize);
    };
  }, []);

  const isLight = clamp01(skyProgress) < 0.48;

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current.tx = (e.clientX - rect.left) / rect.width;
        mouseRef.current.ty = (e.clientY - rect.top) / rect.height;
      }}
      className="absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Precision Optical Targeting Reticles on Orion's 3 Belt Stars (Desktop) */}
      <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
        {BELT_STARS.map((b) => {
          const isFocused = activeLens === b.lens;
          const isAll = activeLens === 'all';
          return (
            <button
              key={b.lens}
              type="button"
              onClick={() => onSelectLens(activeLens === b.lens ? 'all' : b.lens)}
              onMouseEnter={() => onHoverStar?.(b)}
              onMouseLeave={() => onHoverStar?.(null)}
              style={{ left: b.left, top: b.top }}
              className="pointer-events-auto cursor-pointer absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
              aria-label={`Select ${b.star} — ${b.role}`}
            >
              {/* Optical Reticle Box (No Frosted Pills!) */}
              <div
                className={`relative flex items-center justify-center transition-all duration-200 ${
                  isFocused
                    ? 'w-12 h-12 border border-[#FF9900] bg-[#FF9900]/15'
                    : isAll
                    ? isLight
                      ? 'w-9 h-9 border border-[#141413]/35 group-hover:w-11 group-hover:h-11 group-hover:border-[#FF9900] group-hover:bg-[#FF9900]/15'
                      : 'w-9 h-9 border border-[#EAE6DD]/35 group-hover:w-11 group-hover:h-11 group-hover:border-[#FF9900] group-hover:bg-[#FF9900]/15'
                    : 'w-7 h-7 border border-current opacity-40 group-hover:opacity-100 group-hover:w-10 group-hover:h-10 group-hover:border-[#FF9900]'
                }`}
              >
                {/* Corner crosshairs */}
                <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#FF9900]" />
                <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#FF9900]" />

                {/* Diamond star core */}
                <span
                  className={`block rotate-45 transition-all duration-200 ${
                    isFocused
                      ? 'w-2.5 h-2.5 bg-[#FF9900]'
                      : isAll
                      ? 'w-2 h-2 bg-[#FF9900] group-hover:scale-125'
                      : isLight
                      ? 'w-1.5 h-1.5 bg-[#141413]'
                      : 'w-1.5 h-1.5 bg-[#EAE6DD]'
                  }`}
                />
              </div>

              {/* Minimal Architectural Spec Stamp (Zero Glassmorphism) */}
              <div
                className={`absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap text-left font-mono text-[10px] tracking-[0.12em] uppercase transition-all duration-200 px-2 py-1 border ${
                  isFocused
                    ? 'bg-[#141413] text-[#FF9900] border-[#FF9900] translate-x-1'
                    : isLight
                    ? 'bg-[#F4F1EA] text-[#141413] border-[#141413]/25 opacity-90 group-hover:bg-[#141413] group-hover:text-[#F4F1EA] group-hover:border-[#141413]'
                    : 'bg-[#161614] text-[#EAE6DD] border-[#EAE6DD]/25 opacity-85 group-hover:bg-[#FF9900] group-hover:text-[#141413] group-hover:border-[#FF9900]'
                }`}
              >
                <span className="text-[#FF9900] group-hover:text-current mr-1.5">{b.code}</span>
                <span>{b.star}</span>
                <span className="mx-1.5 opacity-40">/</span>
                <span className="opacity-80">{b.lens.toUpperCase()}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
