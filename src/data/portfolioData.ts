export type LensId = 'all' | 'soldier' | 'poet' | 'king';
export type MarkVariant = 'orion' | 'crown' | 'astrolabe';

export interface LensConfig {
  id: LensId;
  starName: string;
  label: string;
  shortLabel: string;
  archetype: string;
  creed: string;
  headlinePrefix: string;
  headlineItalic: string;
  headlineSuffix: string;
  subheadline: string;
  cvUrl: string;
  cvLabel: string;
  realmUrl: string;
  realmName: string;
  realmArt: string;
  accentSecondary: string;
  metrics: { value: string; label: string; detail: string }[];
}

export interface ProjectGallerySlide {
  src: string;
  caption?: string;
  objectPosition?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  lenses: LensId[];
  featuredOrder: number;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  stack: string[];
  image?: string;
  gallery?: ProjectGallerySlide[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudyUrl?: string;
  interactiveWidget?:
    | 'electpoll-ballot'
    | 'auraui-gesture'
    | 'vestitude-crm'
    | 'shreddr-unshred'
    | 'gestura-pipeline';
  badge?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  lenses: LensId[];
  nda?: boolean;
  highlights: string[];
}

export interface EssayItem {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  url: string;
  featuredFormal: boolean;
  constellation: 'Systems & Power' | 'Belief & Rebellion' | 'Mind & Paradox' | 'Identity & Myth';
  pullQuote: string;
  starCoords: [number, number];
}

export const LENSES: Record<LensId, LensConfig> = {
  all: {
    id: 'all',
    starName: 'Soldier · Poet · King',
    label: 'All Three Stars',
    shortLabel: 'All',
    archetype: 'Design Engineer · Soldier, Poet, King',
    creed: 'Marching forward with purpose, reflecting poetically, and aspiring to be the king of my narrative.',
    headlinePrefix: 'Soldier, Poet, King —',
    headlineItalic: 'designing & engineering',
    headlineSuffix: 'systems that ship.',
    subheadline:
      'CTO at Vestitude Partners, Founder of Electpoll (100+ elections), and writer of Letters from an Oracle. Trained in Mathematics at the University of Ibadan.',
    cvUrl: '/cvs/Bukola-Olapade-Design-Engineer-Resume.pdf',
    cvLabel: 'Design Engineer CV',
    realmUrl: '/realms',
    realmName: 'After Hours',
    realmArt: '/images/redesign/realm-poet-sky.jpg',
    accentSecondary: '#FF9900',
    metrics: [
      { value: '100+', label: 'Elections Conducted', detail: 'Founded & scaled Electpoll across campuses and organizations' },
      { value: '1st', label: 'HiiL Justice Hackathon', detail: '€1,000 Grand Prize Winner (Lagos) · 90%+ hackathon win rate' },
      { value: '1,000+', label: 'Students Empowered', detail: '16+ events & TechQuest (250+ attendees) as GDG UI Lead' },
      { value: 'CTO', label: 'Vestitude Partners', detail: 'Architecting internal CRM, outreach automation & ERP systems' },
    ],
  },
  soldier: {
    id: 'soldier',
    starName: 'Alnitak · Star I',
    label: 'The Soldier (Build)',
    shortLabel: 'Soldier',
    archetype: 'AI Automations & Full-Stack Engineer',
    creed: 'I notice problems around me, whether technical or not, and don’t rest till I have the solutions.',
    headlinePrefix: 'The Soldier',
    headlineItalic: 'engineers & automates',
    headlineSuffix: 'until it ships.',
    subheadline:
      'Spatial hand-tracking interfaces (AuraUI), 1D/2D/3D document reconstruction (ShreDDR), sign-language AI pipelines (Gestura), and real-time multiplayer systems (Kapoww).',
    cvUrl: '/cvs/Bukola-Olapade-AI-Automations-Engineer-Resume.pdf',
    cvLabel: 'AI Automations CV',
    realmUrl: '/realms?world=soldier',
    realmName: 'The Ship',
    realmArt: '/images/redesign/realm-soldier-ship.jpg',
    accentSecondary: '#10B981',
    metrics: [
      { value: '90%+', label: 'Hackathon Win Rate', detail: 'HiiL Justice #1 (€1,000) · UIRESDEV #3' },
      { value: '4', label: 'AI & Vision Engines', detail: 'AuraUI, ShreDDR, Gestura & Devisor' },
      { value: '30+', label: 'Original Codebases', detail: 'Python, TypeScript, React/Next.js, MediaPipe, OpenCV' },
      { value: 'BSc', label: 'Mathematics (UI)', detail: 'Numerical analysis, linear algebra & optimization' },
    ],
  },
  poet: {
    id: 'poet',
    starName: 'Alnilam · Star II',
    label: 'The Poet (Design & Write)',
    shortLabel: 'Poet',
    archetype: 'Product Designer & Essayist ("The Oracle")',
    creed: 'Peek into the mind of an angel, peek into the mind of a monster; welcome to the in-between.',
    headlinePrefix: 'The Poet makes',
    headlineItalic: 'complex systems',
    headlineSuffix: 'feel inevitable.',
    subheadline:
      'Human-centered product design across civic tech, e-commerce, accessibility, and agrotech — alongside 19 essays on Letters from an Oracle.',
    cvUrl: '/cvs/Bukola-Olapade-Product-Designer-Resume.pdf',
    cvLabel: 'Product Designer CV',
    realmUrl: '/realms?world=poet',
    realmName: 'Orion’s Sky',
    realmArt: '/images/redesign/realm-poet-sky.jpg',
    accentSecondary: '#818CF8',
    metrics: [
      { value: '19', label: 'Published Letters', detail: 'Essays on systems, belief, psychology & Nigerian society' },
      { value: '100+', label: 'Elections Designed For', detail: 'Zero-friction voter UX on Electpoll' },
      { value: '5+', label: 'Industries Shipped', detail: 'Civic tech, fintech, agrotech, medtech & e-commerce' },
      { value: 'UX', label: 'Google Certified', detail: 'End-to-end research, wireframing, Figma systems & code' },
    ],
  },
  king: {
    id: 'king',
    starName: 'Mintaka · Star III',
    label: 'The King (Lead)',
    shortLabel: 'King',
    archetype: 'CTO, Founder & Community Architect',
    creed: 'Even if you’re the most powerful person in the world, you’re still here to serve.',
    headlinePrefix: 'The King turns',
    headlineItalic: 'teams & vision',
    headlineSuffix: 'into institutions.',
    subheadline:
      'Chief Technology Officer at Vestitude Partners, Founder of Electpoll, and former Google Developer Groups Lead at the University of Ibadan.',
    cvUrl: '/cvs/Bukola-Olapade-Design-Engineer-Resume.pdf',
    cvLabel: 'Executive / CTO CV',
    realmUrl: '/realms?world=king',
    realmName: 'The Oracle’s Village',
    realmArt: '/images/redesign/realm-king-village.jpg',
    accentSecondary: '#EF4444',
    metrics: [
      { value: 'CTO', label: 'Vestitude Partners', detail: 'Lead CRM, outreach automation, payroll & PRDs' },
      { value: '100+', label: 'Elections as Founder', detail: 'Built Electpoll from campus research to national recognition' },
      { value: '1,000+', label: 'Students Mentored', detail: '16+ events & 300+ new members onboarded at GDG UI' },
      { value: '250+', label: 'TechQuest Summit', detail: 'Largest event in GDSC UI history with 8 industry experts' },
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'electpoll',
    number: '01',
    title: 'Electpoll',
    subtitle: 'Digital Voting & Electoral Integrity Platform',
    year: '2023—26',
    category: 'Founder · Civic Tech',
    lenses: ['all', 'king', 'poet', 'soldier'],
    featuredOrder: 1,
    badge: 'HiiL Justice Grand Prize (€1,000) · 100+ Elections',
    summary:
      'Founded, researched, designed, and engineered a digital voting platform that has conducted over 100 elections across institutions and associations in Nigeria.',
    problem:
      'Organizational and campus elections suffered from voter apathy, manual ballot tampering, long queues, and opaque tallying.',
    solution:
      'Led deep user research and built a streamlined, mobile-first voting product with verified accreditation and real-time audit visibility.',
    impact: [
      'Conducted 100+ live elections across institutions and associations',
      '1st Place Grand Prize (€1,000) at the HiiL User-Friendly Justice Hackathon (Lagos)',
      '3rd Place at the UIRESDEV Hackathon',
    ],
    stack: ['Product Research', 'Figma', 'React / Next.js', 'Node.js', 'PostgreSQL'],
    image: '/images/electpoll/hiil-grand-prize.jpg',
    gallery: [
      {
        src: '/images/electpoll/hiil-grand-prize.jpg',
        caption: 'HiiL User-Friendly Justice Hackathon (Lagos) — 1st Place (€1,000)',
        objectPosition: '50% 24%',
      },
      {
        src: '/images/electpoll/hiil-live-pitch.jpg',
        caption: 'Electpoll Live Pitch — HiiL Justice Innovation Hub West Africa',
        objectPosition: '50% 28%',
      },
      {
        src: '/images/electpoll/uiresdev-stage.jpg',
        caption: 'Pitching Electpoll on Stage — UIRESDEV Hackathon, University of Ibadan',
        objectPosition: '48% 40%',
      },
      {
        src: '/images/electpoll/uiresdev-deck.jpg',
        caption: 'Electpoll Admin Overview & Pitch Deck — Trenchard Hall Auditorium',
        objectPosition: '50% 42%',
      },
      {
        src: '/images/electpoll/igangan-live-voting.jpg',
        caption: 'Live Community Election Deployment — NAIS ’23 Polling Desk, Igangan',
        objectPosition: '50% 44%',
      },
    ],
    liveUrl: 'https://www.electpoll.com/',
    caseStudyUrl: 'https://oracle.hashnode.dev/electpoll-case-study',
    interactiveWidget: 'electpoll-ballot',
  },
  {
    id: 'vestitude',
    number: '02',
    title: 'Vestitude Internal Suite',
    subtitle: '5-App Healthcare Financing Ecosystem, Hospital CRM, Finance ERP & Custom CMS',
    year: '2026',
    category: 'CTO · Enterprise Architecture',
    lenses: ['all', 'king', 'soldier'],
    featuredOrder: 2,
    badge: 'Chief Technology Officer · 5 Production Systems',
    summary:
      'Architected Vestitude Partners’ digital ecosystem as CTO: a custom full-stack Hospital Outreach CRM & Analytics OS, a Capital Underwriting / Accounting / Payroll / Asset ERP suite, a WordPress-to-React 19 corporate redesign with native headless CMS, a Medical Equipment Marketplace, and dynamic Campaign & Eligibility platforms.',
    problem:
      'Fragmented spreadsheets, legacy Zoho workflows, and a brittle WordPress site created blind spots across hospital outreach, deal underwriting, finance approvals, and marketing campaigns.',
    solution:
      'Engineered an integrated Node.js/Express + React/Vite + Sequelize multi-portal architecture with strict RBAC, permanent audit trails, tokenized hospital offer links, Paystack PO disbursement hooks, and comprehensive PRDs & staff guides.',
    impact: [
      'Unified 5 production systems (Internal OS, Corporate Portal, Marketplace, Campaign Products & Eligibility App)',
      'Shipped Hospital CRM, Late-Logging Red-Flag analytics, Funding Structuring, Amortisation, Invoicing & Payroll ERP',
      'Migrated corporate flagship off WordPress to React 19 with a zero-redeploy Headless CMS & VPL Design System',
    ],
    stack: ['React 19 / Vite', 'Node.js / Express', 'PostgreSQL / SQLite', 'RBAC & Audit Logs', 'Paystack / CMS'],
    image: '/images/projects/vestitude/main-hero.jpg',
    gallery: [
      {
        src: '/images/projects/vestitude/main-hero.jpg',
        caption: 'Vestitude Partners — React 19 Corporate Flagship & Asset Telemetry',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/vestitude/marketplace-hero.jpg',
        caption: 'Vestitude Marketplace — Medical Equipment Storefront & Hospital Units',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/vestitude/marketplace-catalog.jpg',
        caption: 'Equipment Catalog — Transparent Naira Pricing & 24-Month Lease Plans',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/vestitude/products-ivf.jpg',
        caption: 'Campaign Products Portal — IVF Embryology Turnkey Lease Package',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/vestitude/client-portal.jpg',
        caption: 'Client Transaction Portal — Financing Documentation & Delivery Tracking',
        objectPosition: '50% 0%',
      },
    ],
    liveUrl: 'https://vestitudepartnersltd.com',
    interactiveWidget: 'vestitude-crm',
  },
  {
    id: 'minion-ai',
    number: '03',
    title: 'Minion AI',
    subtitle: 'Offline Desktop Productivity Intelligence & Work-Journaling Companion',
    year: '2026',
    category: 'Local AI · Desktop Engineering',
    lenses: ['all', 'soldier', 'poet'],
    featuredOrder: 3,
    badge: '100% Offline · Ollama · Windows & macOS Installers',
    summary:
      'A privacy-first desktop focus companion built in Python and CustomTkinter that tracks active work episodes at sub-second accuracy, clusters cognitive flow sprints, and answers natural-language work queries via local Ollama LLMs.',
    problem:
      'Cloud productivity trackers invade privacy and dump raw app logs instead of explaining actual focus sprints, deliverables, and daily accomplishments.',
    solution:
      'Engineered an OS-agnostic activity watcher backed by SQLite WAL persistence, a 20–90 min sprint clustering engine, local Ollama (llama3.2:3b) chat with deterministic fallback, and native .exe / .dmg installers wrapped in a playful mascot UI.',
    impact: [
      '100% local-first privacy with SQLite WAL persistence and offline Ollama integration',
      'Packaged as native Windows (.exe / Inno Setup) and macOS (.dmg) desktop releases',
      'Automated sprint clustering, deliverable discovery & instant standup generation',
    ],
    stack: ['Python', 'CustomTkinter', 'SQLite WAL', 'Ollama (Local LLM)', 'PyInstaller / DMG'],
    repoUrl: 'https://github.com/De-ORaCle/Minion-AI',
    liveUrl: 'https://github.com/De-ORaCle/Minion-AI/releases',
  },
  {
    id: 'auraui',
    number: '04',
    title: 'AuraUI',
    subtitle: 'Gesture-Controlled Spatial Desktop & Holographic HUD Recorder',
    year: '2026',
    category: 'Spatial Computing · Computer Vision',
    lenses: ['all', 'soldier'],
    featuredOrder: 4,
    badge: 'Python · MediaPipe · OpenCV',
    summary:
      'A gesture-controlled desktop interface bridging spatial computing and traditional OS environments — complete with a background screen recorder that injects a Jarvis-style holographic HUD into demos.',
    problem:
      'Controlling window navigation and recording demos hands-free requires bridging webcam vision directly into OS windowing and video pipelines.',
    solution:
      'Engineered a real-time computer-vision app in Python using MediaPipe and OpenCV to map 21-point hand landmarks to spatial navigation and HUD-composited video capture.',
    impact: [
      'Touchless desktop navigation and window control via standard webcam',
      'Built-in holographic HUD compositor for technical video recordings',
    ],
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Computer Vision', 'Spatial UI'],
    repoUrl: 'https://github.com/De-ORaCle/AuraUI',
    interactiveWidget: 'auraui-gesture',
  },
  {
    id: 'shreddr',
    number: '05',
    title: 'ShreDDR',
    subtitle: 'Algorithmic Reconstruction of Shredded Documents & 3D Shards',
    year: '2026',
    category: 'Pattern Recognition · OCR',
    lenses: ['all', 'soldier'],
    featuredOrder: 5,
    badge: '1D / 2D / 3D Reconstruction Solver',
    summary:
      'Reconstructs destroyed physical documents (1D/2D fragments) and broken 3D artifacts by treating shards as geometric puzzles solved via algorithmic alignment and global optimization.',
    problem:
      'Reassembling shredded physical records or broken artifacts manually is painstaking and error-prone.',
    solution:
      'Designed pattern-recognition algorithms combining Optical Character Recognition (OCR), edge-matching, and global optimization with human-in-the-loop validation.',
    impact: [
      'Eliminates manual strip assembly via algorithmic edge-matching',
      'Supports 1D/2D paper fragments and 3D shard geometry',
    ],
    stack: ['Python', 'OCR', 'Edge-Matching', 'Global Optimization', 'OpenCV'],
    repoUrl: 'https://github.com/De-ORaCle/ShreDDR',
    interactiveWidget: 'shreddr-unshred',
  },
  {
    id: 'gestura-devisor',
    number: '06',
    title: 'Gestura & Devisor',
    subtitle: 'Sign-Language AI Pipeline & Real-Time Interview Copilot',
    year: '2025—26',
    category: 'Applied AI · Vision & Audio',
    lenses: ['all', 'soldier', 'poet'],
    featuredOrder: 6,
    badge: 'ASL / Yoruba Sign AI + Vocal Telemetry',
    summary:
      'Two human-centered AI systems: Gestura translates sign language (ASL & Yoruba Sign Language) into text and speech for video calls; Devisor analyses gesture triggers and vocal cues for live interview coaching.',
    problem:
      'Video calls still exclude sign-language users, while interviewees rarely receive objective, real-time feedback on non-verbal delivery.',
    solution:
      'Architected low-latency vision and vocal-cue workflows combining MediaPipe, TensorFlow Lite, and LLM pipelines.',
    impact: [
      'Gestura: automated sign-language-to-text/speech workflow for video calls',
      'Devisor: glanceable live interview telemetry from gesture and vocal cues',
    ],
    stack: ['Python', 'MediaPipe', 'TensorFlow Lite', 'OpenCV', 'LLMs'],
    interactiveWidget: 'gestura-pipeline',
  },
  {
    id: 'kapoww-tactico',
    number: '07',
    title: 'Kapoww & Tactico',
    subtitle: 'Real-Time Multiplayer Quiz Engine & AI Football Tactics Board',
    year: '2026',
    category: 'Real-Time Web · Interactive Canvas',
    lenses: ['all', 'soldier', 'king'],
    featuredOrder: 7,
    badge: 'Live Multiplayer + AI Canvas',
    summary:
      'Kapoww is a live multiplayer quiz platform with instant leaderboards; Tactico is an interactive football tactics board with drag-and-drop formations, dynamic player links, and AI tactical analysis.',
    problem:
      'Live events need zero-lag multiplayer state syncing, and football tacticians need intelligent visual boards beyond static diagrams.',
    solution:
      'Engineered real-time state synchronization for Kapoww and an interactive tactical canvas with AI analysis for Tactico.',
    impact: [
      'Kapoww live at kapoww.versionphi.com',
      'Tactico combines Bukola’s love for Liverpool FC / eFootball with TypeScript & AI engineering',
    ],
    stack: ['TypeScript', 'React', 'Real-Time Sync', 'Canvas UI', 'AI Insights'],
    image: '/images/projects/kapoww/kapoww-lobby.jpg',
    gallery: [
      {
        src: '/images/projects/kapoww/kapoww-lobby.jpg',
        caption: 'Kapoww — Live Multiplayer Trivia Showdown & Host Room (kapoww.versionphi.com)',
        objectPosition: '50% 24%',
      },
    ],
    liveUrl: 'https://kapoww.versionphi.com/',
    repoUrl: 'https://github.com/De-ORaCle/Tactico-by-Bukola',
  },
  {
    id: 'martech',
    number: '08',
    title: 'Martech.ng',
    subtitle: 'Online Grocery E-Commerce UX Case Study',
    year: '2024',
    category: 'Product Design · E-Commerce',
    lenses: ['all', 'poet'],
    featuredOrder: 8,
    summary:
      'End-to-end UX case study enabling urban households to quickly and comfortably purchase groceries and daily necessities online.',
    problem:
      'Friction-heavy navigation and checkout flows made everyday online grocery shopping frustrating for busy shoppers.',
    solution:
      'Researched shopper habits and designed intuitive discovery, basket building, and delivery scheduling flows.',
    impact: ['Published end-to-end UX research & interaction case study on Hashnode'],
    stack: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
    image: '/images/projects/martech/martech-home.jpg',
    gallery: [
      {
        src: '/images/projects/martech/martech-home.jpg',
        caption: 'Martech.ng — Online Grocery Storefront & Recommended Catalog',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/martech/martech-search.jpg',
        caption: 'Category Discovery & Basket Quantity Controls',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/martech/martech-orders.jpg',
        caption: 'Order History & Real-Time Delivery Tracking',
        objectPosition: '50% 0%',
      },
    ],
    caseStudyUrl: 'https://oracle.hashnode.dev/martechng-online-grocery-shopping-case-study',
  },
  {
    id: 'booth',
    number: '09',
    title: 'Booth',
    subtitle: 'Human-Centered Gift Shopping UX Case Study',
    year: '2024',
    category: 'Product Design · Consumer UX',
    lenses: ['all', 'poet'],
    featuredOrder: 9,
    summary:
      'A research-led exploration into why people struggle to choose meaningful gifts for loved ones — and a product experience designed to remove decision fatigue.',
    problem:
      'Finding the right gift under time pressure triggers decision fatigue and generic last-minute purchases.',
    solution:
      'Designed guided gift discovery, occasion reminders, and recipient-profiling flows backed by user interviews.',
    impact: ['Full UX research and interaction design case study on Hashnode'],
    stack: ['Figma', 'UX Research', 'Interaction Design', 'Prototyping'],
    image: '/images/projects/booth/booth-home.jpg',
    gallery: [
      {
        src: '/images/projects/booth/booth-home.jpg',
        caption: 'Booth — Guided Gift Discovery Storefront',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/booth/booth-search.jpg',
        caption: 'Advanced Recipient-Profiling Gift Search',
        objectPosition: '50% 0%',
      },
      {
        src: '/images/projects/booth/booth-mockup.jpg',
        caption: 'Booth UX Gift Shopping Case Study — Product Presentation',
        objectPosition: '50% 42%',
      },
    ],
    caseStudyUrl: 'https://oracle.hashnode.dev/booth-ux-gift-shopping-case-study',
  },
  {
    id: 'signscribe',
    number: '10',
    title: 'Signscribe',
    subtitle: 'Inclusive Communication UX for Deaf & Hearing Communities',
    year: '2024',
    category: 'Product Design · Accessibility',
    lenses: ['all', 'poet'],
    featuredOrder: 10,
    summary:
      'A dedicated product design system bridging everyday real-world communication gaps between deaf and hearing people — distinct from the Gestura AI engineering pipeline.',
    problem:
      'Everyday encounters between signing and non-signing individuals often break down due to intimidating or inaccessible tools.',
    solution:
      'Crafted a warm, high-clarity mobile interface and interactive Figma prototype focused on immediate two-way legibility.',
    impact: ['Open interactive mobile design system & prototype in Figma'],
    stack: ['Figma', 'Inclusive Design', 'Accessibility UX', 'Prototyping'],
    image: '/images/projects/signscribe/signscribe-onboarding.jpg',
    gallery: [
      {
        src: '/images/projects/signscribe/signscribe-onboarding.jpg',
        caption: 'Signscribe — Onboarding & Inclusive Home Experience (Figma)',
        objectPosition: '50% 24%',
      },
      {
        src: '/images/projects/signscribe/signscribe-resources.jpg',
        caption: 'Sign Language Learning Resources, Videos & Vocabulary',
        objectPosition: '50% 24%',
      },
      {
        src: '/images/projects/signscribe/signscribe-live.jpg',
        caption: 'Voice & Text to Dynamic ASL Signscribing Flows',
        objectPosition: '50% 24%',
      },
    ],
    caseStudyUrl:
      'https://www.figma.com/design/9dYDBz8V99HeMwTvuZnWQG/Signscribe?node-id=0-1&t=mz39zA8A5kAOnvUL-1',
  },
  {
    id: 'agronub',
    number: '11',
    title: 'Agronub',
    subtitle: 'Retail Agricultural Investment Platform Design',
    year: '2023',
    category: 'Product Design · Agrotech',
    lenses: ['all', 'poet'],
    featuredOrder: 11,
    summary:
      'Opens agricultural investments with transparent projected returns to everyday retail investors through clear risk framing and portfolio tracking.',
    problem:
      'Agricultural investment platforms often alienate everyday investors with opaque financial jargon and cluttered dashboards.',
    solution:
      'Designed an approachable mobile investment journey with transparent farm cycles, return breakdowns, and portfolio clarity.',
    impact: ['Complete interactive Agrotech fintech prototype in Figma'],
    stack: ['Figma', 'Fintech UX', 'Agrotech', 'Design Systems'],
    image: '/images/folio/agronub@2x.jpg',
    caseStudyUrl:
      'https://www.figma.com/design/MkvAG3yEVnzzdMMVn7hAbc/AgroNub?node-id=0-1&t=ezEOkNE5TKIH1SY9-1',
  },
  {
    id: 'flip-oracle',
    number: '12',
    title: 'Flip Oracle',
    subtitle: 'Competitive Logic Card Game with Airtable Leaderboard',
    year: '2023',
    category: 'Frontend Logic · Game Design',
    lenses: ['all', 'soldier', 'poet'],
    featuredOrder: 12,
    summary:
      'A browser card game of strict deterministic logic built with vanilla HTML, CSS, JavaScript, and the Airtable REST API — featuring a live competitive leaderboard.',
    problem:
      'Proving clean state-machine logic and persistent global leaderboards without heavyweight game frameworks.',
    solution:
      'Mapped deterministic rule boards in JavaScript and wired persistent high-score storage via Airtable.',
    impact: ['Live at flip-oracle.netlify.app and featured inside The Ship'],
    stack: ['JavaScript', 'HTML / CSS', 'Airtable API', 'Game Logic'],
    image: '/images/folio/fliporacle@2x.jpg',
    liveUrl: 'http://flip-oracle.netlify.app/',
    repoUrl: 'https://github.com/De-ORaCle/Flip-Oracle---Basic-Web-Game',
  },
  {
    id: 'gdg-ui-techquest',
    number: '13',
    title: 'GDG UI & TechQuest',
    subtitle: 'Campus Technical Ecosystem & Flagship Engineering Summit',
    year: '2022—24',
    category: 'Community Architecture · Leadership',
    lenses: ['all', 'king'],
    featuredOrder: 13,
    badge: '1,000+ Students · 16+ Events · TechQuest',
    summary:
      'Led Google Developer Groups (GDG / GDSC) at the University of Ibadan across two terms — scaling from Product Design Lead to Community Lead and orchestrating the largest tech summit in chapter history.',
    problem:
      'University builders lacked structured mentorship pipelines bridging academic theory with real-world product design and software engineering.',
    solution:
      'Designed multi-week product design study jams, speaker series, and TechQuest — uniting 250+ students directly with 8 industry experts.',
    impact: [
      'Empowered 1,000+ students across 16+ technical workshops and events',
      'Spearheaded TechQuest (250+ attendees, 8 industry experts) & onboarded 300+ members',
    ],
    stack: ['Community Strategy', 'Technical Mentorship', 'Event Operations', 'Design Systems'],
    image: '/images/gdg-ui/techquest-core-team.jpg',
    gallery: [
      {
        src: '/images/gdg-ui/techquest-core-team.jpg',
        caption: 'GDG University of Ibadan & TechQuest Core Organising Team',
        objectPosition: '50% 6%',
      },
      {
        src: '/images/gdg-ui/techquest-organisers.jpg',
        caption: 'TechQuest Co-Organisers & Volunteers — Google Developer Student Clubs, UI',
        objectPosition: '50% 10%',
      },
      {
        src: '/images/gdg-ui/techquest-builders.jpg',
        caption: 'TechQuest Summit — Builders & Mentors Collaborating Live',
        objectPosition: '50% 34%',
      },
      {
        src: '/images/gdg-ui/techquest-live-track.jpg',
        caption: 'Hands-On Technical Track — TechQuest at University of Ibadan',
        objectPosition: '50% 28%',
      },
      {
        src: '/images/gdg-ui/techquest-qa-hall.jpg',
        caption: 'Interactive Q&A — 250+ Attendees in the UI Lecture Theatre',
        objectPosition: '50% 34%',
      },
      {
        src: '/images/gdg-ui/study-jam-workshop.jpg',
        caption: 'GDG UI Study Jam — Hands-On Peer Mentorship',
        objectPosition: '50% 48%',
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Apr 2026 — Present',
    role: 'Chief Technology Officer',
    company: 'Vestitude Partners Ltd',
    lenses: ['all', 'king', 'soldier'],
    highlights: [
      'Designed and implemented an internal lead management system featuring a custom CRM dashboard and automated outreach tracking.',
      'Architected internal software modules and automated workflows for asset management, payroll, and finance systems.',
      'Authored comprehensive Product Requirements Documents (PRDs) and staff playbooks for org-wide adoption.',
    ],
  },
  {
    period: 'Jan 2023 — Apr 2026',
    role: 'Founder & Design Engineer',
    company: 'Electpoll',
    lenses: ['all', 'king', 'poet', 'soldier'],
    highlights: [
      'Led user research, UX systems, and full-stack engineering that scaled Electpoll to 100+ elections and multiple hackathon wins.',
      'Iterated continuously on accreditation and tally transparency to eliminate electoral friction.',
    ],
  },
  {
    period: 'Nov 2025 — Apr 2026',
    role: 'Design Engineer',
    company: 'Infogate Digital Systems',
    lenses: ['all', 'poet'],
    nda: true,
    highlights: [
      'Owned end-to-end UX and interface design for one of six enterprise management systems built for a public-sector organisation.',
      'Partnered with business analysts, engineers, and the shared design team to maintain system-wide consistency (Strict NDA — text summary only).',
    ],
  },
  {
    period: 'Apr 2022 — Feb 2026',
    role: 'Design Engineer',
    company: 'Richfill Multiservices Enterprises',
    lenses: ['all', 'poet', 'soldier'],
    highlights: [
      'Researched, designed, and implemented frontend interfaces for live client products tailored to market demands.',
      'Crafted strategic pitch decks for tech startups that secured stakeholder buy-in.',
    ],
  },
  {
    period: 'Aug 2023 — Jul 2024',
    role: 'Community Lead',
    company: 'Google Developer Groups (GDG / GDSC), University of Ibadan',
    lenses: ['all', 'king'],
    highlights: [
      'Organised 16+ technical events, empowering over 1,000 students with engineering and design skills.',
      'Spearheaded TechQuest — the largest event in chapter history (250+ students, 8 industry experts) — and onboarded 300+ new members.',
    ],
  },
  {
    period: 'Aug 2022 — Jul 2023',
    role: 'Product Design Lead',
    company: 'Google Developer Student Club (GDSC), University of Ibadan',
    lenses: ['all', 'poet', 'king'],
    highlights: [
      'Led multi-week product design study jams mentoring beginners in foundational UX/UI craft.',
      'Organised “Design for All” speaker sessions bridging accessibility and product thinking.',
    ],
  },
  {
    period: 'Nov 2018 — Aug 2022',
    role: 'Web Designer',
    company: 'DesignIT Africa',
    lenses: ['all', 'poet', 'soldier'],
    highlights: [
      'Designed and developed responsive client websites with a focus on accessibility, clarity, and load performance.',
    ],
  },
  {
    period: 'Feb 2021 — Feb 2025',
    role: 'BSc. Mathematics',
    company: 'University of Ibadan',
    lenses: ['all', 'soldier'],
    highlights: [
      'Bachelor of Science in Mathematics, complemented by Google UX Design (Coursera) and Responsive Web Design (freeCodeCamp) certifications.',
    ],
  },
];

// All 19 curated essays with verbatim lines from https://oracleswisdom.substack.com/feed
// Strictly excludes "23, but who's counting?" per rule B8.
export const ESSAYS: EssayItem[] = [
  {
    slug: 'how-we-learned-to-defend-a-broken-system',
    title: 'How We Learned to Defend A Broken System',
    subtitle: 'The Bell, The Thunder, and Our Obsession with Treating Symptoms',
    date: 'Jul 21, 2026',
    readTime: '4 min read',
    url: 'https://oracleswisdom.substack.com/p/how-we-learned-to-defend-a-broken',
    featuredFormal: true,
    constellation: 'Systems & Power',
    pullQuote: 'They see a symptom, and they call it the disease.',
    starCoords: [28, 24],
  },
  {
    slug: 'the-case-for-the-good-dictator',
    title: 'The Case for the "Good Dictator"',
    subtitle: 'Potholes, Plato, and the Illusion of Democracy in Nigeria',
    date: 'Jul 09, 2026',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/the-case-for-the-good-dictator',
    featuredFormal: true,
    constellation: 'Systems & Power',
    pullQuote: 'I realized that absolute power is profoundly dangerous. I still believe that.',
    starCoords: [38, 18],
  },
  {
    slug: 'is-belief-a-shield-or-a-trap',
    title: 'Is Belief a Shield or a Trap?',
    subtitle: 'A Yoruba man’s view on the concept of spiritual enemies',
    date: 'Jan 10, 2026',
    readTime: '3 min read',
    url: 'https://oracleswisdom.substack.com/p/is-belief-a-shield-or-a-trap',
    featuredFormal: true,
    constellation: 'Belief & Rebellion',
    pullQuote: 'I was nine years old when the world stopped being simple.',
    starCoords: [72, 22],
  },
  {
    slug: 'how-to-be-me',
    title: 'How To Be Me',
    subtitle: 'Navigating a world of idiots, bending the rules, and the strategic utility of connection',
    date: 'Dec 28, 2025',
    readTime: '6 min read',
    url: 'https://oracleswisdom.substack.com/p/how-to-be-me',
    featuredFormal: true,
    constellation: 'Identity & Myth',
    pullQuote: 'Being delusional is often whispered as a pejorative, but this year, I’ve found it to be a prerequisite for growth.',
    starCoords: [63, 25],
  },
  {
    slug: 'built-to-obey-learning-to-rebel',
    title: 'Built to Obey, Learning to Rebel',
    subtitle: 'The cages we inherit and the courage to question them',
    date: 'Jul 15, 2025',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/built-to-obey-learning-to-rebel',
    featuredFormal: true,
    constellation: 'Belief & Rebellion',
    pullQuote: 'And yet, everyone knows the rules. Everyone obeys.',
    starCoords: [82, 30],
  },
  {
    slug: 'schrodingers-cat',
    title: 'Schrödinger’s cat',
    subtitle: 'Challenging the perception of reality and the limits of human understanding',
    date: 'Mar 06, 2023',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/schrodingers-cat',
    featuredFormal: true,
    constellation: 'Mind & Paradox',
    pullQuote: 'The experiment raises profound questions about the nature of reality, knowledge, and perception.',
    starCoords: [24, 52],
  },
  {
    slug: 'soldier-poet-king',
    title: 'Soldier, Poet, King',
    subtitle: 'End-Of-Year Review of Bukola Olapade for 2023',
    date: 'Jan 05, 2024',
    readTime: '9 min read',
    url: 'https://oracleswisdom.substack.com/p/soldier-poet-king',
    featuredFormal: false,
    constellation: 'Identity & Myth',
    pullQuote: '…marching forward with purpose, reflecting poetically, and aspiring to be the king of my narrative.',
    starCoords: [67, 36],
  },
  {
    slug: 'orion',
    title: 'Orion',
    subtitle: 'Always the Hunter, Never the Hunted',
    date: 'Jun 27, 2023',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/orion',
    featuredFormal: false,
    constellation: 'Identity & Myth',
    pullQuote: 'Ultimately, it is not the victories themselves that define me; it is the ceaseless pursuit of excellence…',
    starCoords: [65, 39],
  },
  {
    slug: 'superman-the-gift-and-the-curse',
    title: 'Superman, the gift and the curse',
    subtitle: 'A morning walk, a pocketful of change, and the heavy realisation that we can’t save everyone',
    date: 'Sep 17, 2026',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/superman-the-gift-and-the-curse',
    featuredFormal: false,
    constellation: 'Identity & Myth',
    pullQuote: 'I took a morning walk today to clear my head.',
    starCoords: [54, 16],
  },
  {
    slug: 'where-do-we-draw-the-line',
    title: 'Where do we draw the line?',
    subtitle: 'The slippery slope of "normal"',
    date: 'Apr 17, 2026',
    readTime: '4 min read',
    url: 'https://oracleswisdom.substack.com/p/where-do-we-draw-the-line',
    featuredFormal: false,
    constellation: 'Systems & Power',
    pullQuote: '…whenever I see it, it gets me thinking about morality, specifically, the morality of appearance.',
    starCoords: [19, 36],
  },
  {
    slug: 'if-i-fall-or-if-i-choose-to-fall',
    title: 'If I fall or if I choose to fall',
    subtitle: 'My thoughts on love, choice and considerate care',
    date: 'Dec 22, 2025',
    readTime: '3 min read',
    url: 'https://oracleswisdom.substack.com/p/if-i-fall-or-if-i-choose-to-fall',
    featuredFormal: false,
    constellation: 'Mind & Paradox',
    pullQuote: 'Love is a choice you make, and then continue to make, every single day.',
    starCoords: [44, 48],
  },
  {
    slug: 'destroy-the-middle-its-a-waste-of',
    title: '‘Destroy The Middle; It’s A Waste Of Time’',
    subtitle: 'Living young, wild, and free',
    date: 'Jul 18, 2025',
    readTime: '7 min read',
    url: 'https://oracleswisdom.substack.com/p/destroy-the-middle-its-a-waste-of',
    featuredFormal: false,
    constellation: 'Belief & Rebellion',
    pullQuote: 'Some songs are not meant to be danced to, and this is one of them.',
    starCoords: [78, 42],
  },
  {
    slug: 'sadness-is-a-positive-emotion',
    title: 'Sadness Is a Positive Emotion',
    subtitle: 'What is death to the immortality the sadness offers?',
    date: 'Jul 11, 2025',
    readTime: '3 min read',
    url: 'https://oracleswisdom.substack.com/p/sadness-is-a-positive-emotion',
    featuredFormal: false,
    constellation: 'Mind & Paradox',
    pullQuote: 'What is death to the immortality the sadness gave him?',
    starCoords: [34, 44],
  },
  {
    slug: 'dear-batman',
    title: 'Dear Batman,',
    subtitle: 'Gotham needs you.',
    date: 'Jan 23, 2024',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/dear-batman',
    featuredFormal: false,
    constellation: 'Identity & Myth',
    pullQuote: 'How do you save those who resist salvation?',
    starCoords: [58, 29],
  },
  {
    slug: 'opinion',
    title: 'Opinion',
    subtitle: 'Defy definitions; embrace uniqueness amidst opinions',
    date: 'Aug 17, 2023',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/opinion',
    featuredFormal: false,
    constellation: 'Belief & Rebellion',
    pullQuote: 'Our companionship was rooted in mutual support and encouragement toward our respective goals.',
    starCoords: [86, 20],
  },
  {
    slug: 'ode-to-the-fallen',
    title: 'Ode to the fallen',
    subtitle: 'Fair winds and following seas',
    date: 'May 07, 2023',
    readTime: '1 min read',
    url: 'https://oracleswisdom.substack.com/p/ode-to-the-fallen',
    featuredFormal: false,
    constellation: 'Mind & Paradox',
    pullQuote: 'Fair winds and following seas, as you embark on your final sail.',
    starCoords: [31, 60],
  },
  {
    slug: 'servitude',
    title: 'Servitude',
    subtitle: 'You’re a king, but you’re a slave',
    date: 'Apr 28, 2023',
    readTime: '1 min read',
    url: 'https://oracleswisdom.substack.com/p/servitude',
    featuredFormal: false,
    constellation: 'Systems & Power',
    pullQuote: 'Even if you’re the most powerful person in the world, you’re still here to serve.',
    starCoords: [48, 22],
  },
  {
    slug: 'meinertzhagens-haversack',
    title: 'Meinertzhagen’s Haversack',
    subtitle: 'Keep them confused',
    date: 'Apr 23, 2023',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/meinertzhagens-haversack',
    featuredFormal: false,
    constellation: 'Systems & Power',
    pullQuote: 'Let me take you on a journey back in time, to the Great War…',
    starCoords: [42, 32],
  },
  {
    slug: '20-years-of',
    title: '20 years of ...',
    subtitle: 'Here’s to many more years 🥂',
    date: 'Feb 28, 2023',
    readTime: '2 min read',
    url: 'https://oracleswisdom.substack.com/p/20-years-of',
    featuredFormal: false,
    constellation: 'Identity & Myth',
    pullQuote: 'Life is like a tapestry, with each thread representing a moment, an experience, a lesson.',
    starCoords: [71, 47],
  },
];

export const SPOTIFY_ARTISTS = [
  { artist: 'Noah Kahan', vibe: 'Folk / Soft Pop' },
  { artist: 'Ike Dweck', vibe: 'Soft Pop' },
  { artist: 'Vicent Lima', vibe: 'Indie / Soft Pop' },
  { artist: 'AURORA', vibe: 'Ethereal / Art Pop' },
  { artist: 'Jon Bellion', vibe: 'Alt-Pop / Production' },
  { artist: 'M83', vibe: 'Cinematic Synth' },
  { artist: 'Twenty One Pilots', vibe: 'Alt / Electronic' },
  { artist: 'Imagine Dragons', vibe: 'Anthemic Alt' },
  { artist: 'NF', vibe: 'Cinematic Hip-Hop' },
];

export const TESTIMONIALS = [
  {
    name: 'Habibulah Oyero',
    role: 'Senior Frontend Engineer',
    avatar: '/images/avatars/habibulah.jpg',
    quote:
      'In addition to his unique skillset, he also excels as a product designer who also codes, and he is able to see projects from their ideation to launch and even beyond. Bukola is really that guy you want to have on your team.',
  },
  {
    name: 'Ayobami Adebayo',
    role: 'Product Designer',
    avatar: '/images/avatars/ayobami.jpg',
    quote:
      'Bukola’s attitude to work is admirable and he makes such a great teammate. I am always inspired by his ability to tackle problems, proffer solutions and how he devises new ways for us to achieve our targets and deliverables.',
  },
  {
    name: 'Oluwamomi Olubadewo',
    role: 'Product Designer',
    avatar: '/images/avatars/oluwamomi.jpg',
    quote:
      'We’ve collaborated on a number of projects together, and Bukola is among the best collaborators I’ve ever worked with. He is the most insightful person I have ever encountered, and he has an amazing capacity to solve any issue with a grin.',
  },
  {
    name: 'Abraham Babarinde (AIIPM, AIISM)',
    role: 'CEO, Project Manager',
    avatar: '/images/avatars/abraham.jpg',
    quote:
      'He is a genius in his field; working with him gives a great sense of peace for excellent delivery. He has a great sense of professionalism. I recommend him for related roles.',
  },
  {
    name: 'Temitope Bamire',
    role: 'Frontend Developer',
    avatar: '/images/avatars/temitope.jpg',
    quote:
      'Bukola is a smart and creative colleague, he is goal-oriented and a good team player. He creates the best designs I have seen and always focuses on the user.',
  },
];

export const IMPOSTOR_DOSSIERS = [
  {
    id: 1,
    statement: 'I am a Liverpool FC supporter.',
    isImpostor: false,
    explanation: 'VERIFIED CREWMATE FACT: Bukola supports Liverpool FC — see the floodlit pitch in The Village.',
  },
  {
    id: 2,
    statement: 'I have a 90%+ hackathon win rate.',
    isImpostor: false,
    explanation:
      'VERIFIED CREWMATE FACT: Including winning the €1,000 Grand Prize at the HiiL User-Friendly Justice Hackathon in Lagos.',
  },
  {
    id: 3,
    statement: 'I have never travelled by air.',
    isImpostor: true,
    explanation:
      'IMPOSTOR EJECTED! That was the lie — Bukola HAS flown by air domestically, even though he has never left Nigeria yet.',
  },
  {
    id: 4,
    statement: 'I have never left Nigeria.',
    isImpostor: false,
    explanation:
      'VERIFIED CREWMATE FACT: True for now — though his global travel airship is docked and ready in The Village.',
  },
  {
    id: 5,
    statement: 'I enjoy deep philosophical debates.',
    isImpostor: false,
    explanation:
      'VERIFIED CREWMATE FACT: Every essay on Letters from an Oracle is proof.',
  },
];
