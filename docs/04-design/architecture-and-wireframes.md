# Information Architecture & Wireframe Specification

> **Phase:** 2 — Architecture & Wireframe Blueprint
> **Purpose:** Blueprint for the Formal View (`/`) and the three Soldier · Poet · King Fun Worlds (`/realms/*`), ready for interactive prototyping and implementation.

---

## 1. Site Map & Routing

```text
bukola.olapade.site
├── /                          # FORMAL VIEW (Default Landing Page — Design Engineer)
│   ├── ?lens=all              # Default: Full Design Engineer spectrum
│   ├── ?lens=soldier          # Build: AI Automations, CV, Full-Stack
│   ├── ?lens=poet             # Design & Write: Product UX & Brain-Rattling Letters
│   └── ?lens=king             # Lead: CTO (Vestitude), Founder (Electpoll), GDG UI
├── /work/[slug]               # On-site Interactive Case Studies (Electpoll, AuraUI, Vestitude, etc.)
├── /realms                    # THE REALM SWITCHER (Triad Portal: Soldier · Poet · King)
│   ├── /realms/soldier        # World 1: THE SHIP (Among Us × Post-Apocalyptic Lab)
│   ├── /realms/poet           # World 2: ORION'S SKY (3D Starfield, 19 Essays & Spotify)
│   └── /realms/king           # World 3: THE ORACLE'S VILLAGE (Clash of Clans TH16 Base)
└── /api/*                     # Serverless Endpoints
    ├── /api/oracle            # "Ask the Oracle" Gemini RAG Chat
    ├── /api/spotify           # Live Spotify Now Playing / Top Tracks
    ├── /api/ballot            # Live Electpoll Mini-Ballot Vote & Tally
    └── /api/clash             # Cached Clash of Clans #LOG98QVY2 TH16 Stats
```

---

## 2. Formal View (`/`) — Section-by-Section Wireframe

### Header (Sticky HUD)
```text
+-----------------------------------------------------------------------------------+
| [✦ ORACLE MARK] Bukola Olapade    [All | ⚔️ Soldier | 🪶 Poet | 👑 King]          |
|                 Design Engineer   [🟢 Spotify: Noah Kahan] [Enter the Realms ✦]   |
+-----------------------------------------------------------------------------------+
```
- **Left:** Animated Oracle Mark (Orion Lens) + Name & role badge.
- **Center:** The **Hat Lens Bar** (`All` · `⚔️ Soldier` · `🪶 Poet` · `👑 King`). Switching morphs the hero copy, reorders/filters the project bento grid, updates the skill matrix, and swaps the primary CV download link.
- **Right:** Live Spotify mini-equalizer pill + high-contrast `#FF9900` button **"Enter the Realms ✦"** (which opens the 3-world portal).

---

### Section 01 // Hero & Hat Lens
```text
+---------------------------------------------------+-------------------------------+
| TRACK 00 // DESIGN ENGINEER · IBADAN, NG          |                               |
|                                                   |   [ PORTRAIT / INTERACTIVE    |
| "I notice problems around me, and don't rest      |     ARCHETYPE CARD ]          |
|  until I have the solutions."                     |                               |
|                                                   |   Active Lens: ALL HATS       |
| Dynamic Subhead (changes per Soldier/Poet/King)   |   ⚔️ Build · 🪶 Design · 👑 Lead |
|                                                   |                               |
| [ Hire / Contact Me ]  [ Download CV (Lens-Aware)]|   [ 🐇 "Psst... see the fun   |
| [ 💬 Ask the Oracle AI ]                          |     realms after hours →" ]   |
+---------------------------------------------------+-------------------------------+
| PROOF STRIP:  100+ Elections (Electpoll)  |  90%+ Hackathon Win Rate (HiiL #1)    |
|               1,000+ Students Mentored    |  100+ GitHub Repos (De-ORaCle)        |
+-----------------------------------------------------------------------------------+
```

---

### Section 02 // Selected Works & Live Interactive Sandbox (`Track 01`)
A responsive Bento Grid where flagship cards include **live playable micro-demos** right on the card:

| Card | Archetype Tags | Interactive Feature on Card |
|---|---|---|
| **1. Electpoll (Founder)** | 👑 King · 🪶 Poet · ⚔️ Soldier | **Live Ballot Widget:** Visitors vote in 1 click and see real-time encrypted-style tally bars + HiiL €1,000 Grand Prize badge & 100+ elections counter. |
| **2. AuraUI (Spatial Automation)** | ⚔️ Soldier | **Video Demo + Browser Hand-Tracking Toggle:** Visitors can play the AuraUI demo video or toggle webcam hand-gesture scrolling via MediaPipe. |
| **3. Vestitude Partners (CTO Suite)** | 👑 King · ⚔️ Soldier | **Interactive CRM & Workflow Preview (`N4`):** Toggle between Lead CRM Dashboard, Automated Outreach Tracker, and Asset/Payroll architecture using realistic demo data + screenshots. |
| **4. Gestura (Sign Language AI)** | ⚔️ Soldier · 🪶 Poet | Interactive ASL / Yoruba Sign Language translation pipeline visualizer + GitHub repo link. |
| **5. Devisor & ShreDDR** | ⚔️ Soldier | **ShreDDR Unshred Slider:** Drag a slider to watch shredded document strips snap back together via simulated OCR edge-matching; plus Devisor interview metrics HUD. |
| **6. Product Design Case Studies** (`Martech.ng`, `Booth`, `Signscribe`, `Agronub`) | 🪶 Poet | High-res interactive screen carousels + problem/solution breakdown. |

---

### Section 03 // Experience & The Many Hats Timeline (`Track 02`)
- Interactive timeline highlighting:
  - **CTO @ Vestitude Partners Ltd** (Apr 2026 – Present)
  - **Founder & Design Engineer @ Electpoll** (Jan 2023 – Apr 2026)
  - **Design Engineer @ Infogate Digital Systems** (Nov 2025 – Apr 2026 — *text entry only, NDA badge, zero visuals per `B3`*)
  - **Design Engineer @ Richfill Multiservices** (Apr 2022 – Feb 2026)
  - **Community Lead & Product Design Lead @ GDG / GDSC UI** (Aug 2022 – Jul 2024)
  - **BSc Mathematics @ University of Ibadan** (2021 – 2025)

---

### Section 04 // Brain-Rattling Letters from the Oracle (`Track 03`)
- Showcases the 6 curated philosophical/contrarian essays from `oracleswisdom.substack.com` (with *"23, but who's counting?"* excluded per `B8`).
- Hovering an essay card reveals a sharp pull-quote (e.g., *"Being delusional is often whispered as a pejorative, but I've found it to be a prerequisite for growth."*) and estimated reading time.
- Includes a **"Stargaze all 19 letters in Orion's Sky →"** CTA that deep-links directly into the **Poet World (`/realms/poet`)**.

---

### Section 05 // Social Proof & Testimonials (`Track 04`)
- Testimonials carousel/grid featuring Ayobami Adebayo, Habibulah Oyero (*"excels as a product designer who also codes"*), Oluwamomi Olubadewo, Abraham Babarinde (CEO), Temitope Bamire, plus slots ready for the new **Vestitude** and **Electpoll** testimonials (`B7`).

---

### Section 06 // Ask the Oracle (Floating AI Drawer) & Footer (`Track 05`)
- **Ask the Oracle Drawer:** Always reachable from the bottom-right `#FF9900` orb. Pre-loaded with recruiter/client prompts (*"Summarize Bukola's AI experience"*, *"Paste a JD to check role fit"*, *"What is Bukola's philosophy on building?"*).
- **Footer:** Direct email (`benjaminolapade@gmail.com`), LinkedIn, GitHub (`De-ORaCle`), Substack, Hashnode, Instagram (`benjamin_olapade`) — **no phone number** (`E8`) and **no X link on formal view** (`C7`).

---

## 3. The Three Fun Worlds (`/realms/*`) — Explore-and-Click Specs

When a visitor clicks **"Enter the Realms ✦"**, a sleek triad portal lets them jump between all three worlds at any time:

### World 1: ⚔️ SOLDIER — "The Ship" (`/realms/soldier`)
- **Visual Layout:** An interactive 3D/isometric command deck drifting through an amber post-apocalyptic asteroid field.
- **Interactive Click Nodes:**
  1. **🚨 Emergency Meeting Table ("Find the Impostor"):**
     - Displays 5 crew dossiers about Bukola (`C6`). Four are real truths (*Liverpool fan*, *Philosophical debater*, *90%+ hackathon win rate*, *Never left Nigeria*); one is the Impostor (*"Never travelled by air"*).
     - Clicking "Eject" triggers an *Among Us*-style starfield ejection reveal: *"Statement #5 was The Impostor! Bukola has flown domestically in Nigeria — just hasn't crossed the border yet."*
  2. **⚡ Reactor Task Terminal (Real-World Problem Solver):**
     - Presents 3 rapid-fire real-world engineering dilemmas (e.g., election ballot tampering, shredded financial evidence, hands-full desktop recording) and reveals how Bukola built `Electpoll`, `ShreDDR`, and `AuraUI`.
  3. **🃏 Arcade Holotable (`Flip Oracle`):**
     - Launches or embeds Bukola's `Flip Oracle` logic card game (`flip-oracle.netlify.app`) + links to his X (`@themalebukola`, fun-side exclusive `C7`).
  4. **🐇 Cryo Pod 07 (Hop & Post-Apocalyptic Cinema):**
     - Hop the rabbit guards Bukola's post-apocalyptic film/series vault.

### World 2: 🪶 POET — "Orion's Sky" (`/realms/poet`)
- **Visual Layout:** An interactive 3D celestial dome where visitors pan, zoom, and click glowing stars and constellations.
- **Interactive Click Nodes:**
  1. **✨ Orion's Belt (The 3 Super-Stars):**
     - Clicking the three aligned central stars opens the *Orion* ("Always the Hunter, Never the Hunted") and *Soldier, Poet, King* story.
  2. **📜 The 19 Essay Stars:**
     - Each Substack essay (excluding *"23, but who's counting?"*) is plotted as a named star grouped into thematic constellations (*Power & Systems*, *Belief & Rebellion*, *Mind & Paradox*). Clicking opens an in-sky reader modal with the essay excerpt and Substack link.
  3. **🎧 The Soft-Pop Aurora (Spotify Soundscape):**
     - Interactive audio-reactive nebula featuring his favourite artists (**Noah Kahan, Ike Dweck, Vicent Lima, AURORA, Jon Bellion, M83, Twenty One Pilots, Imagine Dragons, NF**) + live Spotify Now Playing.
  4. **🐇 Stargazer's Ridge (Hop & Bukola Avatar):**
     - Bukola's Poet avatar and Hop looking through a telescope, sharing agnostic reflections and philosophical prompts.

### World 3: 👑 KING — "The Oracle's Village" (`/realms/king`)
- **Visual Layout:** A vibrant isometric strategy base inspired by **Clash of Clans (Town Hall 16)**, **SimCity**, and **Township**.
- **Interactive Click Nodes:**
  1. **🏛️ Town Hall 16 (`#FF9900` Lava & Gold Citadel):**
     - Displays Bukola's live/cached Clash of Clans profile card: **Player: `Oracle` (`#LOG98QVY2`) · Town Hall 16**, alongside his real-life "Upgrade Log" (CTO at Vestitude, Founder of Electpoll, BSc Mathematics).
  2. **🛡️ Clan Castle (Community & GDG UI):**
     - Shows the troops/community he rallied: 1,000+ students, 16+ events, 300+ new members, TechQuest (250+ attendees).
  3. **🏟️ Anfield Arena (Liverpool FC & eFootball Pitch):**
     - A miniature stadium glowing crimson & orange (*"You'll Never Walk Alone"*) with eFootball stats and matchday energy.
  4. **🐇 Hop's Warren & Airship Dock:**
     - Hop the rabbit's home base + an Airship showing Bukola's global travel bucket list.
