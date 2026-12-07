import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LENSES, PROJECTS, type LensId } from '../data/portfolioData';
import { OracleMark } from './OracleMark';

interface OracleCommandDeckProps {
  open: boolean;
  onClose: () => void;
  activeLens: LensId;
  onSelectLens: (lens: LensId) => void;
  onToggleTheme: () => void;
  onToggleXray: () => void;
  isLightMode: boolean;
  xrayMode: boolean;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta?: string;
  shortcut?: string;
  action: () => void;
}

interface QueryEntry {
  role: 'oracle' | 'user';
  text: string;
}

const QUICK_QUESTIONS = [
  'Why hire Bukola as a Design Engineer?',
  'AI & Computer Vision builds',
  'Electpoll & hackathon record',
  'CTO work at Vestitude',
  'What is Soldier, Poet, King?',
];

function resolveOracleQuery(input: string): string {
  const q = input.toLowerCase();

  if (
    q.includes('soldier') ||
    q.includes('poet') ||
    q.includes('king') ||
    q.includes('triad') ||
    q.includes('orion')
  ) {
    return `“Soldier, Poet, King” comes from Bukola’s Substack essay of the same name:\n• Soldier (Alnitak) — Builder, AI & full-stack engineer → The Ship.\n• Poet (Alnilam) — Product designer & essayist → Orion’s Sky.\n• King (Mintaka) — CTO, founder & GDG UI Lead (1,000+ students) → The Oracle’s Village.`;
  }
  if (
    q.includes('ai') ||
    q.includes('vision') ||
    q.includes('minion') ||
    q.includes('auraui') ||
    q.includes('gestura') ||
    q.includes('shreddr') ||
    q.includes('devisor')
  ) {
    return `Selected AI & computer-vision builds:\n• Minion AI — 100% offline desktop focus & work-journaling app (Python, SQLite WAL, local Ollama, Win/Mac installers).\n• AuraUI — Spatial hand-tracking desktop control & HUD recorder (Python, MediaPipe, OpenCV).\n• ShreDDR — 1D/2D/3D shredded artifact reconstruction via OCR & edge-matching.\n• Gestura & Devisor — Sign-language-to-speech pipeline & real-time interview copilot.`;
  }
  if (
    q.includes('electpoll') ||
    q.includes('hiil') ||
    q.includes('hackathon') ||
    q.includes('election')
  ) {
    return `Bukola founded Electpoll (electpoll.com) in 2023. It has conducted 100+ live elections across Nigeria and won 1st Place (€1,000 Grand Prize) at the HiiL User-Friendly Justice Hackathon in Lagos plus 3rd Place at UIRESDEV — part of his 90%+ career hackathon win rate.`;
  }
  if (q.includes('cto') || q.includes('vestitude') || /\blead(er|ership)?\b/.test(q)) {
    return `As CTO at Vestitude Partners Ltd (Apr 2026–Present), Bukola designed and engineered the internal lead management CRM, automated outreach tracking, and asset/payroll/finance modules — backed by full PRDs and staff playbooks.`;
  }
  if (q.includes('design engineer') || q.includes('hire') || /\bhats?\b/.test(q)) {
    return `Bukola bridges product design and production engineering so nothing gets lost in handoff. Trained in Mathematics (University of Ibadan), he leads user research and Figma systems (Poet), builds Python/TypeScript/CV pipelines (Soldier), and operates with CTO-level architecture rigor (King).`;
  }

  return `Bukola Olapade is a Design Engineer, CTO at Vestitude Partners, and Founder of Electpoll (100+ elections). Pick a topic below or email him directly at benjaminolapade@gmail.com.`;
}

export const OracleCommandDeck: React.FC<OracleCommandDeckProps> = ({
  open,
  onClose,
  activeLens,
  onSelectLens,
  onToggleTheme,
  onToggleXray,
  isLightMode,
  xrayMode,
}) => {
  const [tab, setTab] = useState<'index' | 'ask'>('index');
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [queryInput, setQueryInput] = useState('');
  const [logs, setLogs] = useState<QueryEntry[]>([
    {
      role: 'oracle',
      text: 'Ask about Bukola’s work, Electpoll, Vestitude, Minion AI, or the Soldier · Poet · King triad.',
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const logsEndRef = useRef<HTMLDivElement | null>(null);

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'mode-all',
        group: 'Modes',
        label: 'Master Ledger',
        meta: 'All 13 projects',
        shortcut: '00',
        action: () => {
          onSelectLens('all');
          onClose();
        },
      },
      {
        id: 'mode-soldier',
        group: 'Modes',
        label: 'Soldier — Engineering Lab',
        meta: 'AI, vision & live sandboxes',
        shortcut: '01',
        action: () => {
          onSelectLens('soldier');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'mode-poet',
        group: 'Modes',
        label: 'Poet — Broadsheet & Letters',
        meta: 'Product UX & essays',
        shortcut: '02',
        action: () => {
          onSelectLens('poet');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'mode-king',
        group: 'Modes',
        label: 'King — Executive Dossier',
        meta: 'CTO, Founder & GDG UI',
        shortcut: '03',
        action: () => {
          onSelectLens('king');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'ctrl-theme',
        group: 'Controls',
        label: isLightMode ? 'Switch to Night Mode' : 'Switch to Day Mode',
        meta: isLightMode ? 'Observatory Charcoal' : 'Drafting Newsprint',
        shortcut: isLightMode ? '☾' : '☀',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'ctrl-xray',
        group: 'Controls',
        label: xrayMode ? 'Hide Drafting Grid' : 'Show Drafting Grid',
        meta: '12-column blueprint overlay',
        shortcut: 'ESC',
        action: () => {
          onToggleXray();
          onClose();
        },
      },
      {
        id: 'nav-cv',
        group: 'Navigate',
        label: `Download ${LENSES[activeLens].cvLabel}`,
        meta: 'PDF Resume',
        shortcut: '↓',
        action: () => {
          const a = document.createElement('a');
          a.href = LENSES[activeLens].cvUrl;
          a.download = '';
          a.click();
          onClose();
        },
      },
      {
        id: 'nav-letters',
        group: 'Navigate',
        label: 'Letters from an Oracle',
        meta: 'Substack essays',
        shortcut: '03',
        action: () => {
          document.getElementById('letters')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-mail',
        group: 'Navigate',
        label: 'Email Bukola',
        meta: 'benjaminolapade@gmail.com',
        shortcut: '↗',
        action: () => {
          window.location.href = 'mailto:benjaminolapade@gmail.com';
        },
      },
      ...PROJECTS.slice(0, 5).map((p) => ({
        id: `proj-${p.id}`,
        group: 'Featured Work',
        label: p.title,
        meta: p.category,
        shortcut: p.year,
        action: () => {
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      })),
    ],
    [activeLens, isLightMode, xrayMode, onSelectLens, onToggleTheme, onToggleXray, onClose]
  );

  const filteredCommands = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        (c.meta && c.meta.toLowerCase().includes(q)) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, search]);

  // Group filtered commands cleanly so each category header renders once
  const groupedCommands = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIdx: number }[]>();
    filteredCommands.forEach((item, flatIdx) => {
      const list = map.get(item.group) || [];
      list.push({ item, flatIdx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filteredCommands]);

  useEffect(() => {
    setActiveIndex(0);
  }, [search, open, tab]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setSearch('');
    }
  }, [open, tab]);

  // Keyboard navigation (ArrowUp / ArrowDown / Enter) inside the palette
  useEffect(() => {
    if (!open || tab !== 'index') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filteredCommands.length ? (i + 1) % filteredCommands.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filteredCommands.length ? (i - 1 + filteredCommands.length) % filteredCommands.length : 0
        );
      } else if (e.key === 'Enter' && filteredCommands[activeIndex]) {
        e.preventDefault();
        filteredCommands[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, tab, filteredCommands, activeIndex]);

  useEffect(() => {
    if (tab === 'ask') {
      logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, tab]);

  if (!open) return null;

  const runQuery = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setLogs((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'oracle', text: resolveOracleQuery(clean) },
    ]);
    setQueryInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141413]/55 backdrop-blur-[2px] flex items-start justify-center pt-[11vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[var(--bg-panel)] text-[var(--text-main)] border border-[var(--line-strong)] shadow-[0_24px_64px_rgba(0,0,0,0.28)] overflow-hidden flex flex-col max-h-[74vh]"
      >
        {/* Clean Integrated Top Bar (Matches Homepage Editorial Paper Aesthetic) */}
        <div className="px-4 py-3.5 rule-b flex items-center justify-between gap-3 bg-[var(--bg-page)]">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <OracleMark lens={activeLens} size={18} />
            {tab === 'index' ? (
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or jump to a project..."
                className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder-[var(--text-secondary)] focus:outline-none font-sans"
              />
            ) : (
              <span className="font-sans text-sm font-semibold text-[var(--text-main)]">
                Ask about Bukola
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] shrink-0">
            <button
              type="button"
              onClick={() => setTab('index')}
              className={`pb-0.5 border-b transition-colors ${
                tab === 'index'
                  ? 'border-[#FF9900] text-[var(--text-main)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              Index
            </button>
            <button
              type="button"
              onClick={() => setTab('ask')}
              className={`pb-0.5 border-b transition-colors ${
                tab === 'ask'
                  ? 'border-[#FF9900] text-[var(--text-main)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              Ask
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-1 px-1.5 py-0.5 border border-[var(--line-strong)] text-[9px] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
              aria-label="Close"
            >
              ESC
            </button>
          </div>
        </div>

        {tab === 'index' ? (
          <div className="overflow-y-auto py-2">
            {groupedCommands.map(([groupName, entries]) => (
              <div key={groupName} className="mb-1.5 last:mb-0">
                <div className="px-4 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  {groupName}
                </div>

                <div>
                  {entries.map(({ item, flatIdx }) => {
                    const isHighlighted = flatIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(flatIdx)}
                        onClick={item.action}
                        className={`relative w-full text-left px-4 py-2.5 flex items-center justify-between gap-4 transition-all duration-300 ease-out overflow-hidden ${
                          isHighlighted
                            ? 'bg-[#FF9900]/[0.1] pl-5 text-[var(--text-main)]'
                            : 'text-[var(--text-main)] hover:bg-[var(--bg-letter-hover)]'
                        }`}
                      >
                        {/* Soft warm-amber wash & left bookmark thread (matching Letters & Peer Notes) */}
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-y-0 left-0 w-[2.5px] bg-[#FF9900] transition-transform duration-300 ease-out origin-top ${
                            isHighlighted ? 'scale-y-100' : 'scale-y-0'
                          }`}
                        />

                        <div className="min-w-0 flex items-baseline gap-2.5">
                          <span
                            className={`text-sm font-medium truncate transition-colors duration-200 ${
                              isHighlighted ? 'text-[var(--oracle-ink)] font-semibold' : ''
                            }`}
                          >
                            {item.label}
                          </span>
                          {item.meta && (
                            <span className="text-xs text-[var(--text-secondary)] truncate hidden sm:inline">
                              {item.meta}
                            </span>
                          )}
                        </div>

                        {item.shortcut && (
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.1em] shrink-0 transition-colors ${
                              isHighlighted
                                ? 'text-[var(--oracle-ink)]'
                                : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {item.shortcut}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {filteredCommands.length === 0 && (
              <div className="px-4 py-10 text-center space-y-2">
                <div className="text-sm text-[var(--text-secondary)]">
                  No command matches “{search}”.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTab('ask');
                    setQueryInput(search);
                  }}
                  className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--oracle-ink)] hover:underline"
                >
                  Ask about “{search}” instead →
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="p-4 space-y-3 overflow-y-auto flex-1 min-h-0 text-xs bg-[var(--bg-page)]">
              {logs.map((entry, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 whitespace-pre-line leading-relaxed ${
                    entry.role === 'oracle'
                      ? 'bg-[var(--bg-panel)] border-l-2 border-[#FF9900] text-[var(--text-main)]'
                      : 'bg-[#FF9900]/[0.14] border border-[#FF9900]/40 text-[var(--text-main)] ml-10 font-medium'
                  }`}
                >
                  {entry.text}
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>

            <div className="shrink-0 px-4 py-2.5 rule-t bg-[var(--bg-panel)] flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => runQuery(q)}
                  className="font-mono text-[9.5px] leading-snug px-2.5 py-1.5 border border-[var(--line-strong)] text-[var(--text-secondary)] hover:bg-[#FF9900]/[0.11] hover:border-[#FF9900] hover:text-[var(--text-main)] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runQuery(queryInput);
              }}
              className="shrink-0 p-3 rule-t bg-[var(--bg-page)] flex gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Ask about Electpoll, Minion AI, Vestitude..."
                className="flex-1 bg-[var(--bg-panel)] border border-[var(--line-strong)] px-3 py-2 text-xs text-[var(--text-main)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[#FF9900]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:bg-[#FF9900] hover:text-[#141413] font-mono text-[10px] uppercase font-semibold transition-colors"
              >
                Send ↵
              </button>
            </form>
          </>
        )}

        {/* Quiet Footer Hints */}
        <div className="px-4 py-2 rule-t bg-[var(--bg-page)] flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
          <span>{tab === 'index' ? '↑↓ NAVIGATE · ↵ OPEN' : '↵ SEND QUESTION'}</span>
          <span>⌘K / CTRL+K</span>
        </div>
      </div>
    </div>
  );
};
