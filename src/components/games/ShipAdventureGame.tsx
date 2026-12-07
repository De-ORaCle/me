import React, { useEffect, useRef, useState, useCallback } from 'react';
import { IMPOSTOR_DOSSIERS } from '../../data/portfolioData';

export interface WorldGameProps {
  isDark: boolean;
  relicUnlocked: boolean;
  onUnlockRelic: () => void;
  onHopMessage: (msg: string) => void;
}

type RoomId = 'bridge' | 'reactor' | 'arcade' | 'cryo' | 'meeting';

interface ShipRoom {
  id: RoomId;
  code: string;
  label: string;
  x: number; // % of deck
  y: number;
  w: number;
  h: number;
  taskLabel: string;
}

const ROOMS: ShipRoom[] = [
  { id: 'bridge', code: 'DK·01', label: 'NAVIGATION BRIDGE', x: 8, y: 12, w: 26, h: 28, taskLabel: 'Starship Status & Telemetry' },
  { id: 'reactor', code: 'DK·02', label: 'REACTOR LAB', x: 8, y: 58, w: 28, h: 30, taskLabel: 'Calibrate 3 Engineering Cores' },
  { id: 'meeting', code: 'DK·03', label: 'EMERGENCY TABLE', x: 40, y: 34, w: 22, h: 32, taskLabel: 'Eject the Impostor Fact' },
  { id: 'cryo', code: 'DK·04', label: 'CRYO BAY 07', x: 68, y: 12, w: 25, h: 28, taskLabel: 'Unseal Silo Memory Sequence' },
  { id: 'arcade', code: 'DK·05', label: 'HOLO-ARCADE', x: 68, y: 58, w: 25, h: 30, taskLabel: 'Lock 3 Radar Signal Blips' },
];

const CRYO_SEQUENCE = [0, 3, 1, 2];

export const ShipAdventureGame: React.FC<WorldGameProps> = ({
  isDark,
  relicUnlocked,
  onUnlockRelic,
  onHopMessage,
}) => {
  // Player position on 0..100 ship deck coordinates (starts in central corridor clear of room labels)
  const [pos, setPos] = useState({ x: 37, y: 50 });
  const targetRef = useRef<{ x: number; y: number } | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const deckRef = useRef<HTMLDivElement | null>(null);

  // Completed tasks
  const [tasks, setTasks] = useState({
    reactor: false,
    cryo: false,
    arcade: false,
    impostor: false,
  });

  // Active modal / interactive station inside the ship
  const [activeStation, setActiveStation] = useState<RoomId | null>(null);

  // Mini-game 1: Reactor Calibration (align 3 sliders to target band)
  const [reactorVals, setReactorVals] = useState<[number, number, number]>([24, 82, 35]);
  const reactorTargets: [number, number, number] = [72, 45, 80];

  // Mini-game 2: Cryo Vault 4-tile sequence memory
  const [cryoStep, setCryoStep] = useState(0);
  const [cryoPreviewIdx, setCryoPreviewIdx] = useState<number | null>(null);
  const [cryoError, setCryoError] = useState(false);

  // Mini-game 3: Holo-Arcade radar blip catcher
  const [arcadeHits, setArcadeHits] = useState(0);
  const [blipPos, setBlipPos] = useState({ x: 54, y: 48 });

  // Mini-game 4: Emergency Meeting Impostor Deduction
  const [pickedDossier, setPickedDossier] = useState<number | null>(null);
  const [ejectAnim, setEjectAnim] = useState<string | null>(null);

  // Detect which room player is currently inside
  const currentRoom =
    ROOMS.find(
      (r) => pos.x >= r.x && pos.x <= r.x + r.w && pos.y >= r.y && pos.y <= r.y + r.h
    ) || null;

  const completedCount =
    (tasks.reactor ? 1 : 0) +
    (tasks.cryo ? 1 : 0) +
    (tasks.arcade ? 1 : 0) +
    (tasks.impostor ? 1 : 0);

  // Unlock relic when all 4 tasks are done
  useEffect(() => {
    if (completedCount === 4 && !relicUnlocked) {
      onUnlockRelic();
      onHopMessage(
        'Station Orion restored and the Impostor Fact ejected! You unlocked the ALNITAK STAR CORE.'
      );
    }
  }, [completedCount, relicUnlocked, onUnlockRelic, onHopMessage]);

  // Smooth 60fps ship walking loop (WASD / Arrows OR click-to-walk)
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setPos((prev) => {
        let nx = prev.x;
        let ny = prev.y;
        const speed = 0.58;
        const k = keysRef.current;

        const manual =
          k['arrowup'] || k['w'] || k['arrowdown'] || k['s'] || k['arrowleft'] || k['a'] || k['arrowright'] || k['d'];

        if (manual) {
          targetRef.current = null;
          if (k['arrowup'] || k['w']) ny -= speed;
          if (k['arrowdown'] || k['s']) ny += speed;
          if (k['arrowleft'] || k['a']) nx -= speed;
          if (k['arrowright'] || k['d']) nx += speed;
        } else if (targetRef.current) {
          const dx = targetRef.current.x - prev.x;
          const dy = targetRef.current.y - prev.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 1.1) {
            nx = targetRef.current.x;
            ny = targetRef.current.y;
            targetRef.current = null;
          } else {
            nx += (dx / dist) * 0.85;
            ny += (dy / dist) * 0.85;
          }
        }

        nx = Math.max(8, Math.min(92, nx));
        ny = Math.max(12, Math.min(88, ny));
        if (nx === prev.x && ny === prev.y) return prev;
        return { x: nx, y: ny };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Keyboard bindings for walking + Space/Enter to open current station
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        if (activeStation) return;
        e.preventDefault();
        keysRef.current[key] = true;
      } else if (key === 'e' || key === ' ') {
        if (!activeStation && currentRoom && currentRoom.id !== 'bridge') {
          e.preventDefault();
          openStation(currentRoom.id);
        }
      } else if (key === 'escape' && activeStation) {
        setActiveStation(null);
      }
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [activeStation, currentRoom]);

  // Moving radar blip inside Holo-Arcade station
  useEffect(() => {
    if (activeStation !== 'arcade' || tasks.arcade) return;
    const timer = window.setInterval(() => {
      setBlipPos({
        x: 16 + Math.random() * 68,
        y: 18 + Math.random() * 64,
      });
    }, 1150);
    return () => window.clearInterval(timer);
  }, [activeStation, tasks.arcade]);

  // Flash Cryo sequence preview
  const playCryoPreview = useCallback(() => {
    setCryoStep(0);
    setCryoError(false);
    CRYO_SEQUENCE.forEach((tile, i) => {
      window.setTimeout(() => setCryoPreviewIdx(tile), i * 520 + 120);
      window.setTimeout(() => setCryoPreviewIdx(null), i * 520 + 420);
    });
  }, []);

  const openStation = useCallback(
    (roomId: RoomId) => {
      if (roomId === 'bridge') {
        onHopMessage('Bridge online! Walk or click any room on the deck to repair systems and find the Impostor.');
        return;
      }
      setActiveStation(roomId);
      if (roomId === 'cryo' && !tasks.cryo) {
        playCryoPreview();
      }
      if (roomId === 'reactor') {
        onHopMessage('Reactor Lab: slide all 3 engineering frequency dials into their glowing amber target zones.');
      } else if (roomId === 'cryo') {
        onHopMessage('Cryo Bay 07: watch the Silo glyph sequence and tap the 4 tiles in the exact same order.');
      } else if (roomId === 'arcade') {
        onHopMessage('Holo-Arcade: click 3 moving orange radar blips to restore Flip Oracle & Kapoww comms!');
      } else if (roomId === 'meeting') {
        onHopMessage('Emergency Meeting: 4 facts about Bukola are true, 1 is the Impostor lie. Eject the lie!');
      }
    },
    [tasks.cryo, playCryoPreview, onHopMessage]
  );

  const walkToRoom = (room: ShipRoom) => {
    const cx = room.x + room.w / 2;
    const cy = room.y + room.h / 2;
    targetRef.current = { x: cx, y: cy };
    if (room.id !== 'bridge') {
      window.setTimeout(() => openStation(room.id), 360);
    } else {
      openStation('bridge');
    }
  };

  const handleDeckClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeStation || !deckRef.current) return;
    const rect = deckRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    targetRef.current = { x, y };
  };

  // Reactor slider change
  const updateReactor = (idx: 0 | 1 | 2, val: number) => {
    const next: [number, number, number] = [...reactorVals] as [number, number, number];
    next[idx] = val;
    setReactorVals(next);

    const allAligned = next.every((v, i) => Math.abs(v - reactorTargets[i]) <= 6);
    if (allAligned && !tasks.reactor) {
      setTasks((t) => ({ ...t, reactor: true }));
      onHopMessage('Reactor Core stabilized! Electpoll, AuraUI & ShreDDR telemetry restored.');
    }
  };

  // Cryo tile click
  const handleCryoTile = (tileIdx: number) => {
    if (tasks.cryo || cryoPreviewIdx !== null) return;
    if (CRYO_SEQUENCE[cryoStep] === tileIdx) {
      const nextStep = cryoStep + 1;
      setCryoStep(nextStep);
      setCryoError(false);
      if (nextStep === CRYO_SEQUENCE.length) {
        setTasks((t) => ({ ...t, cryo: true }));
        onHopMessage('Cryo Bay 07 unsealed! Silo vault unlocked.');
      }
    } else {
      setCryoError(true);
      setCryoStep(0);
    }
  };

  // Arcade blip click
  const handleHitBlip = () => {
    if (tasks.arcade) return;
    const next = arcadeHits + 1;
    setArcadeHits(next);
    setBlipPos({ x: 16 + Math.random() * 68, y: 18 + Math.random() * 64 });
    if (next >= 3) {
      setTasks((t) => ({ ...t, arcade: true }));
      onHopMessage('Holo-Arcade radar locked! Comms synced with Flip Oracle & Kapoww.');
    }
  };

  // Eject Impostor
  const handleEject = (id: number) => {
    setPickedDossier(id);
    const chosen = IMPOSTOR_DOSSIERS.find((d) => d.id === id);
    if (!chosen) return;
    if (chosen.isImpostor) {
      setEjectAnim(`"${chosen.statement}" WAS THE IMPOSTOR!`);
      setTasks((t) => ({ ...t, impostor: true }));
      onHopMessage('Direct hit! Bukola HAS flown domestically — that statement was the Impostor.');
    } else {
      setEjectAnim(`"${chosen.statement}" was NOT the Impostor — try again!`);
      onHopMessage('Careful! That fact is 100% true. Re-read the statements and find the single lie.');
    }
  };

  const resetMission = () => {
    setTasks({ reactor: false, cryo: false, arcade: false, impostor: false });
    setReactorVals([24, 82, 35]);
    setCryoStep(0);
    setArcadeHits(0);
    setPickedDossier(null);
    setEjectAnim(null);
    setActiveStation(null);
    setPos({ x: 37, y: 50 });
    onHopMessage('Mission reset! Walk around Station Orion or click any room to begin.');
  };

  const isRoomDone = (id: RoomId) => {
    if (id === 'reactor') return tasks.reactor;
    if (id === 'cryo') return tasks.cryo;
    if (id === 'arcade') return tasks.arcade;
    if (id === 'meeting') return tasks.impostor;
    return true;
  };

  return (
    <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)] flex flex-col">
      {/* Top Game HUD Strip */}
      <div className="px-4 py-2.5 rule-b bg-[var(--bg-page)] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.13em]">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 bg-[#FF9900] text-[#141413] font-semibold">
            PLAYABLE · 01 THE SHIP
          </span>
          <span className="text-[var(--text-secondary)] hidden sm:inline">
            WASD / ARROWS OR CLICK ANY ROOM
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[var(--text-main)] font-semibold tabular-nums">
            SYSTEMS: {completedCount} / 4
          </span>
          <button
            type="button"
            onClick={resetMission}
            className="px-2 py-0.5 border border-[var(--line-strong)] text-[var(--text-secondary)] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900] transition-colors"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Main Interactive Starship Blueprint Arena */}
      <div
        ref={deckRef}
        onClick={handleDeckClick}
        className="relative w-full h-[430px] sm:h-[470px] overflow-hidden cursor-crosshair select-none"
        style={{
          backgroundColor: isDark ? '#121210' : '#181816',
        }}
      >
        {/* Subtle Diorama Atmospheric Underlay */}
        <img
          src="/images/redesign/realm-soldier-ship.jpg"
          alt="Station Orion Deck"
          className="absolute inset-0 w-full h-full object-cover opacity-22 pointer-events-none"
        />

        {/* Crisp Architectural Deck Corridors SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Blueprint Coordinate Grid */}
          <defs>
            <pattern id="ship-grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path
                d="M 5 0 L 0 0 0 5"
                fill="none"
                stroke="rgba(234,230,221,0.06)"
                strokeWidth="0.18"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#ship-grid)" />

          {/* Connecting Starship Hallways */}
          <g stroke="rgba(255,153,0,0.45)" strokeWidth="0.45" fill="rgba(255,153,0,0.05)">
            {/* Left vertical corridor (Bridge <-> Reactor) */}
            <rect x="18" y="40" width="6" height="18" />
            {/* Right vertical corridor (Cryo <-> Arcade) */}
            <rect x="78" y="40" width="6" height="18" />
            {/* Left-to-Center corridor */}
            <rect x="34" y="46" width="6" height="8" />
            {/* Center-to-Right corridor */}
            <rect x="62" y="46" width="6" height="8" />
          </g>
        </svg>

        {/* Interactive Ship Rooms */}
        {ROOMS.map((room) => {
          const done = isRoomDone(room.id);
          const inside = currentRoom?.id === room.id;
          return (
            <button
              key={room.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                walkToRoom(room);
              }}
              style={{
                left: `${room.x}%`,
                top: `${room.y}%`,
                width: `${room.w}%`,
                height: `${room.h}%`,
              }}
              className={`absolute text-left p-2.5 sm:p-3 border backdrop-blur-[2px] transition-all duration-200 flex flex-col justify-between group ${
                inside
                  ? 'border-[#FF9900] bg-[#161410]/92 shadow-[0_0_24px_rgba(255,153,0,0.22)]'
                  : done && room.id !== 'bridge'
                  ? 'border-emerald-400/65 bg-[#0F1813]/88 hover:border-emerald-400'
                  : 'border-[#EAE6DD]/30 bg-[#10100E]/88 hover:border-[#FF9900]/85 hover:bg-[#181714]/92'
              }`}
            >
              <div className="flex items-center justify-between gap-1 font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.12em]">
                <span className="text-[#FF9900]">{room.code}</span>
                {room.id !== 'bridge' && (
                  <span
                    className={`px-1.5 py-0.5 text-[8px] font-semibold ${
                      done
                        ? 'bg-emerald-500/25 text-emerald-300'
                        : 'bg-[#FF9900]/20 text-[#FFB340]'
                    }`}
                  >
                    {done ? 'DONE ✓' : 'TASK ●'}
                  </span>
                )}
              </div>

              <div>
                <div className="font-display text-lg sm:text-xl font-black uppercase leading-none text-[#F4F1EA]">
                  {room.label}
                </div>
                <div className="font-mono text-[8.5px] text-[#9E998D] mt-1 line-clamp-1">
                  {room.taskLabel}
                </div>
              </div>
            </button>
          );
        })}

        {/* Walkable Hop-Suit Explorer Sprite */}
        <div
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none transition-[left,top] duration-75"
        >
          <div className="relative flex flex-col items-center">
            <span className="absolute -inset-2 rounded-full bg-[#FF9900]/20 animate-ping" />
            <svg width="32" height="34" viewBox="0 0 32 34" aria-hidden="true">
              {/* Cute Rabbit Ears on Spacesuit Helmet */}
              <ellipse cx="12" cy="6" rx="2.5" ry="5.5" fill="#F4F1EA" stroke="#141413" strokeWidth="1.2" />
              <ellipse cx="20" cy="6" rx="2.5" ry="5.5" fill="#F4F1EA" stroke="#141413" strokeWidth="1.2" />
              <ellipse cx="12" cy="6.2" rx="1" ry="3.2" fill="#FF9900" />
              <ellipse cx="20" cy="6.2" rx="1" ry="3.2" fill="#FF9900" />
              {/* Spacesuit Body */}
              <rect x="8" y="10" width="16" height="19" rx="7" fill="#FF9900" stroke="#141413" strokeWidth="1.4" />
              {/* Helmet Visor */}
              <rect x="11" y="13" width="12" height="7" rx="3.5" fill="#93C5FD" stroke="#141413" strokeWidth="1.2" />
              <rect x="14" y="14.5" width="5" height="2" rx="1" fill="#FFFFFF" opacity="0.8" />
              {/* Boots */}
              <rect x="10" y="27" width="4.5" height="4" rx="1.5" fill="#141413" />
              <rect x="17.5" y="27" width="4.5" height="4" rx="1.5" fill="#141413" />
            </svg>
            <span className="mt-0.5 px-1.5 py-0.5 bg-[#141413]/90 border border-[#FF9900]/70 font-mono text-[8px] text-[#FF9900] uppercase">
              HOP
            </span>
          </div>
        </div>

        {/* Bottom Prompt Bar when inside a room */}
        {currentRoom && currentRoom.id !== 'bridge' && !activeStation && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-[#141413]/95 border border-[#FF9900] px-3.5 py-2 font-mono text-[10px] uppercase text-[#F4F1EA]">
            <span>{currentRoom.label}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openStation(currentRoom.id);
              }}
              className="px-2.5 py-1 bg-[#FF9900] text-[#141413] font-semibold hover:bg-[#F4F1EA] transition-colors"
            >
              OPEN CONSOLE [SPACE]
            </button>
          </div>
        )}

        {/* ================================================================
            INTERACTIVE STATION MODAL OVERLAY
           ================================================================ */}
        {activeStation && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-30 bg-[#10100E]/96 backdrop-blur-md p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EAE6DD]/15">
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#FF9900]">
                  STATION TERMINAL · {ROOMS.find((r) => r.id === activeStation)?.code}
                </div>
                <h3 className="font-display text-3xl font-black uppercase leading-none text-[#F4F1EA] mt-1">
                  {ROOMS.find((r) => r.id === activeStation)?.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveStation(null)}
                className="px-3 py-1 border border-[#EAE6DD]/30 font-mono text-[10px] uppercase text-[#EAE6DD] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900] transition-colors"
              >
                RETURN TO DECK [ESC]
              </button>
            </div>

            {/* STATION 1: REACTOR LAB FREQUENCY CALIBRATION */}
            {activeStation === 'reactor' && (
              <div className="my-auto py-4 space-y-4 max-w-xl mx-auto w-full">
                <p className="text-xs text-[#C7C2B6] leading-relaxed">
                  Align all 3 engineering subsystem frequencies within <strong className="text-[#FF9900]">±6 Hz</strong> of their target markers to restore ship power.
                </p>
                {(['ELECTPOLL BALLOT CORE', 'AURAUI VISION BUS', 'SHREDDR SOLVER NODE'] as const).map(
                  (label, i) => {
                    const idx = i as 0 | 1 | 2;
                    const val = reactorVals[idx];
                    const target = reactorTargets[idx];
                    const locked = Math.abs(val - target) <= 6;
                    return (
                      <div key={label} className="p-3 border border-[#EAE6DD]/15 bg-[#1B1A17] space-y-2">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                          <span className="text-[#F4F1EA]">{label}</span>
                          <span className={locked ? 'text-emerald-400 font-semibold' : 'text-[#FF9900]'}>
                            {val} Hz / TARGET {target} Hz {locked ? '· LOCKED ✓' : ''}
                          </span>
                        </div>
                        <div className="relative pt-1">
                          <div
                            style={{ left: `${target}%` }}
                            className="absolute top-0 bottom-0 w-3 -translate-x-1/2 bg-[#FF9900]/30 border-x border-[#FF9900] pointer-events-none"
                          />
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={val}
                            onChange={(e) => updateReactor(idx, Number(e.target.value))}
                            className="w-full accent-[#FF9900] cursor-pointer relative z-10"
                          />
                        </div>
                      </div>
                    );
                  }
                )}
                {tasks.reactor && (
                  <div className="p-3 bg-emerald-500/15 border border-emerald-400/50 font-mono text-[10px] uppercase text-emerald-300 text-center">
                    REACTOR CORE ONLINE ✓ — RETURN TO DECK FOR NEXT TASK
                  </div>
                )}
              </div>
            )}

            {/* STATION 2: CRYO BAY 07 MEMORY SEQUENCE */}
            {activeStation === 'cryo' && (
              <div className="my-auto py-4 space-y-4 max-w-md mx-auto w-full text-center">
                <p className="text-xs text-[#C7C2B6] leading-relaxed">
                  Inspired by Bukola’s love for <em className="text-[#F4F1EA]">Silo</em> &amp; apocalyptic sci-fi: repeat the 4-glyph sequence to unseal Cryo Bay 07.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 0, glyph: '◆ ALNITAK' },
                    { id: 1, glyph: '◈ SILO 18' },
                    { id: 2, glyph: '✦ ORION' },
                    { id: 3, glyph: '▲ REBEL' },
                  ].map((tile) => {
                    const flashing = cryoPreviewIdx === tile.id;
                    return (
                      <button
                        key={tile.id}
                        type="button"
                        onClick={() => handleCryoTile(tile.id)}
                        className={`py-6 border font-mono text-xs uppercase tracking-[0.14em] transition-all ${
                          flashing
                            ? 'bg-[#FF9900] text-[#141413] border-[#FF9900] scale-[1.03] font-bold'
                            : 'bg-[#1D1C19] border-[#EAE6DD]/25 text-[#F4F1EA] hover:border-[#FF9900]'
                        }`}
                      >
                        {tile.glyph}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                  <span className={cryoError ? 'text-red-400' : 'text-[#9E998D]'}>
                    {tasks.cryo
                      ? 'VAULT UNSEALED ✓'
                      : cryoError
                      ? 'MISMATCH — REPLAY SEQUENCE'
                      : `PROGRESS: ${cryoStep} / 4`}
                  </span>
                  <button
                    type="button"
                    onClick={playCryoPreview}
                    className="px-2.5 py-1 border border-[#FF9900]/60 text-[#FF9900] hover:bg-[#FF9900] hover:text-[#141413] transition-colors"
                  >
                    REPLAY PATTERN
                  </button>
                </div>
              </div>
            )}

            {/* STATION 3: HOLO-ARCADE RADAR LOCK */}
            {activeStation === 'arcade' && (
              <div className="my-auto py-3 space-y-3 max-w-lg mx-auto w-full">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                  <span className="text-[#C7C2B6]">CLICK 3 MOVING SIGNAL BLIPS</span>
                  <span className="text-[#FF9900] font-semibold">LOCKS: {arcadeHits} / 3</span>
                </div>
                <div className="relative h-56 border border-[#FF9900]/40 bg-[#10100E] overflow-hidden">
                  {/* Radar rings */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-44 h-44 rounded-full border border-[#FF9900]/20" />
                    <div className="absolute w-24 h-24 rounded-full border border-[#FF9900]/25" />
                    <div className="absolute inset-x-0 h-px bg-[#FF9900]/15" />
                    <div className="absolute inset-y-0 w-px bg-[#FF9900]/15" />
                  </div>
                  {!tasks.arcade ? (
                    <button
                      type="button"
                      onClick={handleHitBlip}
                      style={{ left: `${blipPos.x}%`, top: `${blipPos.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#FF9900] text-[#141413] font-mono text-[10px] font-bold flex items-center justify-center border-2 border-[#F4F1EA] hover:scale-110 transition-all duration-200 cursor-pointer"
                    >
                      LOCK
                    </button>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 font-mono text-xs text-emerald-300">
                      <span>HOLO-ARCADE COMMS RESTORED ✓</span>
                      <div className="flex gap-2 mt-1 text-[10px]">
                        <a
                          href="http://flip-oracle.netlify.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 bg-[#FF9900] text-[#141413] font-semibold"
                        >
                          FLIP ORACLE ↗
                        </a>
                        <a
                          href="https://kapoww.versionphi.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 border border-[#EAE6DD]/35 text-[#F4F1EA]"
                        >
                          KAPOWW ↗
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STATION 4: EMERGENCY MEETING SOCIAL DEDUCTION */}
            {activeStation === 'meeting' && (
              <div className="my-auto py-3 space-y-3 max-w-xl mx-auto w-full">
                <p className="text-xs text-[#C7C2B6]">
                  4 of these dossiers about Bukola are verified Crewmate facts. <strong className="text-[#FF9900]">1 is the Impostor lie.</strong> Vote to eject the lie:
                </p>
                <div className="space-y-1.5">
                  {IMPOSTOR_DOSSIERS.map((d) => {
                    const picked = pickedDossier === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => handleEject(d.id)}
                        className={`w-full text-left px-3.5 py-2.5 border text-xs transition-colors flex items-center justify-between gap-3 ${
                          picked
                            ? d.isImpostor
                              ? 'bg-emerald-500/20 border-emerald-400 text-[#F4F1EA]'
                              : 'bg-red-500/20 border-red-400 text-[#F4F1EA]'
                            : 'bg-[#1D1C19] border-[#EAE6DD]/20 text-[#F4F1EA] hover:border-[#FF9900]'
                        }`}
                      >
                        <span>
                          <span className="font-mono text-[#FF9900] mr-2">0{d.id}</span>
                          {d.statement}
                        </span>
                        <span className="font-mono text-[9.5px] uppercase text-[#9E998D] shrink-0">
                          EJECT →
                        </span>
                      </button>
                    );
                  })}
                </div>
                {ejectAnim && (
                  <div
                    className={`p-3 border-l-2 font-mono text-[10.5px] ${
                      tasks.impostor
                        ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300'
                        : 'bg-red-500/15 border-red-400 text-red-300'
                    }`}
                  >
                    {ejectAnim}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Interactive Quick-Room Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[var(--line)] rule-t bg-[var(--bg-page)] font-mono text-[9.5px] uppercase">
        {ROOMS.filter((r) => r.id !== 'bridge').map((room) => {
          const done = isRoomDone(room.id);
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => walkToRoom(room)}
              className="px-3 py-2.5 text-left hover:bg-[#FF9900]/[0.09] transition-colors flex items-center justify-between gap-1"
            >
              <span className="truncate text-[var(--text-main)]">{room.label}</span>
              <span className={done ? 'text-emerald-600 font-bold' : 'text-[var(--oracle-ink)]'}>
                {done ? '✓' : '→'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
