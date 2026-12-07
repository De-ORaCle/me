import React, { useEffect, useRef, useState } from 'react';
import type { WorldGameProps } from './ShipAdventureGame';

type DistrictId = 'hub' | 'siege' | 'anfield' | 'forge';

interface Raider {
  id: number;
  lane: 0 | 1 | 2;
  progress: number; // 0 = spawn edge, 100 = hits Town Hall 16
  hp: number;
  maxHp: number;
  speed: number;
}

const GOAL_ZONES = [
  { id: 'tl', label: 'TOP LEFT', x: 20, y: 26 },
  { id: 'tc', label: 'TOP CENTER', x: 50, y: 24 },
  { id: 'tr', label: 'TOP RIGHT', x: 80, y: 26 },
  { id: 'bl', label: 'LOW LEFT', x: 20, y: 68 },
  { id: 'panenka', label: 'PANENKA', x: 50, y: 54 },
  { id: 'br', label: 'LOW RIGHT', x: 80, y: 68 },
] as const;

const AIRSHIP_MODULES = [
  { id: 'hiil', bay: 'PROPULSION', label: 'HiiL €1,000 GRAND PRIZE' },
  { id: 'electpoll', bay: 'NAVIGATION', label: '100+ ELECTPOLL ELECTIONS' },
  { id: 'gdg', bay: 'CREW DECK', label: 'GDG UI · 1,000+ BUILDERS' },
] as const;

export const VillageAdventureGame: React.FC<WorldGameProps> = ({
  relicUnlocked,
  onUnlockRelic,
  onHopMessage,
}) => {
  const [district, setDistrict] = useState<DistrictId>('hub');
  const [crests, setCrests] = useState({
    siege: false,
    anfield: false,
    forge: false,
  });

  // --- DISTRICT 1: TOWN HALL 16 SIEGE DEFENSE ---
  const [raidActive, setRaidActive] = useState(false);
  const [raidTime, setRaidTime] = useState(18);
  const [thHp, setThHp] = useState(100);
  const [elixir, setElixir] = useState(6);
  const [raiders, setRaiders] = useState<Raider[]>([]);
  const [raidResult, setRaidResult] = useState<'won' | 'lost' | null>(null);
  const [fxFlash, setFxFlash] = useState<string | null>(null);
  const raiderIdRef = useRef(1);

  // --- DISTRICT 2: ANFIELD KOP END PENALTY SHOOTOUT ---
  const [selectedZone, setSelectedZone] = useState<string>('tr');
  const [meter, setMeter] = useState(50);
  const meterDirRef = useRef(1);
  const [shotsTaken, setShotsTaken] = useState(0);
  const [goalsScored, setGoalsScored] = useState(0);
  const [keeperZone, setKeeperZone] = useState<string>('tc');
  const [ballTarget, setBallTarget] = useState<{ x: number; y: number } | null>(null);
  const [shotNote, setShotNote] = useState<string>('Select a corner and strike when the composure bar hits amber!');

  // --- DISTRICT 3: BUILDER'S FORGE AIRSHIP ---
  const [slotted, setSlotted] = useState<string[]>([]);
  const [airshipLaunched, setAirshipLaunched] = useState(false);

  const completedCount =
    (crests.siege ? 1 : 0) + (crests.anfield ? 1 : 0) + (crests.forge ? 1 : 0);

  // Unlock Mintaka Relic when all 3 village quests are won
  useEffect(() => {
    if (completedCount === 3 && !relicUnlocked) {
      onUnlockRelic();
      onHopMessage(
        'Town Hall 16 defended, Anfield roaring, and the Airship airborne! You unlocked the MINTAKA ROYAL CREST.'
      );
    }
  }, [completedCount, relicUnlocked, onUnlockRelic, onHopMessage]);

  // --- SIEGE DEFENSE GAME LOOP ---
  useEffect(() => {
    if (!raidActive) return;

    const timer = window.setInterval(() => {
      setRaidTime((t) => {
        if (t <= 1) {
          setRaidActive(false);
          setRaidResult('won');
          setCrests((c) => ({ ...c, siege: true }));
          onHopMessage('VICTORY! Town Hall 16 (#L0G98QVY2) stood undefeated against the raid.');
          return 0;
        }
        return t - 1;
      });

      // Regenerate Elixir
      setElixir((e) => Math.min(10, e + 1.4));

      // Spawn a new raider every ~2 seconds while time > 3
      setRaiders((prev) => {
        if (prev.length >= 6) return prev;
        const id = raiderIdRef.current++;
        const lane = (id % 3) as 0 | 1 | 2;
        return [
          ...prev,
          {
            id,
            lane,
            progress: 4,
            hp: 2,
            maxHp: 2,
            speed: 5.2 + Math.random() * 2.4,
          },
        ];
      });
    }, 1000);

    const motion = window.setInterval(() => {
      setRaiders((prev) => {
        let damage = 0;
        const next: Raider[] = [];
        for (const r of prev) {
          const np = r.progress + r.speed * 0.25;
          if (np >= 92) {
            damage += 18;
          } else {
            next.push({ ...r, progress: np });
          }
        }
        if (damage > 0) {
          setThHp((hp) => {
            const rem = Math.max(0, hp - damage);
            if (rem === 0) {
              setRaidActive(false);
              setRaidResult('lost');
              onHopMessage('Town Hall 16 breached! Spend Elixir on Eagle Artillery & Clan Castle and retry.');
            }
            return rem;
          });
        }
        return next;
      });
    }, 200);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(motion);
    };
  }, [raidActive, onHopMessage]);

  const startRaid = () => {
    setThHp(100);
    setElixir(6);
    setRaidTime(18);
    setRaidResult(null);
    setRaiders([
      { id: raiderIdRef.current++, lane: 0, progress: 8, hp: 2, maxHp: 2, speed: 5.5 },
      { id: raiderIdRef.current++, lane: 2, progress: 6, hp: 2, maxHp: 2, speed: 5.2 },
    ]);
    setRaidActive(true);
    onHopMessage('Raid inbound! Click raiders directly or fire Eagle Artillery, Inferno Beam & GDG Clan Castle!');
  };

  const strikeRaiderDirect = (id: number) => {
    if (!raidActive) return;
    setRaiders((prev) =>
      prev
        .map((r) => (r.id === id ? { ...r, hp: r.hp - 1 } : r))
        .filter((r) => r.hp > 0)
    );
  };

  const castDefense = (type: 'inferno' | 'eagle' | 'clan') => {
    if (!raidActive) return;
    const cost = type === 'inferno' ? 2 : type === 'eagle' ? 3 : 4;
    if (elixir < cost) return;
    setElixir((e) => Math.max(0, e - cost));

    if (type === 'inferno') {
      setFxFlash('INFERNO BEAM LOCKED!');
      setRaiders((prev) => {
        if (prev.length === 0) return prev;
        const sorted = [...prev].sort((a, b) => b.progress - a.progress);
        const targetId = sorted[0].id;
        return prev.filter((r) => r.id !== targetId);
      });
    } else if (type === 'eagle') {
      setFxFlash('EAGLE ARTILLERY SALVO!');
      setRaiders((prev) => {
        const sorted = [...prev].sort((a, b) => b.progress - a.progress);
        const hitIds = new Set(sorted.slice(0, 2).map((r) => r.id));
        return prev.filter((r) => !hitIds.has(r.id));
      });
    } else {
      setFxFlash('GDG UI CLAN CASTLE RALLY!');
      setRaiders((prev) =>
        prev
          .map((r) => ({ ...r, hp: r.hp - 1, progress: Math.max(6, r.progress - 18) }))
          .filter((r) => r.hp > 0)
      );
    }
    window.setTimeout(() => setFxFlash(null), 650);
  };

  // --- ANFIELD COMPOSURE METER LOOP ---
  useEffect(() => {
    if (district !== 'anfield' || shotsTaken >= 3) return;
    const id = window.setInterval(() => {
      setMeter((m) => {
        const next = m + meterDirRef.current * 4.2;
        if (next >= 96) {
          meterDirRef.current = -1;
          return 96;
        }
        if (next <= 4) {
          meterDirRef.current = 1;
          return 4;
        }
        return next;
      });
    }, 35);
    return () => window.clearInterval(id);
  }, [district, shotsTaken]);

  const takePenalty = () => {
    if (shotsTaken >= 3) return;
    const zone = GOAL_ZONES.find((z) => z.id === selectedZone) || GOAL_ZONES[0];
    const sweetSpot = meter >= 38 && meter <= 62;

    // Keeper guesses a zone; sweet spot makes it much harder for the keeper to save
    const otherZones = GOAL_ZONES.filter((z) => z.id !== zone.id);
    const keeperGuess =
      sweetSpot && Math.random() < 0.85
        ? otherZones[Math.floor(Math.random() * otherZones.length)].id
        : GOAL_ZONES[Math.floor(Math.random() * GOAL_ZONES.length)].id;

    setKeeperZone(keeperGuess);
    setBallTarget({ x: zone.x, y: zone.y });

    const scored = keeperGuess !== zone.id || (sweetSpot && Math.random() < 0.7);
    const nextShots = shotsTaken + 1;
    const nextGoals = scored ? goalsScored + 1 : goalsScored;
    setShotsTaken(nextShots);
    setGoalsScored(nextGoals);

    if (scored) {
      setShotNote(
        sweetSpot
          ? `TOP-BIN SCREAMER (${zone.label})! UNSTOPPABLE AT THE KOP END!`
          : `GOAL (${zone.label})! Sent the keeper the wrong way.`
      );
    } else {
      setShotNote(`SAVED! Keeper read ${zone.label}. Hit the amber sweet spot next kick!`);
    }

    if (nextShots === 3) {
      if (nextGoals >= 2) {
        setCrests((c) => ({ ...c, anfield: true }));
        onHopMessage(`YOU'LL NEVER WALK ALONE! Scored ${nextGoals}/3 at Anfield — Match Crest unlocked!`);
      } else {
        onHopMessage(`Finished ${nextGoals}/3 — hit Retry Shootout to score 2+ at the Kop End!`);
      }
    }
  };

  const resetShootout = () => {
    setShotsTaken(0);
    setGoalsScored(0);
    setBallTarget(null);
    setKeeperZone('tc');
    setShotNote('Select a corner and strike when the composure bar hits amber!');
  };

  // --- BUILDER'S FORGE AIRSHIP ---
  const toggleModule = (id: string) => {
    if (slotted.includes(id)) return;
    setSlotted((prev) => [...prev, id]);
  };

  const launchAirship = () => {
    if (slotted.length < 3) return;
    setAirshipLaunched(true);
    setCrests((c) => ({ ...c, forge: true }));
    onHopMessage('Airship airborne! Bukola’s global flight dock is cleared for takeoff.');
  };

  const resetVillage = () => {
    setCrests({ siege: false, anfield: false, forge: false });
    setDistrict('hub');
    setRaidActive(false);
    setRaidResult(null);
    resetShootout();
    setSlotted([]);
    setAirshipLaunched(false);
    onHopMessage('The Oracle’s Village reset! Choose any district on the floating island to play.');
  };

  return (
    <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)] flex flex-col">
      {/* Top Village HUD */}
      <div className="px-4 py-2.5 rule-b bg-[var(--bg-page)] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.13em]">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 bg-[#FF9900] text-[#141413] font-semibold">
            PLAYABLE · 03 THE VILLAGE
          </span>
          <span className="text-[var(--text-secondary)] hidden sm:inline">
            CLASH TAG #L0G98QVY2 · ANFIELD · AIRSHIP
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[var(--text-main)] font-semibold tabular-nums">
            CRESTS: {completedCount} / 3
          </span>
          {district !== 'hub' && (
            <button
              type="button"
              onClick={() => {
                setRaidActive(false);
                setDistrict('hub');
              }}
              className="px-2 py-0.5 border border-[#FF9900] text-[var(--oracle-ink)] hover:bg-[#FF9900] hover:text-[#141413] transition-colors"
            >
              ISLAND MAP
            </button>
          )}
          <button
            type="button"
            onClick={resetVillage}
            className="px-2 py-0.5 border border-[var(--line-strong)] text-[var(--text-secondary)] hover:bg-[#FF9900] hover:text-[#141413] hover:border-[#FF9900] transition-colors"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Main Floating Island Stage */}
      <div className="relative w-full h-[430px] sm:h-[470px] bg-[#161513] overflow-hidden select-none">
        {/* Floating Citadel Diorama Backdrop */}
        <img
          src="/images/redesign/realm-king-village.jpg"
          alt="The Oracle's Village Floating Island"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 pointer-events-none ${
            district === 'hub' ? 'opacity-85 scale-100' : 'opacity-20 scale-105'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/90 via-[#121210]/30 to-[#121210]/45 pointer-events-none" />

        {/* === HUB: FLOATING ISLAND DISTRICT SELECTOR === */}
        {district === 'hub' && (
          <div className="relative z-10 w-full h-full p-5 sm:p-6 flex flex-col justify-between">
            <div className="max-w-md bg-[#141413]/88 border border-[#EAE6DD]/20 p-4">
              <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#FF9900]">
                MINTAKA CITADEL · SELECT AN ADVENTURE
              </div>
              <p className="text-xs text-[#EAE6DD] leading-relaxed mt-1">
                Conquer all three island districts — defend <strong>Town Hall 16</strong>, win the <strong>Kop End Shootout</strong>, and launch the <strong>Global Airship</strong>.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'siege' as const,
                  code: '01 · CLASH DEFENSE',
                  title: 'TOWN HALL 16 SIEGE',
                  desc: 'Spend live Elixir on Eagle Artillery, Inferno Beam & GDG Clan Castle.',
                  done: crests.siege,
                },
                {
                  id: 'anfield' as const,
                  code: '02 · LIVERPOOL FC',
                  title: 'KOP END SHOOTOUT',
                  desc: 'Time the composure bar and beat the keeper (2 of 3 penalties).',
                  done: crests.anfield,
                },
                {
                  id: 'forge' as const,
                  code: '03 · AIRSHIP DOCK',
                  title: 'BUILDER’S FORGE',
                  desc: 'Assemble 3 milestone cores and launch Bukola’s travel Airship.',
                  done: crests.forge,
                },
              ].map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setDistrict(card.id);
                    if (card.id === 'siege') {
                      onHopMessage('Town Hall 16 Siege! Press Start Defense and use your Elixir to stop the raid.');
                    } else if (card.id === 'anfield') {
                      onHopMessage('Welcome to Anfield! Pick a corner and hit Strike in the amber zone.');
                    } else {
                      onHopMessage('Builder’s Forge: slot all 3 career engines to launch the Airship!');
                    }
                  }}
                  className={`text-left p-4 border transition-all duration-200 flex flex-col justify-between gap-3 ${
                    card.done
                      ? 'bg-emerald-950/85 border-emerald-400/70 hover:border-emerald-300'
                      : 'bg-[#141413]/92 border-[#EAE6DD]/25 hover:border-[#FF9900] hover:bg-[#1C1B18]/95'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
                      <span className="text-[#FF9900]">{card.code}</span>
                      <span className={card.done ? 'text-emerald-300 font-bold' : 'text-[#9E998D]'}>
                        {card.done ? 'CREST ✓' : 'PLAY →'}
                      </span>
                    </div>
                    <div className="font-display text-2xl font-black uppercase text-[#F4F1EA] mt-1 leading-none">
                      {card.title}
                    </div>
                    <p className="text-[11px] text-[#C7C2B6] leading-snug mt-1.5">{card.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* === DISTRICT 1: REAL-TIME TOWN HALL 16 SIEGE DEFENSE === */}
        {district === 'siege' && (
          <div className="relative z-10 w-full h-full p-4 sm:p-5 flex flex-col justify-between gap-3">
            {/* Siege Telemetry Header */}
            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] uppercase">
              <div className="p-2.5 bg-[#141413]/90 border border-[#EAE6DD]/20">
                <div className="text-[8.5px] text-[#9E998D]">TH16 INTEGRITY</div>
                <div className="text-sm font-bold text-[#F4F1EA]">{thHp}%</div>
                <div className="h-1 bg-[#2A2824] mt-1">
                  <div className="h-full bg-emerald-400 transition-all" style={{ width: `${thHp}%` }} />
                </div>
              </div>
              <div className="p-2.5 bg-[#141413]/90 border border-[#EAE6DD]/20">
                <div className="text-[8.5px] text-[#9E998D]">ELIXIR STORE</div>
                <div className="text-sm font-bold text-[#FF9900]">{elixir.toFixed(0)} / 10 ⚡</div>
                <div className="h-1 bg-[#2A2824] mt-1">
                  <div className="h-full bg-[#FF9900] transition-all" style={{ width: `${elixir * 10}%` }} />
                </div>
              </div>
              <div className="p-2.5 bg-[#141413]/90 border border-[#EAE6DD]/20">
                <div className="text-[8.5px] text-[#9E998D]">RAID TIMER</div>
                <div className="text-sm font-bold text-[#F4F1EA] tabular-nums">
                  {raidActive ? `${raidTime}s` : raidResult === 'won' ? 'DEFENDED ✓' : 'READY'}
                </div>
              </div>
            </div>

            {/* 3-Lane Battlefield */}
            <div className="relative flex-1 border border-[#EAE6DD]/20 bg-[#11110F]/85 overflow-hidden flex flex-col justify-between p-3">
              {fxFlash && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 px-3 py-1 bg-[#FF9900] text-[#141413] font-mono text-[10px] font-bold uppercase">
                  ⚡ {fxFlash}
                </div>
              )}

              {[0, 1, 2].map((lane) => (
                <div
                  key={lane}
                  className="relative flex-1 border-b last:border-b-0 border-dashed border-[#EAE6DD]/12 flex items-center"
                >
                  <span className="font-mono text-[8.5px] uppercase text-[#9E998D]/65 pl-1">
                    LANE 0{lane + 1}
                  </span>
                  {raiders
                    .filter((r) => r.lane === lane)
                    .map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => strikeRaiderDirect(r.id)}
                        style={{ left: `${r.progress}%` }}
                        className="absolute -translate-x-1/2 px-2 py-1 bg-red-500/90 hover:bg-[#FF9900] text-[#F4F1EA] hover:text-[#141413] font-mono text-[9px] font-bold uppercase border border-[#F4F1EA]/60 transition-colors cursor-pointer"
                        title="Click to strike raider!"
                      >
                        ⚔ {r.hp}HP
                      </button>
                    ))}
                </div>
              ))}

              {/* Town Hall 16 Citadel Fortress on Right Edge */}
              <div className="absolute right-2 inset-y-2 w-20 bg-[#FF9900]/15 border-2 border-[#FF9900] flex flex-col items-center justify-center text-center p-1 pointer-events-none">
                <span className="font-display text-2xl font-black text-[#FF9900] leading-none">
                  TH16
                </span>
                <span className="font-mono text-[7.5px] text-[#F4F1EA] uppercase mt-1">
                  ORACLE CITADEL
                </span>
              </div>

              {/* Start / Result Overlay */}
              {!raidActive && (
                <div className="absolute inset-0 z-20 bg-[#141413]/82 flex flex-col items-center justify-center gap-3 p-4 text-center">
                  <div className="font-display text-3xl font-black uppercase text-[#F4F1EA]">
                    {raidResult === 'won'
                      ? 'CITADEL DEFENDED ✓'
                      : raidResult === 'lost'
                      ? 'WALLS BREACHED — RETRY'
                      : 'DEFEND TOWN HALL 16'}
                  </div>
                  <p className="text-xs text-[#C7C2B6] max-w-md">
                    Click incoming raiders directly OR fire your 3 Elixir defenses below to survive 18 seconds.
                  </p>
                  <button
                    type="button"
                    onClick={startRaid}
                    className="px-5 py-2.5 bg-[#FF9900] text-[#141413] font-mono text-[10.5px] font-bold uppercase hover:bg-[#F4F1EA] transition-colors"
                  >
                    {raidResult ? 'PLAY RAID AGAIN →' : 'START 18s RAID DEFENSE →'}
                  </button>
                </div>
              )}
            </div>

            {/* 3 Elixir Defense Ability Buttons */}
            <div className="grid grid-cols-3 gap-2 font-mono text-[9.5px] uppercase">
              <button
                type="button"
                disabled={!raidActive || elixir < 2}
                onClick={() => castDefense('inferno')}
                className="py-2.5 px-2 border border-[#FF9900]/60 bg-[#141413] text-[#F4F1EA] hover:bg-[#FF9900] hover:text-[#141413] disabled:opacity-35 transition-colors"
              >
                INFERNO BEAM · 2⚡
              </button>
              <button
                type="button"
                disabled={!raidActive || elixir < 3}
                onClick={() => castDefense('eagle')}
                className="py-2.5 px-2 border border-[#FF9900]/60 bg-[#141413] text-[#F4F1EA] hover:bg-[#FF9900] hover:text-[#141413] disabled:opacity-35 transition-colors"
              >
                EAGLE ARTILLERY · 3⚡
              </button>
              <button
                type="button"
                disabled={!raidActive || elixir < 4}
                onClick={() => castDefense('clan')}
                className="py-2.5 px-2 border border-[#FF9900]/60 bg-[#141413] text-[#F4F1EA] hover:bg-[#FF9900] hover:text-[#141413] disabled:opacity-35 transition-colors"
              >
                GDG CLAN RALLY · 4⚡
              </button>
            </div>
          </div>
        )}

        {/* === DISTRICT 2: ANFIELD KOP END PENALTY SHOOTOUT === */}
        {district === 'anfield' && (
          <div className="relative z-10 w-full h-full p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase">
              <span className="text-[#FF9900] font-semibold">
                ANFIELD · KOP END SHOOTOUT (SCORE 2 OF 3)
              </span>
              <span className="text-[#F4F1EA] font-bold tabular-nums">
                GOALS: {goalsScored} / {shotsTaken} KICKS
              </span>
            </div>

            {/* Interactive Floodlit Goal Mouth */}
            <div className="relative flex-1 border-2 border-[#F4F1EA]/80 bg-gradient-to-b from-[#0E2216] via-[#133220] to-[#1A4329] overflow-hidden">
              {/* Subtle Net Grid */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                }}
              />

              {/* 6 Aimable Target Zones */}
              <div className="relative z-10 grid grid-cols-3 grid-rows-2 w-full h-full">
                {GOAL_ZONES.map((z) => {
                  const chosen = selectedZone === z.id;
                  const keeperHere = ballTarget && keeperZone === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setSelectedZone(z.id)}
                      className={`border border-white/10 flex flex-col items-center justify-center gap-1 transition-colors ${
                        chosen ? 'bg-[#FF9900]/22' : 'hover:bg-white/5'
                      }`}
                    >
                      <span
                        className={`px-2 py-0.5 font-mono text-[9px] uppercase border ${
                          chosen
                            ? 'bg-[#FF9900] text-[#141413] border-[#FF9900] font-bold'
                            : 'bg-[#141413]/75 text-[#F4F1EA] border-white/25'
                        }`}
                      >
                        {z.label}
                      </span>
                      {keeperHere && (
                        <span className="px-2 py-0.5 bg-red-600 text-white font-mono text-[8.5px] uppercase font-bold">
                          🧤 KEEPER DIVE
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Animated Football Marker */}
              {ballTarget && (
                <div
                  style={{ left: `${ballTarget.x}%`, top: `${ballTarget.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white border-2 border-[#141413] flex items-center justify-center text-xs shadow-[0_0_20px_rgba(255,153,0,0.9)] transition-all duration-300 pointer-events-none"
                >
                  ⚽
                </div>
              )}
            </div>

            {/* Composure Timing Bar + Strike Control */}
            <div className="space-y-2 bg-[#141413]/92 border border-[#EAE6DD]/20 p-3">
              <div className="flex items-center justify-between font-mono text-[9.5px] text-[#C7C2B6]">
                <span className="truncate pr-2">{shotNote}</span>
                <span className="text-[#FF9900] shrink-0">SWEET SPOT: CENTER</span>
              </div>

              <div className="relative h-4 bg-[#252420] border border-[#EAE6DD]/25 overflow-hidden">
                <div className="absolute inset-y-0 left-[38%] w-[24%] bg-[#FF9900]/35 border-x border-[#FF9900]" />
                <div
                  style={{ left: `${meter}%` }}
                  className="absolute inset-y-0 w-2 -translate-x-1/2 bg-[#F4F1EA]"
                />
              </div>

              <div className="flex gap-2">
                {shotsTaken < 3 ? (
                  <button
                    type="button"
                    onClick={takePenalty}
                    className="flex-1 py-2 bg-[#FF9900] text-[#141413] font-mono text-[10.5px] font-bold uppercase hover:bg-[#F4F1EA] transition-colors"
                  >
                    STRIKE PENALTY (KICK {shotsTaken + 1} / 3) ⚽
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={resetShootout}
                    className="flex-1 py-2 bg-[#FF9900] text-[#141413] font-mono text-[10.5px] font-bold uppercase hover:bg-[#F4F1EA] transition-colors"
                  >
                    {goalsScored >= 2 ? 'PLAY SHOOTOUT AGAIN ⚽' : 'RETRY SHOOTOUT (NEED 2/3) →'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* === DISTRICT 3: BUILDER'S FORGE — AIRSHIP LAUNCH === */}
        {district === 'forge' && (
          <div className="relative z-10 w-full h-full p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#FF9900]">
                BUILDER’S FORGE · GLOBAL FLIGHT DOCK
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-black uppercase text-[#F4F1EA] leading-none mt-1">
                {airshipLaunched ? 'AIRSHIP AIRBORNE BEYOND HORIZON ✓' : 'PREPARE THE GLOBAL AIRSHIP'}
              </h3>
              <p className="text-xs text-[#C7C2B6] mt-1.5 max-w-lg">
                Bukola has built across Nigeria with a 90%+ hackathon win rate — slot his 3 verified milestone engines below to launch his Airship for his next global frontier.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {AIRSHIP_MODULES.map((mod) => {
                const installed = slotted.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className={`p-4 border text-left transition-all ${
                      installed
                        ? 'bg-[#FF9900]/20 border-[#FF9900] text-[#F4F1EA]'
                        : 'bg-[#141413]/90 border-[#EAE6DD]/25 text-[#C7C2B6] hover:border-[#FF9900]'
                    }`}
                  >
                    <div className="font-mono text-[9px] uppercase text-[#FF9900]">
                      BAY · {mod.bay}
                    </div>
                    <div className="font-sans text-sm font-bold text-[#F4F1EA] mt-1">
                      {mod.label}
                    </div>
                    <div className="font-mono text-[9px] uppercase mt-3">
                      {installed ? 'ENGINE INSTALLED ✓' : 'CLICK TO INSTALL →'}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={slotted.length < 3 || airshipLaunched}
              onClick={launchAirship}
              className="w-full py-3 bg-[#FF9900] text-[#141413] font-mono text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#F4F1EA] disabled:opacity-35 transition-colors"
            >
              {airshipLaunched
                ? 'FLIGHT CLEARED — MINTAKA FORGE CREST UNLOCKED ✓'
                : `IGNITE AIRSHIP THRUSTERS (${slotted.length} / 3 ENGINES READY)`}
            </button>
          </div>
        )}
      </div>

      {/* Bottom District Quick Switcher */}
      <div className="grid grid-cols-3 divide-x divide-[var(--line)] rule-t bg-[var(--bg-page)] font-mono text-[9.5px] uppercase">
        {[
          { id: 'siege' as const, label: '01 TH16 SIEGE', done: crests.siege },
          { id: 'anfield' as const, label: '02 ANFIELD', done: crests.anfield },
          { id: 'forge' as const, label: '03 AIRSHIP', done: crests.forge },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setRaidActive(false);
              setDistrict(item.id);
            }}
            className={`px-3 py-2.5 text-left transition-colors flex items-center justify-between gap-1 ${
              district === item.id
                ? 'bg-[#FF9900]/[0.12] text-[var(--text-main)] font-semibold'
                : 'hover:bg-[#FF9900]/[0.07] text-[var(--text-secondary)]'
            }`}
          >
            <span className="truncate">{item.label}</span>
            <span className={item.done ? 'text-emerald-600 font-bold' : 'text-[var(--oracle-ink)]'}>
              {item.done ? '✓' : '→'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
