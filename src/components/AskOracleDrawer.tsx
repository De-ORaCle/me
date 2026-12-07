import React, { useState } from 'react';
import { OracleMark } from './OracleMark';
import type { MarkVariant } from '../data/portfolioData';

interface Message {
  role: 'oracle' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'Why hire Bukola as a Design Engineer?',
  'Tell me about his AI & Computer Vision systems',
  'How did Electpoll reach 100+ elections & win HiiL?',
  'What does he do as CTO at Vestitude?',
  'Explain the “Soldier, Poet, King” triad',
];

function generateGroundedOracleReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('design engineer') || q.includes('hire') || q.includes('hat')) {
    return `Bukola operates across the full product spectrum so nothing gets lost between Figma and production. As a Design Engineer (BSc Mathematics, University of Ibadan), he leads user research and design systems (Poet), architects full-stack and computer-vision pipelines in React/Next.js/Python (Soldier), and ships with CTO-level operational rigor and documentation (King).`;
  }
  if (
    q.includes('ai') ||
    q.includes('vision') ||
    q.includes('auraui') ||
    q.includes('gestura') ||
    q.includes('shreddr') ||
    q.includes('devisor')
  ) {
    return `Bukola has architected four flagship AI & Computer Vision systems:\n• AuraUI: Spatial hand-tracking desktop control & holographic HUD recorder using Python, MediaPipe & OpenCV.\n• ShreDDR: Algorithmic reconstruction of shredded 1D/2D documents and 3D shards via OCR & edge-matching.\n• Gestura: Real-time sign-language-to-text/speech workflow for video calls.\n• Devisor: Real-time AI interview copilot tracking vocal cues and gesture triggers.`;
  }
  if (
    q.includes('electpoll') ||
    q.includes('hiil') ||
    q.includes('hackathon') ||
    q.includes('election')
  ) {
    return `Bukola founded Electpoll (electpoll.com) in 2023 to fix electoral inefficiencies in Nigeria. Since launch, Electpoll has powered 100+ elections, winning the €1,000 Grand Prize at the HiiL User-Friendly Justice Hackathon in Lagos and 3rd Place at the UIRESDEV Hackathon — part of Bukola’s 90%+ career hackathon win rate.`;
  }
  if (q.includes('cto') || q.includes('vestitude') || q.includes('lead')) {
    return `As Chief Technology Officer at Vestitude Partners Ltd (Apr 2026 – Present), Bukola designed and engineered the company’s internal lead management CRM, automated outreach tracking, and internal asset/payroll/finance modules — backed by comprehensive PRDs and staff guides.`;
  }
  if (
    q.includes('soldier') ||
    q.includes('poet') ||
    q.includes('king') ||
    q.includes('triad') ||
    q.includes('substack')
  ) {
    return `“Soldier, Poet, King” comes from Bukola’s Letters from an Oracle Substack:\n• Soldier = The builder & AI/full-stack engineer (The Ship).\n• Poet = The human-centered product designer & philosophical essayist (Orion’s Sky).\n• King = The CTO, founder & community architect who led 1,000+ students at GDG UI (The Oracle’s Village).`;
  }

  return `From the Oracle’s grounded dossier: Bukola Olapade is a Design Engineer, CTO at Vestitude Partners, and Founder of Electpoll (100+ elections, HiiL €1,000 Grand Prize). Select a prompt below or reach him directly at benjaminolapade@gmail.com.`;
}

export const AskOracleDrawer: React.FC<{ markVariant: MarkVariant }> = ({ markVariant }) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'oracle',
      text: 'Greetings. I am the Oracle Dossier — grounded in Bukola’s 3 CVs, case studies, GitHub repositories, and Substack letters. Ask about his work or select a prompt below.',
    },
  ]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const reply = generateGroundedOracleReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'oracle', text: reply },
    ]);
    setInput('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full backdrop-blur-xl bg-[var(--bg-elevated)] border border-[#FF9900]/60 px-5 py-2.5 text-xs font-medium text-[var(--text-main)] shadow-xl hover:bg-[#FF9900] hover:text-black transition-all"
      >
        <span className="w-2 h-2 rounded-full bg-[#FF9900] star-beacon" />
        <span>{open ? 'Close Oracle' : 'Ask the Oracle'}</span>
      </button>

      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-[92vw] max-w-md rounded-2xl backdrop-blur-2xl bg-[var(--bg-page)]/95 border border-[var(--line-strong)] shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          <div className="px-5 py-3.5 bg-[var(--bg-elevated)] hairline-b flex items-center justify-between">
            <div className="flex items-center gap-3 text-[var(--text-main)]">
              <OracleMark size={26} />
              <div>
                <div className="font-serif text-lg text-[var(--text-main)] leading-none">
                  Ask the Oracle
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] mt-0.5">
                  Interactive Dossier Demo · Grounded in CVs & Repos
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-main)] px-2 py-1"
            >
              Close
            </button>
          </div>

          <div className="p-5 space-y-3 overflow-y-auto flex-1 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-3.5 whitespace-pre-line leading-relaxed ${
                  m.role === 'oracle'
                    ? 'bg-[var(--bg-subtle)] border border-[var(--line)] text-[var(--text-main)]'
                    : 'bg-[#FF9900] text-black font-medium ml-8'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="px-4 py-2.5 hairline-t bg-[var(--bg-page)] flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendQuestion(qp)}
                className="shrink-0 text-[11px] px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--line)] hover:border-[#FF9900] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-3 bg-[var(--bg-elevated)] hairline-t flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Bukola’s work..."
              className="flex-1 rounded-full bg-[var(--bg-page)] border border-[var(--line-strong)] px-4 py-2 text-xs text-[var(--text-main)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[#FF9900]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-[#FF9900] text-black text-xs font-semibold hover:bg-[#FFD49A] transition-colors"
            >
              Ask
            </button>
          </form>
        </div>
      )}
    </>
  );
};
