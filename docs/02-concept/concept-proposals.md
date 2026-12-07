# Concept Blueprint: Soldier · Poet · King (Formal × Three Worlds)

> **Stage:** Phase 1 — Approved Concept Blueprint (Updated Session 03)
> **Status:** Signed off by Bukola (`D-007` through `D-013`).
> **Read alongside:** [profile-brief.md](../01-discovery/profile-brief.md) · [content-inventory.md](../01-discovery/content-inventory.md) · [decisions-log.md](../decisions-log.md)

---

## 1. Guiding Principles

1. **Formal first, never generic.** Visitors land on the **Formal View (`/`)**. It answers *who Bukola is, what he builds/designs/leads, proof of impact, and how to hire/contact him* in under 10 seconds — while keeping his sharp, philosophical voice.
2. **Soldier · Poet · King is the spine of the entire site.** It organizes his hats on the Formal View *and* splits the Fun Side into three explore-and-click worlds so we can build all three and let Bukola (and visitors) experience each side of him.
3. **The portfolio is the strongest work sample.** As a **Design Engineer**, the site's interactive demos, micro-interactions, and 3D/canvas worlds prove his craft on the spot.
4. **Explore & click simplicity.** All three fun worlds use intuitive **point/tap-and-click exploration** (no clunky WASD/joystick walking controls required), guided by Bukola's avatar and his rabbit companion **Hop** 🐇.
5. **Fast by default.** Built with **Astro + React Islands + React Three Fiber** (`D-010`). The Formal View ships near-zero blocking JS; the 3D worlds load on demand only when entered.

---

## 2. System Architecture: How the Views Connect

```mermaid
flowchart TD
    V(["Visitor lands on bukola.olapade.site"]) --> F["FORMAL VIEW / (Design Engineer)"]
    
    subgraph Formal["Formal Interactive Portfolio (/)"]
        HL["Hat Lens Selector: All · ⚔️ Soldier (Build) · 🪶 Poet (Design & Write) · 👑 King (Lead)"]
        CS["Interactive Case Studies & Live Demos (Electpoll Ballot, AuraUI Hand-Tracking, ShreDDR Unshred, Vestitude CRM)"]
        AO["Ask the Oracle (Grounded AI Assistant)"]
        WR["Brain-Rattling Essays + Live Spotify Strip"]
    end
    
    F --> HL
    F --> CS
    F --> AO
    F --> WR

    F -- "Enter the Realms (Portal Switcher)" --> HUB["THE ORACLE'S REALMS (Fun Side Switcher)"]
    
    subgraph Fun["Fun Side: Three Explore-and-Click Worlds"]
        W1["⚔️ SOLDIER WORLD: The Ship (/realms/soldier)<br/>Among Us + Post-Apocalyptic Craft<br/>Real-world problem tasks · Find the Impostor · Flip Oracle"]
        W2["🪶 POET WORLD: Orion's Sky (/realms/poet)<br/>3D Night Sky & Constellations<br/>19 Essays · Soft-Pop Spotify Observatory · Cinema Stars"]
        W3["👑 KING WORLD: The Oracle's Village (/realms/king)<br/>Clash of Clans TH16 + SimCity Isometric Base<br/>Town Hall 16 · Clan Castle (#LOG98QVY2) · Anfield Pitch · Hop's Burrow"]
    end

    HUB --> W1
    HUB --> W2
    HUB --> W3
    HL -. "Direct jump: 'See the Soldier/Poet/King side after hours →'" .-> Fun
```

---

## 3. The Formal View (`/`): Interactive Design Engineer Portfolio

### F1. The Soldier · Poet · King Hat Lens
A prominent, tactile selector in the hero and sticky header:

- **`All` (Default — Design Engineer):** *"I design, engineer, and lead products that solve real problems — from a voting platform trusted in 100+ elections to spatial AI and enterprise systems."*
  - **CV Download:** Designer Engineer Resume
- **`⚔️ Soldier` (Build — AI & Full-Stack Engineering):** *"I automate complex workflows and engineer computer-vision and full-stack systems that ship fast."*
  - **Featured:** `AuraUI`, `Gestura`, `Devisor`, `ShreDDR`, `Flip Oracle`, 90%+ Hackathon Win Rate
  - **CV Download:** AI Automations Engineer Resume
- **`🪶 Poet` (Design & Write — Product Design & Philosophy):** *"I make complex systems feel obvious in Figma and code — and write about systems, belief, and human nature as the Oracle."*
  - **Featured:** `Electpoll UX`, `Martech.ng`, `Booth`, `Signscribe`, `Agronub`, plus curated *Letters from an Oracle* essays
  - **CV Download:** Product Designer Resume
- **`👑 King` (Lead — CTO, Founder & Community):** *"I turn teams, startups, and 1,000+ person communities into engines that ship."*
  - **Featured:** `Vestitude Partners (CTO CRM & ERP Suite)`, `Electpoll (100+ Elections & HiiL Grand Prize)`, `GDG UI & TechQuest`
  - **CV Download:** Designer Engineer Resume

### F2. Interactive Case Studies & Live Proof Widgets
Rather than static image grids, visitors can test Bukola's systems right inside the Formal View:
1. **Electpoll Live Mini-Ballot:** Visitors cast an encrypted-style instant vote (*"Which problem should I solve next?"* or *"Which of my hats brought you here?"*) with real-time tally visualization — proving Electpoll's UX (100+ elections).
2. **AuraUI Spatial Hand-Tracking Widget:** An opt-in webcam micro-demo (via browser MediaPipe) where waving a hand flips through project cards, paired with the **AuraUI video demo**.
3. **ShreDDR Reconstruction Slider:** An interactive before/after strip puzzle where shredded strips of a document snap back together using simulated edge-matching.
4. **Vestitude Executive Dashboard Preview:** Interactive demo-data CRM & workflow view (lead pipeline, automated outreach triggers, asset/payroll modules) plus screenshots (`N4`).
5. *(Note: Infogate Digital Systems appears in the Experience timeline text only — zero visuals per NDA `B3`).*

### F3. "Ask the Oracle" (AI Portfolio Copilot, `E4`)
A sleek floating drawer powered by Gemini API and grounded strictly in Bukola's CVs, case studies, GitHub repos, and Substack essays:
- Recruiters/founders can ask: *"Why hire Bukola as a Design Engineer?"*, *"Tell me about his computer vision work"*, or paste a job description to get an instant fit breakdown.
- Includes quick-prompt chips and a witty "Oracle mode" toggle.

### F4. Authentic Personality Touches in the Formal View
- **Section headers styled like album track numbers** (`Track 01 // Selected Works`, `Track 02 // Brain-Rattling Letters`).
- **Live Spotify "Now Playing / On Repeat" pill** in the header/footer (`N3`): Noah Kahan, AURORA, Jon Bellion, M83, Twenty One Pilots, NF, etc.
- **"Brain-Rattling Letters" Section:** Showcases his sharpest Substack essays (*How We Learned to Defend A Broken System*, *The Case for the "Good Dictator"*, *Is Belief a Shield or a Trap?*, *How To Be Me* — excluding *"23, but who's counting?"* per `B8`).

---

## 4. The Fun Side: Three Explore-and-Click Worlds (`D-008`, `D-012`)

We will build all three worlds under `/realms` (accessible via the top-nav **"Enter the Realms ✦"** switch or directly from each Hat Lens), allowing Bukola to test all three and either keep the triad hub or crown a single winner later.

All three share:
- **Explore & click interaction** (`A3`): smooth camera pan/zoom to clicked hotspots — effortless on both desktop and mobile.
- **Bukola's Avatar + Hop the Rabbit 🐇 (`C5`, `D5`):** Hop acts as a playful guide/mascot tucked into each world with dialogue tooltips.
- **Orange `#FF9900` signature highlights (`D4`)** woven into each world's palette.

### World 1 — ⚔️ SOLDIER: "The Ship" *(Among Us × Post-Apocalyptic Outpost)*
- **Vibe:** A weathered, high-tech command ship drifting through a post-apocalyptic amber nebula (nodding to his love for post-apocalyptic cinema `C5` and *Among Us*).
- **Click Hotspots (Rooms):**
  1. **Emergency Meeting Table ("Find the Impostor"):** Play the social-deduction mini-game using Bukola's real facts (`C6`):
     - *Liverpool fan* · *Enjoys philosophical debates* · *90%+ hackathon win rate* · *Never left Nigeria* · **Impostor Lie:** *"Never travelled by air"*.
  2. **Reactor / Problem Lab:** Real-world problem-solving scenarios (`C3`) — interactive "How would you fix this broken system?" mini-decisions comparing the visitor's choice to how Bukola engineered Electpoll, ShreDDR, or Vestitude.
  3. **Comms Deck:** Links to `Flip Oracle` card game, X (`@themalebukola` — fun side only `C7`), and hackathon trophy case.
  4. **Cryo Bay (Hop's Pod):** Easter egg with Hop the rabbit and Bukola's favourite post-apocalyptic movies/series watchlist.

### World 2 — 🪶 POET: "Orion's Sky" *(3D Stargazing & Music Sanctuary)*
- **Vibe:** A serene 3D night sky over Ibadan where **Orion** ("Always the Hunter, Never the Hunted", `C4`) blazes at the center in `#FF9900` star-gold.
- **Click Hotspots (Constellations):**
  1. **Orion's Belt (The 3 Central Stars):** Clicking Alnitak, Alnilam, and Mintaka reveals the *Soldier, Poet, King* manifesto.
  2. **The Library Constellation (19 Stars):** Each star is one of his Substack essays (excluding *"23, but who's counting?"*). Clicking a star zooms in, displays key quotes, and lets you read or open on Substack.
  3. **The Acoustic Nebula (Spotify Sanctuary):** Interactive visualizer for his favourite artists (Noah Kahan, Ike Dweck, Vicent Lima, AURORA, Jon Bellion, M83, Twenty One Pilots, Imagine Dragons, NF) + live Spotify status.
  4. **The Philosopher's Moon:** Agnostic reflections, Yoruba wisdom vs. modern cages, and a "Leave a thought for the Oracle" guestbook.

### World 3 — 👑 KING: "The Oracle's Village" *(Clash of Clans TH16 × SimCity Base)*
- **Vibe:** An isometric low-poly strategy village inspired by **Clash of Clans** (where Bukola is **Town Hall 16**, tag `#LOG98QVY2`), **SimCity**, and **Township** (`C2`).
- **Click Hotspots (Buildings):**
  1. **🏛️ Town Hall Level 16 (Lava/Orange `#FF9900` theme):** Bukola's life & leadership upgrades, stats, and his real Clash of Clans player badge (`Oracle #LOG98QVY2`).
  2. **🛡️ Clan Castle:** Community leadership — GDG UI, TechQuest, mentorship, and collaborators.
  3. **⚽ The Anfield Stadium (eFootball & Liverpool FC pitch):** A red-and-orange pitch celebrating Liverpool FC (*YNWA*) and eFootball (`C2`, `C5`).
  4. **🐇 Hop's Burrow:** A cozy rabbit warren on the edge of the village + travel bucket list map (places outside Nigeria he plans to conquer next).
  5. **🛠️ Builder's Workshop:** Startup experiments, pitch decks, and weekend builds.

---

## 5. Tech Stack & Content Editing (`D-010`)

- **Framework:** **Astro 5** (ultra-fast static/SSR hybrid HTML delivery for the Formal View) + **React 19 Islands** for interactive widgets.
- **3D & Motion:** **Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`)** + **Framer Motion / GSAP** (lazy-loaded chunks for `/realms/*`).
- **Styling:** **Tailwind CSS** with custom CSS variables for the `#FF9900` Oracle Orange system.
- **Self-Editing CMS (`E6`):** **Keystatic** (or Astro Content Collections with MDX/JSON schemas) so Bukola can edit projects, timeline items, testimonials, and essays via a visual dashboard or clean markdown files without touching code.
- **AI & Live Integrations:**
  - **Ask the Oracle:** Astro Server Endpoint + Gemini API with RAG context compiled at build time from `/cvs`, projects, and Substack RSS.
  - **Substack Feed:** Automated fetch from `https://oracleswisdom.substack.com/feed` (filtering out *"23, but who's counting?"*).
  - **Spotify:** Serverless endpoint for Now Playing / Top Tracks (`N3`).
  - **Clash of Clans (`#LOG98QVY2`):** Cached JSON / scheduled fetch for TH16 player metadata.
- **Deployment:** **Vercel** or **Cloudflare Pages** on custom domain **`bukola.olapade.site`** (`E2`, `E3`).
