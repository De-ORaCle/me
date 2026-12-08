import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LENSES,
  PROJECTS,
  EXPERIENCE,
  ESSAYS,
  TESTIMONIALS,
  type LensId,
  type ProjectItem,
} from '../data/portfolioData';
import { OracleMark } from './OracleMark';
import { PersonaGlyph } from './PersonaGlyphs';
import { OrionSkyCanvas, BELT_STARS, type BeltStarMeta } from './OrionSkyCanvas';
import { SplitFlapText } from './SplitFlapText';
import { SystemSpecimenPlate } from './SystemSpecimenPlate';
import { ProjectMediaSlider } from './ProjectMediaSlider';
import {
  ElectpollBallotWidget,
  AuraUIGestureWidget,
  VestitudeCrmWidget,
  ShreddrUnshredWidget,
  GesturaPipelineWidget,
} from './InteractiveWidgets';
import { OracleCommandDeck } from './OracleCommandDeck';

const SANDBOX_DECK = [
  { id: 'electpoll', code: '01', label: 'ELECTPOLL BALLOT', widget: 'electpoll-ballot' as const },
  { id: 'auraui', code: '02', label: 'AURAUI SPATIAL PAD', widget: 'auraui-gesture' as const },
  { id: 'shreddr', code: '03', label: 'SHREDDR SOLVER', widget: 'shreddr-unshred' as const },
  { id: 'vestitude', code: '04', label: 'VESTITUDE CTO IMPACT', widget: 'vestitude-crm' as const },
  { id: 'gestura', code: '05', label: 'GESTURA · DEVISOR', widget: 'gestura-pipeline' as const },
];

const MODE_LABELS: Record<LensId, { flap: string; displayWord: string; stamp: string }> = {
  all: {
    flap: 'SOLDIER, POET, KING',
    displayWord: 'BUKOLA OLAPADE',
    stamp: 'DESIGN ENGINEER · IBADAN',
  },
  soldier: {
    flap: 'STAR I · ALNITAK · BUILD',
    displayWord: 'THE SOLDIER',
    stamp: 'AI & FULL-STACK LAB',
  },
  poet: {
    flap: 'STAR II · ALNILAM · DESIGN & WRITE',
    displayWord: 'THE POET',
    stamp: 'UX CRAFT & 19 LETTERS',
  },
  king: {
    flap: 'STAR III · MINTAKA · LEAD',
    displayWord: 'THE KING',
    stamp: 'CTO · FOUNDER · 100+ ELECTIONS',
  },
};

function renderSandboxWidget(widgetType?: ProjectItem['interactiveWidget']) {
  if (widgetType === 'electpoll-ballot') return <ElectpollBallotWidget />;
  if (widgetType === 'auraui-gesture') return <AuraUIGestureWidget />;
  if (widgetType === 'vestitude-crm') return <VestitudeCrmWidget />;
  if (widgetType === 'shreddr-unshred') return <ShreddrUnshredWidget />;
  if (widgetType === 'gestura-pipeline') return <GesturaPipelineWidget />;
  return null;
}

export const FormalPortfolio: React.FC = () => {
  const [lens, setLens] = useState<LensId>('all');
  const [hoveredStar, setHoveredStar] = useState<BeltStarMeta | null>(null);

  // Master-Detail Split Workbench state (zero dead whitespace)
  const [selectedProjectId, setSelectedProjectId] = useState<string>('electpoll');
  const [dossierView, setDossierView] = useState<'visual' | 'sandbox'>('visual');
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('electpoll');
  const [activeSandboxIdx, setActiveSandboxIdx] = useState<number>(0);

  // Editorial & Experience state
  const [essayConstellation, setEssayConstellation] = useState<string>('ALL');
  const [expandedExpIdx, setExpandedExpIdx] = useState<number | null>(0);
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);
  const [peerPaused, setPeerPaused] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // Instrument state: Command Deck (Cmd+K), secret X-Ray Grid (ESC), Live Ibadan Clock
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [xrayMode, setXrayMode] = useState<boolean>(false);
  const [ibadanTime, setIbadanTime] = useState<string>('--:--');
  const [cursorCoords, setCursorCoords] = useState({ x: 0, y: 0 });

  // Surface Flip: Drafting Newsprint (0) <-> Observatory Charcoal (1)
  const [targetTheme, setTargetTheme] = useState<'light' | 'dark'>('light');
  const [skyProgress, setSkyProgress] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);
  const skyProgressRef = useRef<number>(0);
  const targetThemeRef = useRef<'light' | 'dark'>('light');

  useEffect(() => {
    const activeTheme = skyProgress < 0.48 ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', activeTheme);
  }, [skyProgress]);

  // Gentle auto-advance for Peer Endorsements (pauses cleanly on hover/focus)
  useEffect(() => {
    if (peerPaused) return;
    const timer = setTimeout(() => {
      setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearTimeout(timer);
  }, [testimonialIdx, peerPaused]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qLens = params.get('lens') as LensId | null;
    if (qLens && LENSES[qLens]) {
      setLens(qLens);
    }

    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIbadanTime(formatted);
      } catch {
        setIbadanTime(new Date().toTimeString().slice(0, 5));
      }
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 15000);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setCmdOpen((isOpen) => {
          if (isOpen) return false;
          setXrayMode((x) => !x);
          return false;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearInterval(clockInterval);
      window.removeEventListener('keydown', onKeyDown);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const toggleSkyTheme = () => {
    const nextTheme = targetThemeRef.current === 'light' ? 'dark' : 'light';
    targetThemeRef.current = nextTheme;
    setTargetTheme(nextTheme);

    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    const startVal = Math.max(0, Math.min(1, skyProgressRef.current));
    const endVal = nextTheme === 'dark' ? 1 : 0;
    const distance = Math.abs(endVal - startVal);
    if (distance < 0.005) {
      skyProgressRef.current = endVal;
      setSkyProgress(endVal);
      return;
    }

    const duration = Math.max(420, 1500 * distance);
    let startTime: number | null = null;

    const step = (now: number) => {
      if (startTime === null) startTime = now;
      const rawT = Math.max(0, Math.min(1, (now - startTime) / duration));
      const eased =
        rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
      const current = Math.max(0, Math.min(1, startVal + (endVal - startVal) * eased));

      skyProgressRef.current = current;
      setSkyProgress(current);

      if (rawT < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        skyProgressRef.current = endVal;
        setSkyProgress(endVal);
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  const handleSelectLens = (next: LensId) => {
    setLens(next);
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('lens');
    else url.searchParams.set('lens', next);
    window.history.replaceState({}, '', url.toString());
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('benjaminolapade@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = 'mailto:benjaminolapade@gmail.com';
    }
  };

  const clampedSky = Math.max(0, Math.min(1, skyProgress));
  const isLightMode = clampedSky < 0.48;
  const sunsetWash = Math.max(0, Math.sin(clampedSky * Math.PI));

  const activeLens = LENSES[lens];
  const activeModeMeta = MODE_LABELS[lens];

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter((p) => p.lenses.includes(lens)).sort(
        (a, b) => a.featuredOrder - b.featuredOrder
      ),
    [lens]
  );

  const selectedProject =
    filteredProjects.find((p) => p.id === selectedProjectId) || filteredProjects[0];

  const selectLedgerProject = (project: ProjectItem) => {
    setSelectedProjectId(project.id);
    setDossierView('visual');
    setMobileExpandedId((prev) => (prev === project.id ? null : project.id));
  };

  const stepLedgerProject = (dir: -1 | 1) => {
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const next = filteredProjects[(idx + dir + filteredProjects.length) % filteredProjects.length];
    if (next) {
      setSelectedProjectId(next.id);
      setDossierView('visual');
    }
  };

  const filteredExperience = EXPERIENCE.filter((e) => e.lenses.includes(lens));

  const visibleEssays = useMemo(() => {
    if (essayConstellation === 'ALL') return ESSAYS.slice(0, 6);
    return ESSAYS.filter((e) => e.constellation === essayConstellation);
  }, [essayConstellation]);

  const activeTestimonial = TESTIMONIALS[testimonialIdx];
  const targetStar =
    hoveredStar || BELT_STARS.find((s) => s.lens === lens) || BELT_STARS[1];

  return (
    <div
      data-theme={isLightMode ? 'light' : 'dark'}
      data-xray={xrayMode ? 'true' : 'false'}
      onMouseMove={(e) => {
        if (xrayMode) setCursorCoords({ x: e.clientX, y: e.clientY });
      }}
      className="instrument-transition drafting-grid min-h-screen w-full max-w-full overflow-x-clip bg-[var(--bg-page)] text-[var(--text-main)] relative selection:bg-[#FF9900] selection:text-[#141413]"
    >
      {/* Sunset Chiaroscuro Horizon Wash during Day <-> Night transition */}
      <div
        aria-hidden="true"
        style={{
          opacity: (sunsetWash * 0.34).toFixed(3),
          background:
            'linear-gradient(180deg, rgba(46, 26, 28, 0.38) 0%, rgba(201, 91, 0, 0.44) 55%, rgba(255, 153, 0, 0.56) 100%)',
        }}
        className="pointer-events-none fixed inset-0 z-30 transition-none"
      />

      {/* Secret Mathematical Blueprint X-Ray Overlay (ESC) */}
      {xrayMode && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
          <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 grid grid-cols-12 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-full border-x border-[#FF9900]/20 flex items-end justify-center pb-14"
              >
                <span className="font-mono text-[9px] text-[#FF9900]/75">
                  C{String(i + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
          <div className="fixed bottom-4 left-4 bg-[#141413] text-[#FF9900] border border-[#FF9900] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] flex items-center gap-3">
            <span>X-RAY GRID</span>
            <span className="text-[#EAE6DD]">
              X:{cursorCoords.x}px Y:{cursorCoords.y}px
            </span>
            <span className="opacity-70">ESC TO EXIT</span>
          </div>
        </div>
      )}

      {/* =====================================================================
          TOP ARCHITECTURAL RAIL (CLEAN, UNCLUTTERED, 1-TO-1 SECTION INDICES)
         ===================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 h-11 bg-[var(--bg-rail)] backdrop-blur-sm rule-b">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em]">
          {/* Left: Oracle Mark + Name + Grounded Ibadan Local Time */}
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              className="flex items-center gap-2 text-[var(--text-main)] hover:text-[var(--oracle-ink)] transition-colors shrink-0"
            >
              <OracleMark lens={lens} size={21} />
              <span className="font-semibold tracking-[0.14em]">BUKOLA OLAPADE</span>
            </a>
            <span className="hidden md:inline text-[var(--line-strong)]">·</span>
            <span className="hidden md:inline text-[var(--text-secondary)]">
              IBADAN {ibadanTime} WAT
            </span>
          </div>

          {/* Center: Synchronized 01-05 Section Index */}
          <nav className="hidden lg:flex items-center gap-6 text-[var(--text-secondary)]">
            <a href="#about" className="hover:text-[var(--text-main)] transition-colors">
              01 ABOUT
            </a>
            <a href="#work" className="hover:text-[var(--text-main)] transition-colors">
              02 WORK
            </a>
            <a href="#letters" className="hover:text-[var(--text-main)] transition-colors">
              03 LETTERS
            </a>
            <a href="#path" className="hover:text-[var(--text-main)] transition-colors">
              04 PATH
            </a>
            <a href="#contact" className="hover:text-[var(--text-main)] transition-colors">
              05 CONTACT
            </a>
          </nav>

          {/* Right: Minimal Dual Controls (⌘K + Day/Night Flip) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="px-2.5 py-1 border border-[var(--line-strong)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
              title="Open Command Deck (Ctrl/Cmd + K) · Press ESC for X-Ray Grid"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={toggleSkyTheme}
              aria-label="Toggle between Daylight Newsprint and Observatory Charcoal"
              className="px-2.5 py-1 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] transition-colors font-semibold"
            >
              {targetTheme === 'light' ? '☾ ORION' : '☀ DAY'}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          HERO: MONUMENTAL SKYBAND + 3D ORION OBSERVATORY + FLOATING DOSSIER
         ===================================================================== */}
      <section className="relative min-h-[100svh] w-full pt-11 flex flex-col justify-between rule-b overflow-hidden">
        <OrionSkyCanvas
          activeLens={lens}
          onSelectLens={handleSelectLens}
          onHoverStar={setHoveredStar}
          skyProgress={skyProgress}
          xrayMode={xrayMode}
        />

        {/* Upper Skyband: Clean Coordinates + Monumental Display Type + Single Adaptive Stamp */}
        <div className="relative z-10 pointer-events-none max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-7 sm:pt-9">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-1.5">
            <span>
              <SplitFlapText text={activeModeMeta.flap} />
            </span>
            <span className="hidden sm:inline">7.3775° N, 3.9470° E</span>
          </div>

          <div className="relative inline-flex flex-wrap items-start gap-4 max-w-full">
            <h1
              className={`font-display font-black uppercase tracking-[-0.015em] leading-[0.84] text-[clamp(4.4rem,11.8vw,10.8rem)] select-none ${
                isLightMode ? 'text-[#141413]' : 'text-[#FF9900]'
              }`}
            >
              <SplitFlapText text={activeModeMeta.displayWord} durationMs={380} />
            </h1>

            <div
              className={`hidden sm:inline-block mt-2 md:mt-4 -rotate-3 border-2 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                isLightMode
                  ? 'bg-[#FF9900] text-[#141413] border-[#141413] stamp-shadow'
                  : 'bg-[#EAE6DD] text-[#141413] border-[#141413] shadow-[3px_3px_0px_#FF9900]'
              }`}
            >
              {activeModeMeta.stamp}
            </div>
          </div>
        </div>

        {/* Lower Stage: Stark Floating Swiss Dossier (Left) + Unboxed Celestial Telemetry (Right) */}
        <div className="relative z-10 pointer-events-none max-w-[1440px] w-full mx-auto px-4 sm:px-8 pb-7 sm:pb-9 pt-8 flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-6">
          <aside className="pointer-events-auto relative w-full max-w-[520px] bg-[var(--bg-dossier)] text-[var(--text-dossier)] border border-[#141413] p-5 sm:p-6 stamp-shadow-adaptive">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line-dossier)] font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.08em] sm:tracking-[0.14em]">
              <span className="font-semibold text-[#C95B00] whitespace-nowrap">{activeLens.starName}</span>
              <span className="text-[var(--text-dossier-muted)] whitespace-nowrap">IBADAN, NIGERIA</span>
            </div>

            <div className="py-4 space-y-2.5">
              <p className="font-sans text-lg sm:text-xl font-semibold leading-[1.24] tracking-[-0.015em] text-[#141413]">
                {activeLens.headlinePrefix}{' '}
                <span className="underline decoration-[#FF9900] decoration-2 underline-offset-4">
                  {activeLens.headlineItalic}
                </span>{' '}
                {activeLens.headlineSuffix}
              </p>
              <p className="text-xs sm:text-[13px] text-[var(--text-dossier-muted)] leading-relaxed">
                {activeLens.subheadline}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--line-dossier)] space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[var(--text-dossier-muted)]">
                <span className="whitespace-nowrap">ARCHETYPE LENS</span>
                <span className="hidden lg:inline whitespace-nowrap">OR CLICK ORION’S BELT ↗</span>
              </div>

              <div className="grid grid-cols-4 border border-[#141413]">
                {(
                  [
                    { id: 'all', code: '00', label: 'TRIAD' },
                    { id: 'soldier', code: '01', label: 'SOLDIER' },
                    { id: 'poet', code: '02', label: 'POET' },
                    { id: 'king', code: '03', label: 'KING' },
                  ] as const
                ).map((item) => {
                  const active = lens === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectLens(item.id)}
                      className={`py-2 px-1.5 font-mono text-[10px] uppercase tracking-[0.1em] border-r last:border-r-0 border-[#141413] transition-colors flex items-center justify-center gap-1 ${
                        active
                          ? 'bg-[#141413] text-[#FF9900] font-semibold'
                          : 'bg-transparent text-[#141413] hover:bg-[#FF9900]/20'
                      }`}
                    >
                      <span className="opacity-55 hidden sm:inline">{item.code}</span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Disciplined 2-Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#work"
                  className="reticle-btn px-4 py-2 bg-[#141413] text-[#F4F1EA] hover:bg-[#FF9900] hover:text-[#141413] text-[10px] font-semibold"
                >
                  EXPLORE WORK ({filteredProjects.length}) ↓
                </a>
                <a
                  href={activeLens.cvUrl}
                  download
                  className="reticle-btn px-4 py-2 border border-[#141413]/35 text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] text-[10px]"
                >
                  {activeLens.cvLabel} ↓
                </a>
              </div>
            </div>
          </aside>

          {/* Unboxed, Whisper-Clean Celestial Target Readout */}
          <div className="hidden lg:block text-right font-mono text-[10px] uppercase tracking-[0.14em] space-y-1 pb-1">
            <div className="text-[var(--oracle-ink)]">
              {targetStar.star} · {targetStar.raDec}
            </div>
            <div className="text-[var(--text-main)] font-sans text-xs font-medium normal-case tracking-normal">
              {targetStar.role}
            </div>
            <div className="text-[var(--text-secondary)] text-[9px]">
              CLICK ANY BELT STAR TO RETUNE · PRESS ESC FOR GRID
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01 // ABOUT: CREED, 3 NON-REDUNDANT PROOF POINTS & GALLERY PORTRAIT
         ===================================================================== */}
      <section id="about" className="rule-b bg-[var(--bg-panel)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              01 · ABOUT
            </div>

            <blockquote className="font-sans text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--text-main)]">
              “I notice problems around me, whether technical or not, and don’t rest till I have{' '}
              <span className="inline-block whitespace-nowrap bg-[#FF9900] text-[#141413] px-2 py-0.5 leading-tight">
                the solutions.
              </span>{' '}
              I ship fast and pride myself on the quality of the products I build.”
            </blockquote>

            <div className="grid sm:grid-cols-2 gap-6 text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              <p>
                Trained in Mathematics at the University of Ibadan and shaped across startups, hackathons, and enterprise architecture, I bridge product design, computer vision, and full-stack engineering in one loop.
              </p>
              <p>
                I am as comfortable contributing in a product strategy room as in a backend or computer-vision architecture review. Every project below is verifiable, shipped, or open-source.
              </p>
            </div>

            {/* Quiet 3-Stat Architectural Footnote */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 rule-t max-w-2xl">
              <div className="min-w-0">
                <div className="font-display text-[2rem] sm:text-5xl font-black leading-none whitespace-nowrap text-[var(--text-main)]">
                  7+ YRS
                </div>
                <div className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-snug text-[var(--oracle-ink)] mt-1.5">
                  Shipping Systems{' '}
                  <span className="whitespace-nowrap">(Since 2018)</span>
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-[2rem] sm:text-5xl font-black leading-none whitespace-nowrap text-[var(--text-main)]">
                  90%+
                </div>
                <div className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-snug text-[var(--oracle-ink)] mt-1.5">
                  Hackathon Win Rate
                </div>
              </div>
              <a
                href="https://github.com/De-ORaCle"
                target="_blank"
                rel="noopener noreferrer"
                className="group block min-w-0"
              >
                <div className="font-display text-[2rem] sm:text-5xl font-black leading-none whitespace-nowrap text-[var(--text-main)] group-hover:text-[var(--oracle-ink)] transition-colors">
                  106
                </div>
                <div className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-snug text-[var(--oracle-ink)] mt-1.5">
                  Public Repos ·{' '}
                  <span className="whitespace-nowrap">@De-ORaCle ↗</span>
                </div>
              </a>
            </div>
          </div>

          {/* Uncluttered Museum-Print Portrait Plate */}
          <div className="lg:col-span-4">
            <figure className="space-y-3">
              <div className="overflow-hidden aspect-[4/5] bg-[#161614] border border-[var(--line-strong)] group">
                <img
                  src="/images/portrait.jpg"
                  alt="Bukola Olusola Olapade"
                  className="w-full h-full object-cover object-top grayscale contrast-[1.06] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-500"
                />
              </div>
              <figcaption className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                <span>BUKOLA OLUSOLA OLAPADE</span>
                <span className="text-[var(--oracle-ink)]">@De-ORaCle</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 // SELECTED WORK — TRUE STRUCTURAL TRIAD MORPHING (#work)
         ===================================================================== */}
      <section id="work" className="rule-b">
        {/* Sticky Structural Mode Bar */}
        <div className="sticky top-11 z-30 bg-[var(--bg-page)] rule-b">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 sm:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex flex-wrap items-baseline justify-between sm:justify-start gap-x-3 gap-y-1">
              <div className="flex items-baseline gap-2 shrink-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] whitespace-nowrap">
                  02 ·
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight leading-none whitespace-nowrap text-[var(--text-main)]">
                  SELECTED WORK
                </h2>
              </div>
              <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[var(--oracle-ink)] whitespace-nowrap">
                {String(filteredProjects.length).padStart(2, '0')} ITEMS ·{' '}
                {lens === 'all'
                  ? 'MASTER LEDGER'
                  : lens === 'soldier'
                  ? 'ENGINEERING LAB'
                  : lens === 'poet'
                  ? 'PRINT BROADSHEET'
                  : 'EXECUTIVE DOSSIER'}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Structural Portfolio View Mode"
              className="grid grid-cols-4 sm:flex border border-[var(--line-strong)] font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.06em] sm:tracking-[0.1em]"
            >
              {(
                [
                  { id: 'all', label: '00 LEDGER' },
                  { id: 'soldier', label: '01 SOLDIER' },
                  { id: 'poet', label: '02 POET' },
                  { id: 'king', label: '03 KING' },
                ] as const
              ).map((mode) => {
                const active = lens === mode.id;
                return (
                  <button
                    key={mode.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => handleSelectLens(mode.id)}
                    className={`px-1.5 sm:px-3.5 py-2 border-r last:border-r-0 border-[var(--line-strong)] transition-colors flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                      active
                        ? 'bg-[var(--bg-inverted)] text-[#FF9900] font-semibold'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)]'
                    }`}
                  >
                    <span className="hidden sm:inline-flex">
                      <PersonaGlyph lens={mode.id} size={11} />
                    </span>
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* VIEW A: 00 TRIAD — MASTER-DETAIL SPLIT WORKBENCH (ZERO DEAD WHITESPACE) */}
        {lens === 'all' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 5 Cols: Compact Full 13-Item Swiss Index (All Projects Visible Together) */}
            <div className="lg:col-span-5 min-w-0 border border-[var(--line-strong)] bg-[var(--bg-panel)] flex flex-col justify-between">
              <div>
                <div className="grid grid-cols-12 px-4 py-2.5 rule-b font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)] bg-[var(--bg-page)]">
                  <span className="col-span-2">N°</span>
                  <span className="col-span-7">PROJECT</span>
                  <span className="col-span-3 text-right">YEAR</span>
                </div>

                <div className="divide-y divide-[var(--line)]">
                  {filteredProjects.map((project) => {
                    const isSelected = selectedProject.id === project.id;
                    const isMobileOpen = mobileExpandedId === project.id;
                    return (
                      <div key={project.id}>
                        <button
                          type="button"
                          onClick={() => selectLedgerProject(project)}
                          className={`w-full text-left grid grid-cols-12 items-center px-4 py-3 transition-colors ${
                            isSelected
                              ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)]'
                              : 'hover:bg-[var(--bg-subtle)] text-[var(--text-main)]'
                          }`}
                        >
                          <span
                            className={`col-span-2 font-mono text-[11px] ${
                              isSelected ? 'text-[#FF9900] font-semibold' : 'opacity-65'
                            }`}
                          >
                            {project.number}
                          </span>
                          <div className="col-span-7 pr-2 flex items-center gap-2 min-w-0">
                            <span className="font-sans text-sm sm:text-[15px] font-bold tracking-tight truncate">
                              {project.title}
                            </span>
                            {project.interactiveWidget && (
                              <span
                                title="Includes interactive sandbox"
                                className="inline-block w-1.5 h-1.5 shrink-0 bg-[#FF9900]"
                              />
                            )}
                          </div>
                          <div className="col-span-3 text-right font-mono text-[10px] uppercase tracking-[0.06em] opacity-75">
                            {project.year}
                          </div>
                        </button>

                        {/* Mobile-only inline accordion (Desktop uses the right-hand Live Dossier Stage) */}
                        {isMobileOpen && (
                          <div className="lg:hidden p-4 bg-[var(--bg-page)] rule-t space-y-4">
                            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--oracle-ink)]">
                              {project.category}
                            </div>
                            {project.gallery && project.gallery.length > 0 ? (
                              <ProjectMediaSlider
                                slides={project.gallery}
                                altBase={project.title}
                                frameClassName="aspect-[16/10]"
                                resetKey={project.id}
                              />
                            ) : project.image ? (
                              <div className="aspect-[16/10] bg-[#161614] border border-[var(--line)] overflow-hidden">
                                <img
                                  src={project.image}
                                  alt={project.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : (
                              <SystemSpecimenPlate
                                projectId={project.id}
                                title={project.title}
                                category={project.category}
                                number={project.number}
                              />
                            )}
                            <p className="text-xs text-[var(--text-main)] leading-relaxed">
                              {project.summary}
                            </p>
                            {project.interactiveWidget && renderSandboxWidget(project.interactiveWidget)}
                            <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="reticle-btn px-3 py-1.5 bg-[var(--bg-inverted)] text-[var(--text-inverted)]"
                                >
                                  LIVE ↗
                                </a>
                              )}
                              {project.repoUrl && (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="reticle-btn px-3 py-1.5 border border-[var(--line-strong)]"
                                >
                                  GITHUB ↗
                                </a>
                              )}
                              {project.caseStudyUrl && (
                                <a
                                  href={project.caseStudyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="reticle-btn px-3 py-1.5 border border-[var(--line-strong)]"
                                >
                                  CASE STUDY ↗
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="px-4 py-2.5 rule-t bg-[var(--bg-page)] font-mono text-[9px] uppercase tracking-[0.13em] text-[var(--text-secondary)] flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 bg-[#FF9900]" />
                  INTERACTIVE VIEW AVAILABLE
                </span>
                <span>{filteredProjects.length} SYSTEMS</span>
              </div>
            </div>

            {/* Right 7 Cols: Live Architectural Dossier & Sandbox Stage (Flush Height, Zero Void) */}
            <aside className="hidden lg:flex lg:col-span-7 min-w-0 border border-[var(--line-strong)] bg-[var(--bg-panel)] flex-col justify-between">
              {/* Top Stage Bar */}
              <div className="px-5 py-3 rule-b bg-[var(--bg-page)] flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2 py-0.5 bg-[#FF9900] text-[#141413] font-semibold">
                    {selectedProject.number} / {String(filteredProjects.length).padStart(2, '0')}
                  </span>
                  <span className="text-[var(--text-secondary)] truncate">
                    {selectedProject.category}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedProject.interactiveWidget && (
                    <div className="flex border border-[var(--line-strong)]">
                      <button
                        type="button"
                        onClick={() => setDossierView('visual')}
                        className={`px-2.5 py-1 border-r border-[var(--line-strong)] transition-colors ${
                          dossierView === 'visual'
                            ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)] font-semibold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        PLATE
                      </button>
                      <button
                        type="button"
                        onClick={() => setDossierView('sandbox')}
                        className={`px-2.5 py-1 transition-colors flex items-center gap-1.5 ${
                          dossierView === 'sandbox'
                            ? 'bg-[#FF9900] text-[#141413] font-semibold'
                            : 'text-[var(--oracle-ink)] hover:bg-[#FF9900]/15'
                        }`}
                      >
                        <span className="inline-block w-1.5 h-1.5 bg-current" />
                        {selectedProject.interactiveWidget === 'vestitude-crm'
                          ? 'CTO IMPACT'
                          : 'LIVE SANDBOX'}
                      </button>
                    </div>
                  )}

                  <div className="flex border border-[var(--line-strong)]">
                    <button
                      type="button"
                      onClick={() => stepLedgerProject(-1)}
                      aria-label="Previous project"
                      className="px-2 py-1 border-r border-[var(--line-strong)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLedgerProject(1)}
                      aria-label="Next project"
                      className="px-2 py-1 hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>

              {/* Stage Body */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-5">
                  {/* Visual Plate OR Interactive Sandbox in the Exact Same Frame */}
                  {dossierView === 'sandbox' && selectedProject.interactiveWidget ? (
                    <div className="min-h-[280px] xl:min-h-[300px]">
                      {renderSandboxWidget(selectedProject.interactiveWidget)}
                    </div>
                  ) : selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                    <ProjectMediaSlider
                      slides={selectedProject.gallery}
                      altBase={selectedProject.title}
                      frameClassName="h-[280px] xl:h-[310px]"
                      resetKey={selectedProject.id}
                    />
                  ) : selectedProject.image ? (
                    <div className="h-[280px] xl:h-[310px] w-full bg-[#161614] border border-[var(--line)] overflow-hidden">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <SystemSpecimenPlate
                      projectId={selectedProject.id}
                      title={selectedProject.title}
                      category={selectedProject.category}
                      number={selectedProject.number}
                      compact
                    />
                  )}

                  {/* Title, Subtitle & Summary */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-4xl xl:text-5xl font-black uppercase leading-none text-[var(--text-main)]">
                        {selectedProject.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--oracle-ink)]">
                        {selectedProject.badge || selectedProject.year}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-main)] leading-relaxed">
                      {selectedProject.summary}
                    </p>
                  </div>

                  {/* Challenge / Approach Spec Columns */}
                  <div className="grid grid-cols-2 gap-5 pt-4 rule-t text-xs">
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--text-secondary)] mb-1">
                        CHALLENGE
                      </div>
                      <p className="text-[var(--text-soft)] leading-relaxed">
                        {selectedProject.problem}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--oracle-ink)] mb-1">
                        APPROACH
                      </div>
                      <p className="text-[var(--text-soft)] leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Stack & Actions Footer */}
                <div className="pt-4 rule-t space-y-4">
                  <div className="flex flex-wrap gap-1.5 font-mono text-[9.5px] uppercase">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 border border-[var(--line-strong)] bg-[var(--bg-page)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                    {selectedProject.interactiveWidget && (
                      <button
                        type="button"
                        onClick={() =>
                          setDossierView((v) => (v === 'sandbox' ? 'visual' : 'sandbox'))
                        }
                        className="reticle-btn px-3.5 py-2 bg-[#FF9900] text-[#141413] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] font-semibold"
                      >
                        {dossierView === 'sandbox'
                          ? 'VIEW PLATE'
                          : selectedProject.interactiveWidget === 'vestitude-crm'
                          ? 'VIEW CTO ACHIEVEMENTS ●'
                          : 'LAUNCH LIVE SANDBOX ●'}
                      </button>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reticle-btn px-3.5 py-2 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] font-semibold"
                      >
                        LIVE PRODUCT ↗
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reticle-btn px-3.5 py-2 border border-[var(--line-strong)] hover:bg-[#FF9900] hover:text-[#141413]"
                      >
                        GITHUB ↗
                      </a>
                    )}
                    {selectedProject.caseStudyUrl && (
                      <a
                        href={selectedProject.caseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reticle-btn px-3.5 py-2 border border-[var(--line-strong)] hover:bg-[#FF9900] hover:text-[#141413]"
                      >
                        CASE STUDY ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* VIEW B: 01 SOLDIER — ENGINEERING WORKBENCH & INTERACTIVE LAB */}
        {lens === 'soldier' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-4 border border-[var(--line-strong)] bg-[var(--bg-panel)] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--oracle-ink)] pb-2 rule-b">
                    ALNITAK · INTERACTIVE LAB
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Test live engineering sandboxes mounted directly in the browser — zero mockups.
                  </p>
                </div>

                <div className="divide-y divide-[var(--line)] border border-[var(--line)]">
                  {SANDBOX_DECK.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSandboxIdx(idx)}
                      className={`w-full text-left px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] flex items-center justify-between transition-colors ${
                        activeSandboxIdx === idx
                          ? 'bg-[#FF9900] text-[#141413] font-semibold'
                          : 'bg-[var(--bg-page)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)]'
                      }`}
                    >
                      <span>
                        {item.code} · {item.label}
                      </span>
                      <span>{activeSandboxIdx === idx ? '●' : '→'}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8">
                {renderSandboxWidget(SANDBOX_DECK[activeSandboxIdx].widget)}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="min-w-0 border border-[var(--line-strong)] bg-[var(--bg-panel)] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] pb-2 rule-b">
                      <span className="text-[var(--oracle-ink)] shrink-0">
                        {project.number} · {project.year}
                      </span>
                      <span className="truncate">{project.category}</span>
                    </div>

                    {project.gallery && project.gallery.length > 0 ? (
                      <ProjectMediaSlider
                        slides={project.gallery}
                        altBase={project.title}
                        frameClassName="aspect-[16/9]"
                        resetKey={project.id}
                      />
                    ) : project.image ? (
                      <div className="aspect-[16/9] bg-[#161614] border border-[var(--line)] overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <SystemSpecimenPlate
                        projectId={project.id}
                        title={project.title}
                        category={project.category}
                        number={project.number}
                      />
                    )}

                    <div className="space-y-2">
                      <h3 className="font-display text-4xl font-extrabold uppercase tracking-tight leading-none text-[var(--text-main)]">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[var(--text-soft)] leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 rule-t">
                    <div className="flex flex-wrap gap-1.5 font-mono text-[9px] uppercase">
                      {project.stack.map((s) => (
                        <span key={s} className="px-2 py-0.5 border border-[var(--line)]">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 font-mono text-[10px] uppercase">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--oracle-ink)] hover:underline"
                        >
                          GITHUB ↗
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--text-main)] hover:underline"
                        >
                          LIVE PRODUCT ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* VIEW C: 02 POET — ASYMMETRIC INDIE LITERARY BROADSHEET */}
        {lens === 'poet' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-10">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="min-w-0 border border-[var(--line-strong)] bg-[var(--bg-panel)] p-6 space-y-5"
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    <span>
                      PLATE {String(idx + 1).padStart(2, '0')} · {project.category}
                    </span>
                    <span className="shrink-0">{project.year}</span>
                  </div>

                  {project.gallery && project.gallery.length > 0 ? (
                    <ProjectMediaSlider
                      slides={project.gallery}
                      altBase={project.title}
                      frameClassName="aspect-[16/10]"
                      resetKey={project.id}
                    />
                  ) : project.image ? (
                    <div className="aspect-[16/10] bg-[#161614] overflow-hidden border border-[var(--line)]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <SystemSpecimenPlate
                      projectId={project.id}
                      title={project.title}
                      category={project.category}
                      number={project.number}
                    />
                  )}

                  <div className="space-y-2">
                    <h3 className="font-display text-4xl sm:text-5xl font-black uppercase leading-[0.9] text-[var(--text-main)]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-soft)] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2 rule-t font-mono text-[10px] uppercase">
                    {project.caseStudyUrl && (
                      <a
                        href={project.caseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reticle-btn px-3.5 py-1.5 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] font-semibold"
                      >
                        OPEN CASE STUDY ↗
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reticle-btn px-3.5 py-1.5 border border-[var(--line-strong)] hover:bg-[#FF9900] hover:text-[#141413]"
                      >
                        LIVE PRODUCT ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-5 sticky top-28 border border-[var(--line-strong)] bg-[var(--bg-dossier)] text-[var(--text-dossier)] p-6 space-y-6 stamp-shadow-adaptive">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line-dossier)] font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[#C95B00] font-semibold">ALNILAM · MARGIN NOTES</span>
                <span>19 LETTERS</span>
              </div>

              <p className="font-literary italic text-xl leading-snug text-[#141413]">
                “Peek into the mind of an angel, peek into the mind of a monster; welcome to the in-between.”
              </p>

              <div className="divide-y divide-[var(--line-dossier)]">
                {ESSAYS.filter((e) => e.featuredFormal).map((essay) => (
                  <a
                    key={essay.slug}
                    href={essay.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 group"
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-dossier-muted)]">
                      <span>{essay.constellation}</span>
                      <span>{essay.readTime} ↗</span>
                    </div>
                    <div className="font-sans text-base font-bold text-[#141413] group-hover:text-[#C95B00] transition-colors mt-1">
                      {essay.title}
                    </div>
                    <p className="font-literary italic text-sm text-[var(--text-dossier-muted)] mt-1">
                      “{essay.pullQuote}”
                    </p>
                  </a>
                ))}
              </div>
            </aside>
          </div>
        )}

        {/* VIEW D: 03 KING — BALANCED 2x2 EXECUTIVE SPECIFICATION DOSSIER */}
        {lens === 'king' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)] p-6 sm:p-8 grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 space-y-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--oracle-ink)]">
                  MINTAKA · LEADERSHIP MANDATE
                </div>
                <h3 className="font-display text-5xl sm:text-6xl font-black uppercase leading-[0.88] text-[var(--text-main)]">
                  SYSTEMS AT SCALE. ZERO FRICTION.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  From founding Electpoll (100+ elections) to architecting internal enterprise software as CTO at Vestitude Partners and leading 1,000+ builders at GDG University of Ibadan.
                </p>
                <div className="pt-2">
                  <a
                    href={LENSES.king.cvUrl}
                    download
                    className="reticle-btn px-4 py-2.5 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] text-[10px] font-semibold"
                  >
                    EXECUTIVE CV PDF ↓
                  </a>
                </div>
              </div>

              {/* Balanced 2x2 Grid (Electpoll, Vestitude, GDG UI & TechQuest, Kapoww & Tactico) */}
              <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="border border-[var(--line)] bg-[var(--bg-page)] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        <span className="truncate">{project.category}</span>
                        <span className="text-[var(--oracle-ink)] shrink-0">{project.year}</span>
                      </div>
                      <h4 className="font-sans text-lg font-bold text-[var(--text-main)]">
                        {project.title}
                      </h4>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <ul className="space-y-1 pt-2 rule-t font-mono text-[10px] text-[var(--text-main)]">
                      {project.impact.slice(0, 2).map((imp, idx) => (
                        <li key={idx}>+ {imp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <VestitudeCrmWidget />
          </div>
        )}
      </section>

      {/* =====================================================================
          03 // LETTERS FROM AN ORACLE — CHAPBOOK CATALOG (#letters)
         ===================================================================== */}
      <section id="letters" className="rule-b bg-[var(--bg-panel)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 rule-b">
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--oracle-ink)]">
                03 · ESSAYS · ORACLESWISDOM.SUBSTACK.COM
              </div>
              <h2 className="font-display text-5xl sm:text-7xl font-black uppercase leading-[0.86] text-[var(--text-main)]">
                LETTERS FROM AN ORACLE
              </h2>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap gap-1.5 font-mono text-[9.5px] uppercase shrink-0">
              {['ALL', 'Systems & Power', 'Belief & Rebellion', 'Mind & Paradox', 'Identity & Myth'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setEssayConstellation(cat)}
                    className={`px-2.5 py-1.5 border whitespace-nowrap transition-colors ${
                      essayConstellation === cat
                        ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)] border-[var(--bg-inverted)]'
                        : 'border-[var(--line-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)]">
            {visibleEssays.map((essay, idx) => (
              <a
                key={essay.slug}
                href={essay.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden bg-[var(--bg-page)] hover:bg-[var(--bg-letter-hover)] p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-500 ease-out group"
              >
                {/* Feather-soft warm paper/amber wash */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
                  style={{
                    background:
                      'radial-gradient(circle at 12% 16%, rgba(255, 153, 0, 0.085), transparent 68%)',
                  }}
                />
                {/* Delicate bookmark accent thread along left edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[2.5px] bg-[#FF9900] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500 ease-out"
                />

                <div className="relative z-10 space-y-2.5 transition-transform duration-300 ease-out group-hover:translate-x-1">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    <span>
                      {String(idx + 1).padStart(2, '0')} · {essay.constellation}
                    </span>
                    <span>{essay.readTime}</span>
                  </div>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)] group-hover:text-[var(--oracle-ink)] transition-colors duration-300">
                    {essay.title}
                  </h3>
                  <p className="font-literary italic text-base text-[var(--text-soft)] opacity-80 group-hover:opacity-100 transition-opacity duration-300 leading-snug">
                    “{essay.pullQuote}”
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-3.5 border-t border-[var(--line)] group-hover:border-[#FF9900]/35 transition-colors duration-300 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-[var(--text-secondary)]">{essay.date}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--oracle-ink)]">
                    <span>READ ON SUBSTACK</span>
                    <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <span>SHOWING {visibleEssays.length} OF 19 CURATED LETTERS</span>
            <a
              href="https://oracleswisdom.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--oracle-ink)] hover:underline"
            >
              READ ALL 19 LETTERS ON SUBSTACK ↗
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 // CAREER PATH (FULL-WIDTH SWISS LEDGER) & PEER NOTES (FLUSH SPLIT)
         ===================================================================== */}
      <section id="path" className="rule-b">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 space-y-12">
          {/* Full-Width Aligned Header */}
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 rule-b">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                04 · EXPERIENCE & EDUCATION
              </div>
              <h2 className="font-display text-5xl sm:text-6xl font-black uppercase leading-[0.88] mt-1">
                CAREER PATH
              </h2>
            </div>
            <a
              href={activeLens.cvUrl}
              download
              className="reticle-btn px-3.5 py-2 border border-[var(--line-strong)] text-[10px] hover:bg-[#FF9900] hover:text-[#141413]"
            >
              DOWNLOAD {activeLens.cvLabel} ↓
            </a>
          </div>

          {/* Band A: Full-Width 12-Column Chronological Ledger (Zero Empty Side Column) */}
          <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)]">
            <div className="hidden md:grid grid-cols-12 px-5 py-2.5 rule-b bg-[var(--bg-page)] font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              <span className="col-span-3">PERIOD</span>
              <span className="col-span-4">ROLE</span>
              <span className="col-span-4">ORGANISATION</span>
              <span className="col-span-1 text-right">DETAIL</span>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {filteredExperience.map((item, idx) => {
                const isOpen = expandedExpIdx === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setExpandedExpIdx(isOpen ? null : idx)}
                      className={`w-full text-left px-4 sm:px-5 py-4 grid md:grid-cols-12 items-center gap-1.5 md:gap-2 transition-all relative ${
                        isOpen
                          ? 'bg-[#FF9900]/[0.11] text-[var(--text-main)]'
                          : 'hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {isOpen && (
                        <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#FF9900]" />
                      )}

                      <div className="md:col-span-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                          {item.period}
                        </span>
                        <span className="md:hidden font-mono text-[10px] font-semibold text-[var(--oracle-ink)] shrink-0">
                          {isOpen ? '[−]' : '[+]'}
                        </span>
                      </div>

                      <div className="md:col-span-4 font-sans text-base font-bold flex flex-wrap items-center gap-2 text-[var(--text-main)]">
                        <span>{item.role}</span>
                        {item.nda && (
                          <span className="inline-flex items-center font-mono text-[9px] leading-none uppercase px-1.5 py-0.5 border border-[var(--line-strong)] text-[var(--text-secondary)]">
                            NDA
                          </span>
                        )}
                      </div>

                      <div className="md:col-span-4 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                        {item.company}
                      </div>

                      <div className="hidden md:block md:col-span-1 text-right font-mono text-[10px] font-semibold text-[var(--oracle-ink)]">
                        {isOpen ? '[−]' : '[+]'}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 py-5 bg-[var(--bg-page)] rule-t">
                        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-[var(--text-soft)]">
                          {item.highlights.map((h, i) => (
                            <li
                              key={i}
                              className="leading-relaxed pl-3.5 border-l-2 border-[#FF9900]"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Band B: Peer Endorsements — Compact Avatar-Dock Card on Mobile, Flush 12-Col Master-Detail on Desktop */}
          <div
            onMouseEnter={() => setPeerPaused(true)}
            onMouseLeave={() => setPeerPaused(false)}
            onFocusCapture={() => setPeerPaused(true)}
            onBlurCapture={() => setPeerPaused(false)}
          >
            {/* Mobile-First Unified Testimonial Card (< lg): Avatar Dock + Instant In-Place Quote */}
            <div className="lg:hidden border border-[var(--line-strong)] bg-[var(--bg-panel)] overflow-hidden">
              {/* Top Header + Thumb Stepper */}
              <div className="px-4 py-2.5 rule-b bg-[var(--bg-page)] flex items-center justify-between gap-3 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[var(--text-secondary)]">PEER ENDORSEMENTS</span>
                  <span className="text-[var(--oracle-ink)] font-semibold tabular-nums">
                    0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
                  </span>
                </div>
                <div className="flex border border-[var(--line-strong)] shrink-0">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIdx(
                        (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    className="px-2.5 py-0.5 border-r border-[var(--line-strong)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)
                    }
                    className="px-2.5 py-0.5 hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* 5-Avatar Compact Dock Strip (All 5 Peers Tap-Selectable Without Scrolling!) */}
              <div className="grid grid-cols-5 divide-x divide-[var(--line)] rule-b bg-[var(--bg-page)]/50">
                {TESTIMONIALS.map((t, i) => {
                  const active = testimonialIdx === i;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setTestimonialIdx(i)}
                      aria-label={`Read endorsement from ${t.name}`}
                      className={`relative py-2.5 flex flex-col items-center justify-center gap-1 transition-colors ${
                        active ? 'bg-[#FF9900]/[0.12]' : 'hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className={`w-9 h-9 object-cover border transition-all duration-300 ${
                          active
                            ? 'border-[#FF9900] grayscale-0 scale-105'
                            : 'border-[var(--line-strong)] grayscale opacity-60'
                        }`}
                      />
                      <span
                        className={`font-mono text-[8px] uppercase tracking-[0.06em] max-w-full px-1 truncate ${
                          active
                            ? 'text-[var(--oracle-ink)] font-semibold'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {t.name.split(' ')[0]}
                      </span>
                      {active && (
                        <span
                          key={`mobile-progress-${testimonialIdx}`}
                          aria-hidden="true"
                          style={{ animationPlayState: peerPaused ? 'paused' : 'running' }}
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#FF9900] peer-progress-bar"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Stacked-Cell Height-Locked Quote Stage (Zero Layout Shift Across Any Screen Width) */}
              <div className="grid grid-cols-1 min-w-0">
                {TESTIMONIALS.map((t, i) => {
                  const active = testimonialIdx === i;
                  return (
                    <div
                      key={t.name}
                      aria-hidden={!active}
                      className={`col-start-1 row-start-1 min-w-0 w-full p-5 flex flex-col justify-between gap-5 transition-all duration-500 ease-out ${
                        active
                          ? 'opacity-100 translate-y-0 z-10'
                          : 'opacity-0 translate-y-1.5 pointer-events-none select-none z-0'
                      }`}
                    >
                      <blockquote className="font-sans text-base sm:text-lg font-medium leading-[1.55] tracking-[-0.01em] text-[var(--text-main)] break-words">
                        “{t.quote}”
                      </blockquote>

                      <div className="pt-3.5 rule-t flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-sans text-sm font-bold text-[var(--text-main)] truncate">
                            {t.name}
                          </div>
                          <div className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--oracle-ink)] truncate">
                            {t.role}
                          </div>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--text-secondary)] shrink-0">
                          VERIFIED
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop Flush 12-Column Master-Detail Split (lg+) */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 5 Cols: All 5 Colleagues Visible at Once */}
            <div className="lg:col-span-5 border border-[var(--line-strong)] bg-[var(--bg-panel)] flex flex-col">
              <div className="px-4 py-2.5 rule-b bg-[var(--bg-page)] font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)] flex items-center justify-between">
                <span>PEER ENDORSEMENTS</span>
                <span className="text-[var(--oracle-ink)]">
                  0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>

              <div className="divide-y divide-[var(--line)] flex-1 flex flex-col justify-between">
                {TESTIMONIALS.map((t, i) => {
                  const active = testimonialIdx === i;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setTestimonialIdx(i)}
                      className={`relative overflow-hidden w-full text-left px-4 py-3 flex items-center gap-3 transition-all duration-500 ease-out flex-1 ${
                        active
                          ? 'bg-[#FF9900]/[0.11] text-[var(--text-main)] pl-5'
                          : 'hover:bg-[var(--bg-letter-hover)] text-[var(--text-main)]'
                      }`}
                    >
                      {/* Crisp Oracle Orange active vertical indicator bar */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-[#FF9900] transition-transform duration-500 ease-out origin-center ${
                          active ? 'scale-y-100' : 'scale-y-0'
                        }`}
                      />

                      {/* Whisper-thin auto-advance progress hairline on the active row */}
                      {active && (
                        <span
                          key={`progress-${testimonialIdx}`}
                          aria-hidden="true"
                          style={{ animationPlayState: peerPaused ? 'paused' : 'running' }}
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#FF9900]/55 peer-progress-bar"
                        />
                      )}

                      <img
                        src={t.avatar}
                        alt={t.name}
                        className={`w-9 h-9 object-cover border shrink-0 transition-all duration-500 ${
                          active
                            ? 'border-[#FF9900] grayscale-0'
                            : 'border-[var(--line-strong)] grayscale opacity-75'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div
                          className={`font-sans text-xs font-bold truncate transition-colors duration-300 ${
                            active ? 'text-[var(--text-main)]' : 'text-[var(--text-soft)]'
                          }`}
                        >
                          {t.name}
                        </div>
                        <div
                          className={`font-mono text-[9px] uppercase tracking-[0.1em] truncate transition-colors duration-300 ${
                            active ? 'text-[var(--oracle-ink)] font-semibold' : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {t.role}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[10px] transition-all duration-300 ${
                          active
                            ? 'text-[#FF9900] translate-x-0'
                            : 'text-[var(--text-secondary)] opacity-60'
                        }`}
                      >
                        {active ? '◆' : '→'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 7 Cols: Flush Active Peer Quote Stage with Soft Dissolve */}
            <aside className="lg:col-span-7 border border-[var(--line-strong)] bg-[var(--bg-panel)] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between pb-3 rule-b font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[var(--oracle-ink)]">
                  NOTE 0{testimonialIdx + 1} · VERIFIED COLLEAGUE
                </span>
                <div className="flex border border-[var(--line-strong)]">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIdx(
                        (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    className="px-2.5 py-0.5 border-r border-[var(--line-strong)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)
                    }
                    className="px-2.5 py-0.5 hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>

              <div key={testimonialIdx} className="peer-enter my-auto flex flex-col justify-between gap-6 flex-1">
                <blockquote className="font-sans text-xl sm:text-2xl font-medium leading-[1.45] tracking-[-0.01em] text-[var(--text-main)] my-auto">
                  “{activeTestimonial.quote}”
                </blockquote>

                <div className="pt-4 rule-t flex items-center gap-3.5">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    className="w-11 h-11 object-cover border border-[var(--line-strong)]"
                  />
                  <div>
                    <div className="font-sans text-sm font-bold text-[var(--text-main)]">
                      {activeTestimonial.name}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--oracle-ink)]">
                      {activeTestimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 // MONUMENTAL PRINT-PRESS CONTACT FOOTER (#contact)
         ===================================================================== */}
      <footer id="contact" className="bg-[var(--bg-panel)] pt-20 pb-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              <span>05 · DIRECT INQUIRIES</span>
              <span className="bg-[#FF9900] text-[#141413] px-2.5 py-0.5 font-semibold -rotate-1 inline-block stamp-shadow">
                OPEN FOR DESIGN ENGINEERING & CTO ROLES
              </span>
            </div>

            <h2 className="font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-[clamp(4.4rem,14vw,12rem)] text-[var(--text-main)]">
              LET’S <span className="text-[var(--oracle-ink)]">BUILD.</span>
            </h2>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="mailto:benjaminolapade@gmail.com"
                className="reticle-btn px-5 py-3 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] text-xs sm:text-sm font-semibold"
              >
                benjaminolapade@gmail.com ↗
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="reticle-btn px-4 py-3 border border-[var(--line-strong)] text-xs hover:bg-[#FF9900] hover:text-[#141413]"
              >
                {copiedEmail ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}
              </button>
            </div>
          </div>

          <div className="pt-8 rule-t flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            {/* Committed Oracle Reticle Identity Sign-Off */}
            <div className="flex items-center gap-2.5 text-[var(--text-main)]">
              <OracleMark lens={lens} size={20} />
              <span className="font-semibold">BUKOLA OLAPADE</span>
              <span className="text-[var(--line-strong)]">·</span>
              <span className="text-[var(--text-secondary)]">IBADAN, NG</span>
            </div>

            {/* Verified Formal Social Ledger (No Phone, No X) */}
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://www.linkedin.com/in/bukola-olapade/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--oracle-ink)] transition-colors"
              >
                LINKEDIN ↗
              </a>
              <a
                href="https://github.com/De-ORaCle"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--oracle-ink)] transition-colors"
              >
                GITHUB ↗
              </a>
              <a
                href="https://oracleswisdom.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--oracle-ink)] transition-colors"
              >
                SUBSTACK ↗
              </a>
              <a
                href="https://oracle.hashnode.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--oracle-ink)] transition-colors"
              >
                HASHNODE ↗
              </a>
              <a
                href="https://www.behance.net/olapadebenjamin"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--oracle-ink)] transition-colors"
              >
                BEHANCE ↗
              </a>
              <a
                href="https://www.instagram.com/benjamin_olapade/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--oracle-ink)] transition-colors"
              >
                INSTAGRAM ↗
              </a>
            </div>
          </div>
        </div>
      </footer>

      <OracleCommandDeck
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        activeLens={lens}
        onSelectLens={handleSelectLens}
        onToggleTheme={toggleSkyTheme}
        onToggleXray={() => setXrayMode((x) => !x)}
        isLightMode={isLightMode}
        xrayMode={xrayMode}
      />
    </div>
  );
};
