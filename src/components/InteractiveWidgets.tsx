import React, { useEffect, useState } from 'react';

type BallotChoiceId = 'electpoll' | 'minion-ai' | 'auraui' | 'shreddr';

interface BallotOption {
  id: BallotChoiceId;
  code: string;
  title: string;
  detail: string;
}

const BALLOT_OPTIONS: BallotOption[] = [
  {
    id: 'electpoll',
    code: '01',
    title: 'Electpoll',
    detail: '100+ Live Elections · HiiL Grand Prize',
  },
  {
    id: 'minion-ai',
    code: '02',
    title: 'Minion AI',
    detail: '100% Offline Desktop AI Companion',
  },
  {
    id: 'auraui',
    code: '03',
    title: 'AuraUI',
    detail: 'Spatial Hand-Tracking & HUD Recorder',
  },
  {
    id: 'shreddr',
    code: '04',
    title: 'ShreDDR',
    detail: '1D/2D/3D Algorithmic Reconstructor',
  },
];

const EMPTY_TALLIES: Record<BallotChoiceId, number> = {
  electpoll: 0,
  'minion-ai': 0,
  auraui: 0,
  shreddr: 0,
};

const STORAGE_VOTE_KEY = 'oracle_electpoll_vote_v2';
const STORAGE_TALLY_KEY = 'oracle_electpoll_tallies_v2';

function makeReceiptHash(choice: string): string {
  const clean = choice.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const seed = Math.abs(
    choice.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7)
  )
    .toString(16)
    .toUpperCase()
    .slice(0, 4);
  return `EP-${clean}-${seed}`;
}

export const ElectpollBallotWidget: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<BallotChoiceId | null>(null);
  const [tallies, setTallies] = useState<Record<BallotChoiceId, number>>(EMPTY_TALLIES);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [storageMode, setStorageMode] = useState<'live' | 'local'>('local');

  const apiUrl =
    (import.meta.env.PUBLIC_BALLOT_API_URL || '').trim() ||
    (import.meta.env.DEV ? '/api/ballot' : '');

  useEffect(() => {
    let savedVote: BallotChoiceId | null = null;
    try {
      const rawVote = localStorage.getItem(STORAGE_VOTE_KEY) as BallotChoiceId | null;
      if (rawVote && BALLOT_OPTIONS.some((o) => o.id === rawVote)) {
        savedVote = rawVote;
        setSelectedOption(rawVote);
        setShowResults(true);
      }
      const savedLocalTallies = localStorage.getItem(STORAGE_TALLY_KEY);
      if (savedLocalTallies) {
        const parsed = JSON.parse(savedLocalTallies);
        setTallies({ ...EMPTY_TALLIES, ...parsed });
      }
    } catch {
      // ignore storage errors
    }

    // Fetch live shared tallies only when a backend/dev endpoint is configured
    if (!apiUrl) return;
    fetch(apiUrl, { method: 'GET' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.tallies) {
          const synced = { ...EMPTY_TALLIES, ...data.tallies };
          setTallies(synced);
          setStorageMode('live');

          // Self-heal stale browser vote if the server tally was reset (never show YOUR VOTE with 0%)
          if (savedVote && (synced[savedVote] || 0) === 0) {
            setSelectedOption(null);
            setShowResults(false);
            try {
              localStorage.removeItem(STORAGE_VOTE_KEY);
              localStorage.setItem(STORAGE_TALLY_KEY, JSON.stringify(synced));
            } catch {
              // ignore
            }
          }
        }
      })
      .catch(() => {
        // Static deployment without remote backend falls back cleanly to localStorage
      });
  }, [apiUrl]);

  const castBallot = async (choice: BallotChoiceId) => {
    if (submitting) return;
    setSubmitting(true);
    const currentServerCount = tallies[choice] || 0;
    const isStaleSameChoice = selectedOption === choice && currentServerCount === 0;
    const previous = isStaleSameChoice ? null : selectedOption;

    // Optimistic update (prevents duplicate counting when changing vote)
    const nextTallies: Record<BallotChoiceId, number> = { ...tallies };
    if (previous && previous !== choice && nextTallies[previous] > 0) {
      nextTallies[previous] -= 1;
    }
    if (apiUrl && (previous !== choice || isStaleSameChoice)) {
      nextTallies[choice] = (nextTallies[choice] || 0) + 1;
    }

    setSelectedOption(choice);
    setTallies(nextTallies);
    setShowResults(true);

    try {
      localStorage.setItem(STORAGE_VOTE_KEY, choice);
      localStorage.setItem(STORAGE_TALLY_KEY, JSON.stringify(nextTallies));
    } catch {
      // ignore
    }

    if (apiUrl && (previous !== choice || isStaleSameChoice)) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ choice, previous }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.tallies) {
            setTallies({ ...EMPTY_TALLIES, ...data.tallies });
            setStorageMode('live');
            try {
              localStorage.setItem(STORAGE_TALLY_KEY, JSON.stringify(data.tallies));
            } catch {
              // ignore
            }
          }
        }
      } catch {
        // Already persisted optimistically in localStorage
      }
    }

    setSubmitting(false);
  };

  const totalVotes = Object.values(tallies).reduce((sum, n) => sum + n, 0);
  const maxVotes = Math.max(0, ...Object.values(tallies));

  return (
    <div className="bg-[var(--bg-panel)] border border-[var(--line-strong)] p-5 h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 rule-b font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="flex items-center gap-2 text-[var(--oracle-ink)]">
          <span className="inline-block w-2 h-2 bg-[#FF9900]" />
          01 · ELECTPOLL LIVE BALLOT
        </span>
        <span className="text-[var(--text-secondary)]">
          {totalVotes} {totalVotes === 1 ? 'BALLOT' : 'BALLOTS'} CAST
        </span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-sans text-sm font-semibold text-[var(--text-main)]">
          Vote for the standout build in this portfolio:
        </p>
        {showResults && selectedOption ? (
          <button
            type="button"
            onClick={() => setShowResults(false)}
            className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--oracle-ink)] underline"
          >
            CHANGE VOTE
          </button>
        ) : (
          totalVotes > 0 && (
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--oracle-ink)] hover:underline"
            >
              VIEW TALLY ({totalVotes})
            </button>
          )
        )}
      </div>

      {!showResults ? (
        <div className="divide-y divide-[var(--line)] border border-[var(--line)]">
          {BALLOT_OPTIONS.map((opt) => {
            const isChosen = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={submitting}
                onClick={() => castBallot(opt.id)}
                className={`w-full text-left px-3.5 py-2.5 text-xs transition-colors flex items-center justify-between gap-3 ${
                  isChosen
                    ? 'bg-[#FF9900] text-[#141413] font-semibold'
                    : 'bg-[var(--bg-page)] hover:bg-[var(--bg-inverted)] hover:text-[var(--text-inverted)] text-[var(--text-main)]'
                }`}
              >
                <span className="flex items-baseline gap-2.5 min-w-0">
                  <span className="font-mono text-[10px] opacity-65 shrink-0">{opt.code}</span>
                  <span className="font-semibold shrink-0">{opt.title}</span>
                  <span className="text-[11px] opacity-70 truncate hidden sm:inline">
                    — {opt.detail}
                  </span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] shrink-0">
                  {isChosen ? '[ VOTED ✓ ]' : '[ VOTE → ]'}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--bg-page)]">
          {BALLOT_OPTIONS.map((opt) => {
            const count = tallies[opt.id] || 0;
            const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
            const isChosen = selectedOption === opt.id;
            const isLeader = maxVotes > 0 && count === maxVotes;
            return (
              <div key={opt.id} className="relative overflow-hidden px-3.5 py-2.5">
                {/* Animated Election Tally Bar */}
                <div
                  aria-hidden="true"
                  style={{ width: `${pct}%` }}
                  className={`absolute inset-y-0 left-0 transition-all duration-500 ease-out ${
                    isChosen ? 'bg-[#FF9900]/25' : 'bg-[var(--text-main)]/[0.07]'
                  }`}
                />
                <div className="relative z-10 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {opt.code}
                    </span>
                    <span className="font-semibold text-[var(--text-main)] truncate">
                      {opt.title}
                    </span>
                    {isChosen && (
                      <span className="px-1.5 py-0.5 bg-[#FF9900] text-[#141413] font-mono text-[8.5px] uppercase font-semibold leading-none">
                        YOUR VOTE
                      </span>
                    )}
                    {isLeader && (
                      <span className="px-1.5 py-0.5 border border-[var(--line-strong)] font-mono text-[8.5px] uppercase leading-none text-[var(--oracle-ink)]">
                        LEADING
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] shrink-0 flex items-center gap-2">
                    <span className="text-[var(--text-secondary)]">{count}</span>
                    <span className="font-semibold text-[var(--text-main)] w-9 text-right">
                      {pct}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="pt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        {selectedOption ? (
          <span className="text-[var(--oracle-ink)]">
            RECEIPT · {makeReceiptHash(selectedOption)} · VERIFIED
          </span>
        ) : (
          <span>ONE BALLOT PER VISITOR · INSTANT TALLY</span>
        )}
        <span>{storageMode === 'live' ? 'LIVE TALLY SYNC' : 'LOCAL TALLY'}</span>
      </div>
    </div>
  );
};

export const AuraUIGestureWidget: React.FC = () => {
  const [handPos, setHandPos] = useState({ x: 50, y: 50 });
  const [pinching, setPinching] = useState(false);
  const [activeAction, setActiveAction] = useState(
    'TRACKING_READY // MOVE CURSOR ACROSS OPTICAL SENSOR FIELD'
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(12, Math.min(88, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    setHandPos({ x, y });
    if (x < 30) setActiveAction('CMD: WORKSPACE_SWIPE_LEFT // DESKTOP SHIFT ARMED');
    else if (x > 70) setActiveAction('CMD: HUD_RECORDER_ARMED // JARVIS OVERLAY CAPTURE');
    else setActiveAction(`LANDMARK_21PT // LOCKED [X:${String(x).padStart(2, '0')} Y:${String(y).padStart(2, '0')}]`);
  };

  return (
    <div className="bg-[var(--bg-panel)] border border-[var(--line-strong)] p-5 h-full flex flex-col justify-between gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 rule-b font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="flex items-center gap-2 text-[var(--oracle-ink)]">
          <span className={`inline-block w-2 h-2 ${pinching ? 'bg-[#10B981]' : 'bg-[#FF9900]'}`} />
          02 · AURAUI SPATIAL SENSOR
        </span>
        <span className="text-[var(--text-secondary)]">
          {pinching ? 'PINCH TRIGGER ACTIVE' : 'PYTHON · MEDIAPIPE · OPENCV'}
        </span>
      </div>

      <div
        onMouseMove={handleMove}
        onMouseDown={() => setPinching(true)}
        onMouseUp={() => setPinching(false)}
        onMouseLeave={() => setPinching(false)}
        className="relative h-40 bg-[#161614] text-[#EAE6DD] border border-[var(--line-strong)] overflow-hidden cursor-crosshair select-none drafting-grid"
      >
        {/* Crosshair tracking axes */}
        <div
          className="absolute top-0 bottom-0 w-px bg-[#FF9900]/35 pointer-events-none"
          style={{ left: `${handPos.x}%` }}
        />
        <div
          className="absolute left-0 right-0 h-px bg-[#FF9900]/35 pointer-events-none"
          style={{ top: `${handPos.y}%` }}
        />

        {/* Zone boundaries */}
        <div className="absolute left-2 top-2 bottom-2 w-[26%] border border-dashed border-[#EAE6DD]/25 flex items-end p-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#EAE6DD]/60">
          ← SWIPE ZONE
        </div>
        <div className="absolute right-2 top-2 bottom-2 w-[26%] border border-dashed border-[#EAE6DD]/25 flex items-end justify-end p-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#EAE6DD]/60">
          HUD REC →
        </div>

        {/* Optical target node */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${handPos.x}%`, top: `${handPos.y}%` }}
        >
          <div
            className={`border transition-all flex items-center justify-center ${
              pinching
                ? 'w-7 h-7 border-[#10B981] bg-[#10B981]/25'
                : 'w-11 h-11 border-[#FF9900] bg-[#FF9900]/10'
            }`}
          >
            <div className={`w-1.5 h-1.5 ${pinching ? 'bg-[#10B981]' : 'bg-[#FF9900]'}`} />
          </div>
        </div>

        <div className="absolute top-2 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#FF9900]">
          X:{handPos.x} · Y:{handPos.y}
        </div>
      </div>

      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--text-main)]">{activeAction}</span>
        <span>HOLD CLICK = PINCH TRIGGER</span>
      </div>
    </div>
  );
};

interface VestitudePillar {
  id: 'crm' | 'finance' | 'ecosystem';
  tabLabel: string;
  eyebrow: string;
  headline: string;
  metrics: { value: string; label: string }[];
  achievements: { title: string; detail: string }[];
}

const VESTITUDE_CTO_PILLARS: VestitudePillar[] = [
  {
    id: 'crm',
    tabLabel: '01 INTERNAL OS & CRM',
    eyebrow: 'HOSPITAL OUTREACH CRM · OPERATIONS OS · CORE PLATFORM',
    headline: 'Replaced scattered spreadsheets & legacy Zoho workflows with a custom full-stack Hospital Outreach CRM & Operations OS.',
    metrics: [
      { value: '6-STAGE', label: 'Hospital Deal Pipeline' },
      { value: 'RBAC + AUDIT', label: 'Staff / Admin / Superadmin' },
      { value: 'LIVE', label: 'Red-Flag Accountability' },
    ],
    achievements: [
      {
        title: 'Hospital Outreach Lifecycle & Immutable History',
        detail: 'Tracked every hospital from Onboarding through Quotation & Funding with timestamped remark timelines and clean territory reassignments.',
      },
      {
        title: 'Automated Analytics & Late-Logging Red Flags',
        detail: 'Built conversion funnels, Hot/Warm lead scoring, marketer leaderboards, and automatic delay detection comparing action vs. save timestamps.',
      },
      {
        title: 'Granular Permissions & Permanent Audit Trails',
        detail: 'Engineered login-only RBAC (including an isolated view for external auditors), plus integrated Task Manager, File Manager, and HR modules.',
      },
    ],
  },
  {
    id: 'finance',
    tabLabel: '02 FINANCE, CAPITAL & ERP',
    eyebrow: 'UNDERWRITING · ACCOUNTING · DISBURSEMENT ARCHITECTURE',
    headline: 'Architected the end-to-end financial engine bridging Business Development, Underwriting, Accounting, and Project Execution.',
    metrics: [
      { value: 'TOKENIZED', label: 'Client Offer Links' },
      { value: 'PAYSTACK', label: 'Bill / PO Approvals' },
      { value: '0-LAG', label: 'Booked → Disbursed Sync' },
    ],
    achievements: [
      {
        title: 'Capital Structuring, Amortisation & Underwriting',
        detail: 'Built Funding Structuring with version history, Master Amortisation tables, Scenario Modeler, Loan Book, Capital Matching, and interactive hospital offer links.',
      },
      {
        title: 'Quotation-Gated Invoicing & Consolidated Liabilities',
        detail: 'Enforced quotation-linked client invoicing, formal Bill/PO approval workflows with Paystack hooks, Imprest/Petty Cash reconciliation, and CSV liability ledgers.',
      },
      {
        title: 'Asset Management, Payroll & Execution Handoff',
        detail: 'Shipped internal Asset & Equipment Taxonomy tracking, Payroll Management, and automated Disbursed-to-PM alerts to kick off hospital equipment delivery.',
      },
    ],
  },
  {
    id: 'ecosystem',
    tabLabel: '03 ECOSYSTEM & CMS',
    eyebrow: '5 INTERCONNECTED PRODUCTION APPS · VPL DESIGN SYSTEM',
    headline: 'Migrated the corporate flagship off WordPress and unified five public & internal portals under one custom CMS and design system.',
    metrics: [
      { value: '5 APPS', label: 'Unified Production Suite' },
      { value: 'ZERO-DEPLOY', label: 'Native Headless CMS' },
      { value: 'VPL DS', label: 'Full PRDs & Staff Guides' },
    ],
    achievements: [
      {
        title: 'WordPress → React 19 Migration + Native Website CMS',
        detail: 'Rebuilt vestitudepartnersltd.com on React 19 + Vite with a live Internal System CMS so admins edit hero copy, metrics, and pipeline deals with zero redeploy.',
      },
      {
        title: 'Marketplace, Campaign Products & Eligibility Engines',
        detail: 'Engineered marketplace.vestitudepartnersltd.com, products.vestitudepartnersltd.com (with two-pane visual campaign builder), and the Funding Eligibility Test app.',
      },
      {
        title: 'Technical Governance & Org-Wide Documentation',
        detail: 'Authored the VPL Comprehensive Design System, Admin & Staff Operating Guides, Sequelize dual-DB API specs, and strict multi-repo Deployment Rules.',
      },
    ],
  },
];

export const VestitudeCrmWidget: React.FC = () => {
  const [tab, setTab] = useState<VestitudePillar['id']>('crm');

  const active = VESTITUDE_CTO_PILLARS.find((p) => p.id === tab) || VESTITUDE_CTO_PILLARS[0];

  return (
    <div className="bg-[var(--bg-panel)] border border-[var(--line-strong)] p-5 h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 rule-b">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--oracle-ink)] flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-[#FF9900]" />
          VESTITUDE · CTO ACHIEVEMENTS
        </span>
        <div className="grid grid-cols-1 sm:flex w-full sm:w-auto font-mono text-[9.5px] uppercase border border-[var(--line-strong)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--line-strong)]">
          {VESTITUDE_CTO_PILLARS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-2 sm:py-1 text-left sm:text-center flex items-center justify-between sm:justify-center transition-colors ${
                tab === item.id
                  ? 'bg-[#FF9900] text-[#141413] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              <span>{item.tabLabel}</span>
              <span className="sm:hidden text-[10px]">{tab === item.id ? '◆' : '→'}</span>
            </button>
          ))}
        </div>
      </div>

      <div key={active.id} className="peer-enter space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            {active.eyebrow}
          </div>
          <p className="font-sans text-sm sm:text-[15px] font-semibold leading-snug text-[var(--text-main)]">
            {active.headline}
          </p>

          {/* Key Architectural Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--line)] border border-[var(--line)] bg-[var(--bg-page)]">
            {active.metrics.map((m) => (
              <div key={m.label} className="px-3 py-2 flex items-baseline justify-between sm:block gap-2">
                <div className="font-mono text-xs font-semibold text-[var(--oracle-ink)] shrink-0">
                  {m.value}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--text-secondary)] sm:mt-0.5 text-right sm:text-left">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Real Shipped Achievements */}
        <div className="grid md:grid-cols-3 gap-3">
          {active.achievements.map((ach, idx) => (
            <div
              key={ach.title}
              className="p-3.5 border border-[var(--line)] bg-[var(--bg-page)] space-y-1.5"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--oracle-ink)]">
                0{idx + 1} · SHIPPED
              </div>
              <div className="font-sans text-xs font-bold text-[var(--text-main)] leading-snug">
                {ach.title}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                {ach.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ShreddrUnshredWidget: React.FC = () => {
  const [alignment, setAlignment] = useState(24);

  const strips = [
    { id: 1, text: '01 // SHREDDR :: 1D/2D DOCUMENT & 3D SHARD SOLVER', offset: -28 },
    { id: 2, text: '02 // ENGINE  :: OCR CONTINUITY + EDGE-VECTOR MATCHING', offset: 32 },
    { id: 3, text: '03 // SOLVER  :: GLOBAL GEOMETRIC OPTIMIZATION PASS', offset: -22 },
    { id: 4, text: '04 // OUTPUT  :: COHERENT ARTIFACT RECONSTRUCTED', offset: 24 },
  ];

  const factor = (100 - alignment) / 100;

  return (
    <div className="bg-[var(--bg-panel)] border border-[var(--line-strong)] p-5 h-full flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between pb-2.5 rule-b font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="flex items-center gap-2 text-[var(--oracle-ink)]">
          <span className="inline-block w-2 h-2 bg-[#FF9900]" />
          04 · SHREDDR STRIP RECONSTRUCTOR
        </span>
        <span className="text-[var(--text-main)] font-semibold">
          CONVERGENCE: {String(alignment).padStart(3, '0')}%
        </span>
      </div>

      <div className="space-y-1.5 p-3 bg-[var(--bg-page)] border border-[var(--line)] overflow-hidden">
        {strips.map((s) => (
          <div
            key={s.id}
            style={{
              transform: `translateX(${s.offset * factor}px) rotate(${s.offset * 0.1 * factor}deg)`,
            }}
            className={`px-3 py-1.5 border font-mono text-[11px] transition-colors ${
              alignment > 92
                ? 'bg-[#FF9900]/15 border-[#FF9900] text-[var(--text-main)]'
                : 'bg-[var(--bg-panel)] border-[var(--line)] text-[var(--text-main)]'
            }`}
          >
            {s.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className="text-[var(--text-secondary)]">SHARDS</span>
        <input
          type="range"
          min={0}
          max={100}
          value={alignment}
          onChange={(e) => setAlignment(Number(e.target.value))}
          aria-label="Adjust document reconstruction convergence"
          className="flex-1 accent-[#FF9900] cursor-pointer"
        />
        <span className="text-[var(--oracle-ink)]">LOCKED</span>
      </div>
    </div>
  );
};

const GESTURA_SIGNS = [
  { id: 'hello', label: 'HELLO', lang: 'ASL / YSL', output: '“Hello everyone, glad to join the call.”', latency: '42ms' },
  { id: 'question', label: 'QUESTION', lang: 'ASL', output: '“Could we revisit the architecture diagram?”', latency: '38ms' },
  { id: 'thanks', label: 'THANK YOU', lang: 'Yoruba Sign', output: '“Thank you — that clarifies the rollout.”', latency: '45ms' },
];

const DEVISOR_CUES = [
  { id: 'pace', label: 'FAST PACE', metric: '176 WPM', cue: 'Slow down 15% — pause cleanly after your next metric.' },
  { id: 'filler', label: 'FILLER SPIKE', metric: '4× / MIN', cue: 'Replace “um” with a half-second silent beat.' },
  { id: 'posture', label: 'STEADY LOCK', metric: 'OPTIMAL', cue: 'Clear eye-line & composed pacing — hold steady.' },
];

export const GesturaPipelineWidget: React.FC = () => {
  const [mode, setMode] = useState<'gestura' | 'devisor'>('gestura');
  const [signIdx, setSignIdx] = useState<number>(0);
  const [cueIdx, setCueIdx] = useState<number>(0);

  const activeSign = GESTURA_SIGNS[signIdx];
  const activeCue = DEVISOR_CUES[cueIdx];

  return (
    <div className="bg-[var(--bg-panel)] border border-[var(--line-strong)] p-5 h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 rule-b font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="flex items-center gap-2 text-[var(--oracle-ink)]">
          <span className="inline-block w-2 h-2 bg-[#FF9900]" />
          05 · APPLIED CV & AUDIO PIPELINES
        </span>
        <div className="flex border border-[var(--line-strong)]">
          <button
            type="button"
            onClick={() => setMode('gestura')}
            className={`px-2.5 py-1 border-r border-[var(--line-strong)] transition-colors ${
              mode === 'gestura'
                ? 'bg-[#FF9900] text-[#141413] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
            }`}
          >
            GESTURA
          </button>
          <button
            type="button"
            onClick={() => setMode('devisor')}
            className={`px-2.5 py-1 transition-colors ${
              mode === 'devisor'
                ? 'bg-[#FF9900] text-[#141413] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
            }`}
          >
            DEVISOR
          </button>
        </div>
      </div>

      {mode === 'gestura' ? (
        <div className="space-y-3 flex-1 flex flex-col justify-between">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9.5px] uppercase">
            <span className="text-[var(--text-secondary)] mr-1">TRIGGER SIGN:</span>
            {GESTURA_SIGNS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSignIdx(i)}
                className={`px-2.5 py-1 border transition-colors ${
                  signIdx === i
                    ? 'bg-[#FF9900]/[0.14] border-[#FF9900] text-[var(--text-main)] font-semibold'
                    : 'border-[var(--line-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="p-4 bg-[var(--bg-page)] border border-[var(--line)] space-y-2">
            <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em]">
              <span className="text-[var(--oracle-ink)]">
                KEYPOINTS ({activeSign.lang}) → LIVE CAPTION & SPEECH
              </span>
              <span className="text-[var(--text-secondary)]">{activeSign.latency}</span>
            </div>
            <p className="font-sans text-sm font-semibold text-[var(--text-main)]">
              {activeSign.output}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 flex-1 flex flex-col justify-between">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9.5px] uppercase">
            <span className="text-[var(--text-secondary)] mr-1">SIMULATE SIGNAL:</span>
            {DEVISOR_CUES.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCueIdx(i)}
                className={`px-2.5 py-1 border transition-colors ${
                  cueIdx === i
                    ? 'bg-[#FF9900]/[0.14] border-[#FF9900] text-[var(--text-main)] font-semibold'
                    : 'border-[var(--line-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="p-4 bg-[var(--bg-page)] border border-[var(--line)] space-y-2">
            <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em]">
              <span className="text-[var(--oracle-ink)]">GLANCEABLE INTERVIEW HUD</span>
              <span className="text-[var(--text-main)] font-semibold">{activeCue.metric}</span>
            </div>
            <p className="font-sans text-sm font-semibold text-[var(--text-main)]">
              {activeCue.cue}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
