import React from 'react';

interface SystemSpecimenPlateProps {
  projectId: string;
  title: string;
  category: string;
  number: string;
  compact?: boolean;
}

/**
 * Bespoke architectural / engineering schematic specimen plates for software, AI,
 * and leadership systems that do not use static marketing photography.
 */
export const SystemSpecimenPlate: React.FC<SystemSpecimenPlateProps> = ({
  projectId,
  title,
  category,
  number,
  compact = false,
}) => {
  return (
    <div
      className={`relative w-full bg-[#161614] text-[#EAE6DD] border border-[var(--line)] overflow-hidden flex flex-col justify-between p-4 select-none ${
        compact ? 'h-[240px]' : 'aspect-[16/10]'
      }`}
    >
      {/* Subtle architectural drafting grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(234,230,221,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,230,221,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top Specimen Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.15em]">
        <span className="text-[#FF9900]">SPECIMEN {number}</span>
        <span className="text-[#989387] truncate max-w-[68%] text-right">{category}</span>
      </div>

      {/* Center Unique Vector Schematic per Project */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-2">
        {projectId === 'minion-ai' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            {/* Local-first desktop telemetry -> Sprint Clustering -> Offline Ollama */}
            <rect x="14" y="16" width="70" height="32" stroke="#EAE6DD" strokeOpacity="0.6" />
            <rect x="105" y="16" width="70" height="32" stroke="#FF9900" strokeWidth="1.3" fill="#FF9900" fillOpacity="0.1" />
            <rect x="196" y="16" width="70" height="32" stroke="#EAE6DD" strokeOpacity="0.6" />
            <line x1="84" y1="32" x2="105" y2="32" stroke="#FF9900" strokeWidth="1.2" />
            <line x1="175" y1="32" x2="196" y2="32" stroke="#FF9900" strokeWidth="1.2" />
            <text x="49" y="35" textAnchor="middle" fill="#EAE6DD" fontSize="7.5" fontFamily="Fragment Mono, monospace">WATCHER</text>
            <text x="140" y="35" textAnchor="middle" fill="#FF9900" fontSize="7.5" fontFamily="Fragment Mono, monospace">SQLITE WAL</text>
            <text x="231" y="35" textAnchor="middle" fill="#EAE6DD" fontSize="7.5" fontFamily="Fragment Mono, monospace">OLLAMA</text>
            {/* Cognitive sprint blocks along bottom timeline */}
            <line x1="14" y1="78" x2="266" y2="78" stroke="#EAE6DD" strokeOpacity="0.25" />
            <rect x="22" y="68" width="46" height="10" fill="#EAE6DD" fillOpacity="0.25" stroke="#EAE6DD" strokeOpacity="0.5" />
            <rect x="78" y="64" width="78" height="14" fill="#FF9900" fillOpacity="0.22" stroke="#FF9900" />
            <rect x="166" y="68" width="38" height="10" fill="#EAE6DD" fillOpacity="0.25" stroke="#EAE6DD" strokeOpacity="0.5" />
            <rect x="214" y="65" width="42" height="13" fill="#FF9900" fillOpacity="0.16" stroke="#FF9900" strokeOpacity="0.8" />
            <text x="140" y="96" textAnchor="middle" fill="#989387" fontSize="7" fontFamily="Fragment Mono, monospace">100% OFFLINE · WIN .EXE &amp; MAC .DMG</text>
          </svg>
        )}

        {projectId === 'auraui' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            <rect x="20" y="14" width="240" height="82" stroke="#EAE6DD" strokeOpacity="0.22" strokeDasharray="3 3" />
            <line x1="140" y1="6" x2="140" y2="104" stroke="#FF9900" strokeOpacity="0.35" />
            <line x1="12" y1="55" x2="268" y2="55" stroke="#FF9900" strokeOpacity="0.35" />
            {/* 21-point hand landmark skeleton schematic */}
            <polyline points="140,86 122,62 112,38 106,24" stroke="#EAE6DD" strokeWidth="1.2" />
            <polyline points="140,86 135,56 134,30 133,16" stroke="#FF9900" strokeWidth="1.5" />
            <polyline points="140,86 150,58 156,34 160,20" stroke="#EAE6DD" strokeWidth="1.2" />
            <polyline points="140,86 164,66 176,46 184,34" stroke="#EAE6DD" strokeWidth="1.2" />
            <polyline points="140,86 114,76 96,64" stroke="#FF9900" strokeWidth="1.3" />
            {[
              [140, 86],
              [122, 62],
              [112, 38],
              [135, 56],
              [133, 16],
              [150, 58],
              [160, 20],
              [164, 66],
              [184, 34],
              [96, 64],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={i === 4 || i === 9 ? 3.5 : 2.2} fill={i === 4 || i === 9 ? '#FF9900' : '#EAE6DD'} />
            ))}
            <rect x="125" y="8" width="16" height="16" stroke="#FF9900" strokeWidth="1" />
          </svg>
        )}

        {projectId === 'vestitude' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            <rect x="14" y="18" width="68" height="32" stroke="#FF9900" strokeWidth="1.2" fill="#FF9900" fillOpacity="0.08" />
            <rect x="106" y="18" width="68" height="32" stroke="#EAE6DD" strokeOpacity="0.6" />
            <rect x="198" y="18" width="68" height="32" stroke="#EAE6DD" strokeOpacity="0.6" />
            <rect x="60" y="68" width="160" height="26" stroke="#EAE6DD" strokeOpacity="0.35" strokeDasharray="3 3" />
            <line x1="82" y1="34" x2="106" y2="34" stroke="#FF9900" strokeWidth="1.2" />
            <line x1="174" y1="34" x2="198" y2="34" stroke="#EAE6DD" strokeOpacity="0.5" />
            <line x1="140" y1="50" x2="140" y2="68" stroke="#FF9900" strokeWidth="1.2" />
            <text x="48" y="37" textAnchor="middle" fill="#FF9900" fontSize="8" fontFamily="Fragment Mono, monospace">LEAD CRM</text>
            <text x="140" y="37" textAnchor="middle" fill="#EAE6DD" fontSize="8" fontFamily="Fragment Mono, monospace">OUTREACH</text>
            <text x="232" y="37" textAnchor="middle" fill="#EAE6DD" fontSize="8" fontFamily="Fragment Mono, monospace">ERP/FIN</text>
            <text x="140" y="84" textAnchor="middle" fill="#989387" fontSize="7.5" fontFamily="Fragment Mono, monospace">PRDs & GOVERNANCE LAYER</text>
          </svg>
        )}

        {projectId === 'shreddr' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            {[
              { x: 26, y: 18, w: 205, accent: false },
              { x: 48, y: 38, w: 205, accent: true },
              { x: 20, y: 58, w: 205, accent: false },
              { x: 42, y: 78, w: 205, accent: true },
            ].map((bar, idx) => (
              <g key={idx}>
                <rect
                  x={bar.x}
                  y={bar.y}
                  width={bar.w}
                  height="13"
                  stroke={bar.accent ? '#FF9900' : '#EAE6DD'}
                  strokeOpacity={bar.accent ? 0.9 : 0.4}
                  fill={bar.accent ? '#FF9900' : 'none'}
                  fillOpacity={bar.accent ? 0.12 : 0}
                />
                <line
                  x1={bar.x + 8}
                  y1={bar.y + 6.5}
                  x2={bar.x + bar.w - 30}
                  y2={bar.y + 6.5}
                  stroke={bar.accent ? '#FF9900' : '#EAE6DD'}
                  strokeOpacity="0.45"
                  strokeDasharray="10 4 4 4"
                />
              </g>
            ))}
          </svg>
        )}

        {projectId === 'gestura-devisor' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            {/* Audio prosody + visual keypoint wave */}
            <path
              d="M16 55 Q 40 20, 64 55 T 112 55 T 160 55 T 208 55 T 264 55"
              stroke="#FF9900"
              strokeWidth="1.5"
            />
            <path
              d="M16 55 Q 40 85, 64 55 T 112 55 T 160 55 T 208 55 T 264 55"
              stroke="#EAE6DD"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            {[64, 112, 160, 208].map((x, idx) => (
              <g key={idx}>
                <line x1={x} y1="16" x2={x} y2="94" stroke="#EAE6DD" strokeOpacity="0.16" />
                <rect x={x - 3} y="52" width="6" height="6" fill={idx % 2 === 0 ? '#FF9900' : '#EAE6DD'} />
              </g>
            ))}
          </svg>
        )}

        {projectId === 'gdg-ui-techquest' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            <circle cx="140" cy="55" r="38" stroke="#EAE6DD" strokeOpacity="0.2" strokeDasharray="3 3" />
            <circle cx="140" cy="55" r="20" stroke="#FF9900" strokeWidth="1.2" />
            {[
              [70, 30],
              [210, 30],
              [60, 78],
              [220, 78],
              [140, 14],
              [140, 96],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="140" y1="55" x2={x} y2={y} stroke="#EAE6DD" strokeOpacity="0.28" />
                <circle cx={x} cy={y} r="3.5" fill={i < 2 ? '#FF9900' : '#EAE6DD'} />
              </g>
            ))}
            <circle cx="140" cy="55" r="5" fill="#FF9900" />
          </svg>
        )}

        {projectId === 'kapoww-tactico' && (
          <svg viewBox="0 0 280 110" className="w-full h-full max-h-24" fill="none">
            {/* Tactical football pitch + formation vector overlay */}
            <rect x="24" y="14" width="232" height="82" stroke="#EAE6DD" strokeOpacity="0.35" />
            <line x1="140" y1="14" x2="140" y2="96" stroke="#EAE6DD" strokeOpacity="0.28" />
            <circle cx="140" cy="55" r="18" stroke="#EAE6DD" strokeOpacity="0.28" />
            <polyline points="68,76 112,42 168,52 214,30" stroke="#FF9900" strokeWidth="1.4" strokeDasharray="4 3" />
            {[
              [68, 76],
              [112, 42],
              [168, 52],
              [214, 30],
              [106, 74],
              [176, 78],
            ].map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="4" fill={idx < 4 ? '#FF9900' : '#EAE6DD'} />
            ))}
          </svg>
        )}
      </div>

      {/* Bottom Title Lockup */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-2 border-t border-[#EAE6DD]/15">
        <div className="font-display text-3xl font-black uppercase leading-none tracking-tight text-[#EAE6DD]">
          {title}
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#989387] shrink-0">
          @DE-ORACLE
        </span>
      </div>
    </div>
  );
};
