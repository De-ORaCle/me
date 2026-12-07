import React, { useState, useEffect, useCallback } from 'react';
import {
  ESSAYS,
  SPOTIFY_ARTISTS,
  type EssayItem,
  type LensId,
} from '../data/portfolioData';
import { OracleMark } from './OracleMark';
import { PersonaGlyph } from './PersonaGlyphs';
import { SplitFlapText } from './SplitFlapText';
import { ShipAdventureGame } from './games/ShipAdventureGame';
import { OrionSkyAdventureGame } from './games/OrionSkyAdventureGame';
import { VillageAdventureGame } from './games/VillageAdventureGame';

type WorldId = 'soldier' | 'poet' | 'king';

interface WorldMeta {
  id: WorldId;
  code: string;
  star: string;
  title: string;
  gameTitle: string;
  relicName: string;
  tagline: string;
  introHop: string;
}

const WORLDS: WorldMeta[] = [
  {
    id: 'soldier',
    code: '01',
    star: 'ALNITAK · SOLDIER',
    title: 'THE SHIP',
    gameTitle: 'Station Orion: Sabotage & Deduction',
    relicName: 'Alnitak Star Core',
    tagline:
      'Walk the deck of Station Orion, repair 3 sabotaged engineering consoles, and eject the Impostor fact at the Emergency Table.',
    introHop:
      'Welcome aboard Station Orion! Use WASD / Arrows or click any room on the deck to fix 3 subsystems and eject the single lie.',
  },
  {
    id: 'poet',
    code: '02',
    star: 'ALNILAM · POET',
    title: 'ORION’S SKY',
    gameTitle: 'Hop’s Starlight Voyage',
    relicName: 'Alnilam Starlight Ink',
    tagline:
      'Sweep the observatory telescope across 19 real Letters from an Oracle, ignite Orion’s Belt, catch musical comets, and chart all 4 constellations.',
    introHop:
      'Sweep your telescope over the Ibadan night sky — ignite the 3 golden Belt Stars, catch 3 passing musical comets, and chart all 4 constellations!',
  },
  {
    id: 'king',
    code: '03',
    star: 'MINTAKA · KING',
    title: 'THE ORACLE’S VILLAGE',
    gameTitle: 'Siege of the Citadel & Kop End Finale',
    relicName: 'Mintaka Royal Crest',
    tagline:
      'Defend Bukola’s Town Hall 16 (#L0G98QVY2) with live Elixir, score at the Kop End under Anfield’s floodlights, and launch the Global Airship.',
    introHop:
      'Welcome to the floating citadel! Conquer all 3 island districts — TH16 Siege Defense, Anfield Penalty Shootout, and Builder’s Forge.',
  },
];

const RELICS_STORAGE_KEY = 'oracle-after-hours-relics-v1';

export const RealmsExplorer: React.FC = () => {
  const [world, setWorld] = useState<WorldId>('soldier');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [drawerTab, setDrawerTab] = useState<'guide' | 'vault'>('guide');

  // Persistent Star Relics unlocked by winning each world's playable adventure
  const [relics, setRelics] = useState<Record<WorldId, boolean>>({
    soldier: false,
    poet: false,
    king: false,
  });

  // Live Hop companion radio line
  const [hopMessage, setHopMessage] = useState<string>(WORLDS[0].introHop);

  // Synced Poet World state (19 Letters + Spotify Rotation)
  const [selectedEssay, setSelectedEssay] = useState<EssayItem>(
    ESSAYS.find((e) => e.slug === 'orion') || ESSAYS[0]
  );
  const [constellationFilter, setConstellationFilter] = useState<string>('ALL');
  const [activeArtistIdx, setActiveArtistIdx] = useState<number>(0);

  // Initialize world query param, persisted theme, and saved relics
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const w = params.get('world') as WorldId | null;
    if (w && ['soldier', 'poet', 'king'].includes(w)) {
      setWorld(w);
      const found = WORLDS.find((item) => item.id === w);
      if (found) setHopMessage(found.introHop);
    }

    try {
      const savedTheme = localStorage.getItem('oracle-theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        setTheme(savedTheme);
      }
      const savedRelics = localStorage.getItem(RELICS_STORAGE_KEY);
      if (savedRelics) {
        const parsed = JSON.parse(savedRelics);
        if (parsed && typeof parsed === 'object') {
          setRelics({
            soldier: Boolean(parsed.soldier),
            poet: Boolean(parsed.poet),
            king: Boolean(parsed.king),
          });
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Keyboard world switching (1 / 2 / 3)
  const switchWorld = useCallback((next: WorldId) => {
    setWorld(next);
    const found = WORLDS.find((item) => item.id === next);
    if (found) setHopMessage(found.introHop);
    const url = new URL(window.location.href);
    url.searchParams.set('world', next);
    window.history.replaceState({}, '', url.toString());
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === '1') switchWorld('soldier');
      else if (e.key === '2') switchWorld('poet');
      else if (e.key === '3') switchWorld('king');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [switchWorld]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      localStorage.setItem('oracle-theme', next);
    } catch {
      // ignore
    }
  };

  const unlockRelic = useCallback((id: WorldId) => {
    setRelics((prev) => {
      if (prev[id]) return prev;
      const updated = { ...prev, [id]: true };
      try {
        localStorage.setItem(RELICS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const activeWorld = WORLDS.find((w) => w.id === world) || WORLDS[0];
  const relicsCount = (relics.soldier ? 1 : 0) + (relics.poet ? 1 : 0) + (relics.king ? 1 : 0);
  const allConquered = relicsCount === 3;

  const filteredEssays =
    constellationFilter === 'ALL'
      ? ESSAYS
      : ESSAYS.filter((e) => e.constellation === constellationFilter);

  return (
    <div
      data-theme={theme}
      className="min-h-screen w-full overflow-x-clip bg-[var(--bg-page)] text-[var(--text-main)] drafting-grid transition-colors duration-300 flex flex-col selection:bg-[#FF9900] selection:text-[#141413]"
    >
      {/* =====================================================================
          UNIFIED SWISS TOP RAIL (MATCHING FORMAL PORTFOLIO)
         ===================================================================== */}
      <header className="sticky top-0 z-40 h-11 bg-[var(--bg-page)] rule-b">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em]">
          {/* Left: Oracle Reticle + Return to Formal Index */}
          <div className="flex items-center gap-3 min-w-0">
            <a href="/" className="flex items-center gap-2 shrink-0 group">
              <OracleMark lens={world} size={22} />
              <span className="font-semibold text-[var(--text-main)] group-hover:text-[var(--oracle-ink)] transition-colors">
                BUKOLA OLAPADE
              </span>
            </a>
            <span className="hidden md:inline text-[var(--line-strong)]">·</span>
            <a
              href="/"
              className="hidden sm:inline-block px-2 py-0.5 border border-[var(--line-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] transition-colors"
            >
              ← PORTFOLIO
            </a>
          </div>

          {/* Center: 3 Playable Worlds Navigation */}
          <nav aria-label="After Hours Worlds" className="hidden lg:flex items-center gap-5">
            {WORLDS.map((item) => {
              const active = world === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchWorld(item.id)}
                  className={`flex items-center gap-1.5 transition-colors ${
                    active
                      ? 'text-[var(--oracle-ink)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span>
                    {item.code} {item.title}
                  </span>
                  {relics[item.id] && <span className="text-[#FF9900]">★</span>}
                </button>
              );
            })}
          </nav>

          {/* Right: After Hours X Handle + Day/Night Surface Flip */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://x.com/themalebukola"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block px-2.5 py-1 border border-[var(--line-strong)] text-[var(--oracle-ink)] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900] transition-colors"
            >
              @THEMALEBUKOLA ↗
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle between Daylight Newsprint and Observatory Charcoal"
              className="px-2.5 py-1 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] transition-colors font-semibold"
            >
              {theme === 'light' ? '☾ ORION' : '☀ DAY'}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          EDITORIAL HEADER BAND & CROSS-WORLD RELIC INSTRUMENT
         ===================================================================== */}
      <section className="rule-b bg-[var(--bg-panel)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--oracle-ink)]">
              <span>AFTER HOURS · PLAYABLE ADVENTURE REALMS</span>
              <span className="text-[var(--text-secondary)]">· {activeWorld.star}</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase leading-[0.86] tracking-[-0.015em] text-[var(--text-main)]">
              <SplitFlapText text={activeWorld.title} durationMs={320} />
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
              {activeWorld.tagline}
            </p>
          </div>

          {/* Orion Belt Star Relic Vault (Progress across all 3 games) */}
          <div className="border border-[var(--line-strong)] bg-[var(--bg-page)] p-3.5 sm:min-w-[340px] space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-secondary)]">ORION BELT RELICS</span>
              <span className={allConquered ? 'text-[#FF9900] font-bold' : 'text-[var(--oracle-ink)] font-semibold'}>
                {allConquered ? 'TRIAD CONQUERED ★' : `${relicsCount} / 3 UNLOCKED`}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 font-mono text-[9px] uppercase">
              {WORLDS.map((w) => {
                const earned = relics[w.id];
                const isCurrent = world === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => switchWorld(w.id)}
                    className={`px-2 py-2 border text-left transition-colors ${
                      earned
                        ? 'bg-[#FF9900]/[0.14] border-[#FF9900] text-[var(--text-main)]'
                        : isCurrent
                        ? 'bg-[var(--bg-panel)] border-[var(--line-strong)] text-[var(--text-main)]'
                        : 'border-[var(--line)] text-[var(--text-secondary)] hover:border-[var(--line-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--oracle-ink)] font-semibold">{w.code}</span>
                      <span>{earned ? '★' : '◇'}</span>
                    </div>
                    <div className="truncate mt-0.5 font-semibold">{w.title}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MAIN 12-COL INTERACTIVE GAME WORKBENCH + HOP COMPANION DOSSIER
         ===================================================================== */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-8 grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT 8 COLS: PLAYABLE INTERACTIVE ADVENTURE GAME ARENA */}
        <div className="lg:col-span-8">
          {world === 'soldier' && (
            <ShipAdventureGame
              isDark={theme === 'dark'}
              relicUnlocked={relics.soldier}
              onUnlockRelic={() => unlockRelic('soldier')}
              onHopMessage={setHopMessage}
            />
          )}

          {world === 'poet' && (
            <OrionSkyAdventureGame
              isDark={theme === 'dark'}
              relicUnlocked={relics.poet}
              onUnlockRelic={() => unlockRelic('poet')}
              onHopMessage={setHopMessage}
              selectedEssay={selectedEssay}
              onSelectEssay={setSelectedEssay}
              onTuneArtist={(idx) => {
                setActiveArtistIdx(idx);
              }}
            />
          )}

          {world === 'king' && (
            <VillageAdventureGame
              isDark={theme === 'dark'}
              relicUnlocked={relics.king}
              onUnlockRelic={() => unlockRelic('king')}
              onHopMessage={setHopMessage}
            />
          )}
        </div>

        {/* RIGHT 4 COLS: HOP COMPANION + WORLD SELECTOR & AUTHENTIC LORE VAULT */}
        <aside className="lg:col-span-4 border border-[var(--line-strong)] bg-[var(--bg-panel)] flex flex-col">
          {/* Hop the Rabbit Live Field Companion */}
          <div className="p-4 rule-b bg-[var(--bg-page)] flex items-start gap-3">
            <img
              src="/images/redesign/hop-mascot.jpg"
              alt="Hop the Rabbit — After Hours Guide"
              className="w-12 h-12 object-cover border border-[#FF9900] shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--oracle-ink)]">
                <span>HOP · FIELD GUIDE</span>
                <span className="text-[var(--text-secondary)]">KEYS 1 · 2 · 3</span>
              </div>
              <p className="text-xs text-[var(--text-main)] leading-relaxed mt-1">
                “{hopMessage}”
              </p>
            </div>
          </div>

          {/* Drawer Tab Switcher: Adventure Guide vs. Lore Vault */}
          <div className="grid grid-cols-2 rule-b font-mono text-[10px] uppercase tracking-[0.12em]">
            <button
              type="button"
              onClick={() => setDrawerTab('guide')}
              className={`py-2.5 border-r border-[var(--line)] transition-colors ${
                drawerTab === 'guide'
                  ? 'bg-[#FF9900]/[0.12] text-[var(--text-main)] font-semibold border-b-2 border-b-[#FF9900]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              01 · REALMS &amp; QUEST
            </button>
            <button
              type="button"
              onClick={() => setDrawerTab('vault')}
              className={`py-2.5 transition-colors ${
                drawerTab === 'vault'
                  ? 'bg-[#FF9900]/[0.12] text-[var(--text-main)] font-semibold border-b-2 border-b-[#FF9900]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              02 · WORLD ARCHIVE
            </button>
          </div>

          {/* TAB 1: REALMS SELECTOR (SOFT WARM-AMBER + 3PX LEFT RIBBON) */}
          {drawerTab === 'guide' && (
            <div className="divide-y divide-[var(--line)]">
              {WORLDS.map((item) => {
                const active = world === item.id;
                const earned = relics[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchWorld(item.id)}
                    className={`w-full text-left p-4 transition-all relative flex items-start justify-between gap-3 ${
                      active
                        ? 'bg-[#FF9900]/[0.11] pl-5'
                        : 'hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#FF9900]" />
                    )}
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--oracle-ink)]">
                        <PersonaGlyph lens={item.id as LensId} size={11} />
                        <span>
                          {item.code} · {item.star}
                        </span>
                      </div>
                      <div className="font-display text-2xl font-black uppercase leading-none text-[var(--text-main)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] leading-snug">
                        {item.gameTitle}
                      </div>
                      <div className="font-mono text-[9px] uppercase text-[var(--text-secondary)] pt-1">
                        REWARD:{' '}
                        <span className={earned ? 'text-emerald-600 font-semibold' : 'text-[var(--oracle-ink)]'}>
                          {item.relicName} {earned ? '✓' : ''}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[var(--oracle-ink)] shrink-0 mt-1">
                      {active ? '◆' : '→'}
                    </span>
                  </button>
                );
              })}

              {/* Quick External Portals Footer */}
              <div className="p-4 bg-[var(--bg-page)] space-y-2.5">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  PLAY BUKOLA’S LIVE WEB GAMES
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px] uppercase">
                  <a
                    href="http://flip-oracle.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="reticle-btn py-2 px-2.5 text-center border border-[var(--line-strong)] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900]"
                  >
                    FLIP ORACLE ↗
                  </a>
                  <a
                    href="https://kapoww.versionphi.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="reticle-btn py-2 px-2.5 text-center border border-[var(--line-strong)] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900]"
                  >
                    KAPOWW QUIZ ↗
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WORLD-SPECIFIC AUTHENTIC LORE ARCHIVE */}
          {drawerTab === 'vault' && (
            <div className="p-4 space-y-4">
              {world === 'soldier' && (
                <>
                  <div className="space-y-2">
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--oracle-ink)]">
                      APOCALYPTIC CINEMA VAULT · SILO
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Bukola loves apocalyptic and post-apocalyptic storytelling — including Apple TV+’s <em>Silo</em>, which sparked his Substack essay <strong>“Built to Obey, Learning to Rebel.”</strong>
                    </p>
                    <blockquote className="p-3 bg-[var(--bg-page)] border-l-2 border-[#FF9900] font-literary italic text-base text-[var(--text-main)] leading-snug">
                      “We do not know why we are here. We do not know who built the Silo… We only know that that day is not this day.”
                    </blockquote>
                  </div>

                  <div className="pt-3 rule-t space-y-2 font-mono text-[10px] uppercase">
                    <div className="text-[9px] text-[var(--text-secondary)]">AFTER HOURS SOCIAL</div>
                    <a
                      href="https://x.com/themalebukola"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-2 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] transition-colors font-semibold"
                    >
                      FOLLOW @THEMALEBUKOLA ON X ↗
                    </a>
                  </div>
                </>
              )}

              {world === 'poet' && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[9.5px] uppercase text-[var(--oracle-ink)]">
                      <span>19 LETTERS ARCHIVE</span>
                      <span>{filteredEssays.length} SHOWN</span>
                    </div>
                    <div className="flex flex-wrap gap-1 font-mono text-[8.5px] uppercase">
                      {['ALL', 'Systems & Power', 'Belief & Rebellion', 'Mind & Paradox', 'Identity & Myth'].map(
                        (c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setConstellationFilter(c)}
                            className={`px-2 py-0.5 border transition-colors ${
                              constellationFilter === c
                                ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)] border-[var(--bg-inverted)]'
                                : 'border-[var(--line-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                            }`}
                          >
                            {c}
                          </button>
                        )
                      )}
                    </div>
                    <div className="max-h-44 overflow-y-auto divide-y divide-[var(--line)] border border-[var(--line)]">
                      {filteredEssays.map((e) => {
                        const active = selectedEssay.slug === e.slug;
                        return (
                          <button
                            key={e.slug}
                            type="button"
                            onClick={() => setSelectedEssay(e)}
                            className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                              active
                                ? 'bg-[#FF9900]/[0.14] text-[var(--text-main)] font-semibold'
                                : 'text-[var(--text-soft)] hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            <span className="truncate pr-2">{e.title}</span>
                            <span className="font-mono text-[9px] text-[var(--oracle-ink)] shrink-0">
                              {e.readTime}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Spotify Rotation Soundtrack */}
                  <div className="pt-3 rule-t space-y-2">
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--oracle-ink)]">
                      ROOFTOP ROTATION SOUNDTRACK
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SPOTIFY_ARTISTS.map((item, idx) => (
                        <button
                          key={item.artist}
                          type="button"
                          onClick={() => setActiveArtistIdx(idx)}
                          className={`p-2 border text-left transition-colors ${
                            activeArtistIdx === idx
                              ? 'bg-[#FF9900]/[0.14] border-[#FF9900] text-[var(--text-main)]'
                              : 'bg-[var(--bg-page)] border-[var(--line)] text-[var(--text-secondary)] hover:border-[var(--line-strong)]'
                          }`}
                        >
                          <div className="text-[11px] font-bold truncate">{item.artist}</div>
                          <div className="font-mono text-[8.5px] uppercase opacity-75 truncate">
                            {item.vibe}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {world === 'king' && (
                <div className="space-y-3">
                  <div className="p-3 bg-[var(--bg-page)] border border-[var(--line)] space-y-1.5">
                    <div className="font-mono text-[9px] uppercase text-[var(--oracle-ink)]">
                      CLASH OF CLANS · TOWN HALL 16
                    </div>
                    <div className="flex items-center justify-between font-mono text-xs font-bold">
                      <span>ORACLE CITADEL</span>
                      <span className="text-[var(--oracle-ink)]">#L0G98QVY2</span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Systems thinking across Clash of Clans, SimCity, Township, and enterprise architecture as CTO at Vestitude Partners.
                    </p>
                  </div>

                  <div className="p-3 bg-[var(--bg-page)] border border-[var(--line)] space-y-1">
                    <div className="font-mono text-[9px] uppercase text-[var(--oracle-ink)]">
                      LIVERPOOL FC · EFOOTBALL · TACTICO
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Lifelong Reds supporter who translated his match analysis passion into <strong>Tactico</strong>, an AI-assisted football tactics board.
                    </p>
                  </div>

                  <div className="p-3 bg-[var(--bg-page)] border border-[var(--line)] space-y-1">
                    <div className="font-mono text-[9px] uppercase text-[var(--oracle-ink)]">
                      HOP’S BURROW
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Bukola doesn’t have a pet yet — but when he gets a rabbit, its name is already locked in: <strong>Hop</strong>.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </main>
    </div>
  );
};
