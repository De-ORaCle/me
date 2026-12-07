# Decisions Log

> An append-only log of significant project decisions (a lightweight "ADR" format). Each entry records **what** was decided, **why**, and the **alternatives** considered. Superseded decisions are marked, not deleted.
>
> **Statuses:** `Proposed` (awaiting Bukola's sign-off) · `Accepted` · `Superseded by D-xxx` · `Rejected`

---

## D-001: Documentation structure
- **Date:** 2026-11-15 · **Status:** Accepted
- **Decision:** All project knowledge lives in `/docs`, organised by phase (`01-discovery`, `02-concept`, …), with a running `SESSION_LOG.md` and this `decisions-log.md`.
- **Why:** The user asked for everything to be documented; a phase-based layout keeps it easy to navigate as the project grows.

## D-002: LinkedIn is not scraped
- **Date:** 2026-11-15 · **Status:** Accepted
- **Decision:** LinkedIn data will be supplied manually by Bukola, not fetched automatically.
- **Why:** LinkedIn blocks automated access (HTTP 999), and getting around that isn't appropriate. The CVs cover most of the same ground.

## D-003: Overarching metaphor = "Day / Night"
- **Date:** 2026-11-15 · **Status:** Proposed
- **Decision:** Formal view = Day; fun view = Night (Orion, the Oracle). Switch = sunset transition.
- **Alternatives:** Soldier/Poet/King as the main frame; Secret Identity (Batman).
- **See:** [concept-proposals.md §2](02-concept/concept-proposals.md)

## D-004: Formal view built around a "Hat Lens"
- **Date:** 2026-11-15 · **Status:** Proposed
- **Decision:** A lens selector (All / Build / Design / Lead / Write) that re-filters the headline, projects, skills and CV download.
- **See:** [concept-proposals.md §3](02-concept/concept-proposals.md)

## D-005: Fun view = "The Oracle's Island at Night" (hybrid)
- **Date:** 2026-11-15 · **Status:** Proposed
- **Decision:** A CoC-inspired island hub, an Orion sky (Observatory) and an Among Us-inspired arcade of mini-games. 2D pixel-art fallback if 3D proves too costly.
- **See:** [concept-proposals.md §4](02-concept/concept-proposals.md)

## D-006: Formal view ships before the fun view
- **Date:** 2026-11-15 · **Status:** Proposed
- **Decision:** The formal view is built and can launch on its own before the night world is complete.
- **Why:** Bukola's current public portfolio is two years out of date.

---
## Session 02 decisions (2026-11-15), from Bukola's answers

## D-003: *(Superseded by D-007)*
Day/Night is no longer the overarching metaphor. It may still be used as a visual mood for the transition into the fun side.

## D-007: Overarching metaphor = "Soldier / Poet / King"
- **Status:** Accepted (the exact split is pending, see N1)
- **Decision:** The site's identity is built on Soldier / Poet / King, and "splits into three".
- **Proposed interpretation (needs confirming):**
  - **Formal view** groups the hats into three: **Soldier** = Build (engineering, AI automation, full-stack) · **Poet** = Design + Write · **King** = Lead (CTO, founder, community). Umbrella title: **Design Engineer**.
  - **Fun side** = three worlds, one per persona (see D-008).

## D-008: Build all three fun worlds, then choose (or keep all three)
- **Status:** Accepted
- **Decision:** Prototype P1, P2 and P3 (from concept-proposals §4). Proposed mapping, which also fits D-007 neatly:
  - **King → P2 "The Oracle's Village"** (CoC-inspired base: Town Hall 16, Clan Castle, building and ruling; SimCity/Township energy)
  - **Poet → P1 "Orion's Sky"** (stars = essays, songs, films; Orion's 3 belt stars = Soldier, Poet, King)
  - **Soldier → P3 "The Ship"** (Among Us-inspired: tasks = real-world-problem missions; "Find the Impostor"; post-apocalyptic flavour)
- **Interaction:** **explore and click** only (A3); no avatar-walking controls. An avatar of Bukola (plus Hop the rabbit 🐇 as mascot) appears as a guide.
- **Option:** after prototyping, keep all three as a "choose your world" hub, or pick one.

## D-004: Hat Lens, updated
- **Status:** Accepted (in principle). Lenses are grouped as **Soldier (Build) / Poet (Design · Write) / King (Lead)** + **All**. Default identity: **Design Engineer**.

## D-006: Formal view ships first
- **Status:** Accepted (no deadline, E5).

## D-009: Brand basics
- **Status:** Accepted
- Primary accent **orange `#FF9900`** (and tints/shades). A new **"Oracle" mark** to be designed. The avatar is in scope if feasible. Photos come from Bukola's Google Drive.

## D-010: Tech stack = Astro + React islands (recommended)
- **Status:** Proposed (Bukola delegated the choice: "whichever works best and loads fastest")
- **Decision:** **Astro** (zero JS by default, so the formal view is very fast) + **React islands** + **React Three Fiber/drei** for the 3D worlds (lazy-loaded) + **TypeScript** + **Tailwind** + **Motion/GSAP**.
- **Content editing (E6):** Astro Content Collections (MDX) + a git-based CMS such as **Keystatic** (or TinaCMS / Decap), so Bukola can edit without code.
- **Hosting:** **Vercel or Cloudflare Pages** (both have Astro adapters). Domain: **bukola.olapade.site**.
- **Server bits:** Astro endpoints/serverless for **Ask the Oracle** (Gemini API + retrieval over CVs/case studies/essays, rate-limited), the Electpoll-style ballot, and the leaderboard (e.g., Supabase/Postgres).
- **Live data:** Substack RSS (build/revalidate) · Spotify API (top/now-playing) · **Clash of Clans API** (player #LOG98QVY2, which needs an IP-whitelisted key, so fetch it in a scheduled GitHub Action and commit/store the JSON).
- **Alternative considered:** Next.js (familiar to Bukola, but heavier by default).

## D-011: Content rules
- **Status:** Accepted
- **Infogate: nothing shown (NDA).** Vestitude: can be shown.
- Electpoll: **100+ elections**. Richfill title: **Design Engineer**.
- Essays: exclude *"23, but who's counting?"*; feature the "brain-rattling" ones.
- Formal voice may keep the Substack edge (B9).
- Socials: **X → fun side only; Instagram → both**; LinkedIn, GitHub, Substack, email on formal. **No phone number.** Facebook dropped (not mentioned again; confirm).
- `/docs` is **private**: no public "How I built this" page.
- Signscribe and Gestura are separate projects.

---
## Session 03 decisions (2026-11-15), confirming N1–N4

## D-012: Soldier / Poet / King 3-way mapping confirmed (confirms D-007 & D-008)
- **Status:** Accepted
- **Decision:**
  - **Landing page:** The **Formal View** is the default landing page (`/`), featuring the **Soldier (Build) / Poet (Design · Write) / King (Lead)** Hat Lens (plus `All`).
  - **Fun side:** Splits into the three interactive explore-and-click worlds:
    - **Soldier → The Ship** (Among Us-inspired; real-world-problem tasks, Find the Impostor, post-apocalyptic vibe)
    - **Poet → Orion's Sky** (3D starfield; stars = essays, music, films)
    - **King → The Oracle's Village** (Clash of Clans-inspired base; TH16, Clan Castle, SimCity/Township builder energy)

## D-013: Live Spotify & Vestitude showcase format
- **Status:** Accepted
- **Decision:**
  - **Spotify:** Live "now playing" / top tracks integration is approved.
  - **Vestitude Partners Ltd:** Can be showcased using **screenshots and demo data** (CRM/lead management, automated outreach, asset/payroll/finance workflows).

---
## Session 04 decisions (2026-11-15), Rendering all 3 Oracle Marks & Scaffolding Build

## D-014: Render all 3 Oracle Mark concepts & live switcher
- **Status:** Accepted
- **Decision:** Rendered all 3 SVG Oracle Mark concepts (**A: The Orion Lens**, **B: The Triad Crown**, **C: The Astrolabe Monogram**) as standalone SVGs in `docs/03-brand/logos/`, an inline interactive widget, and a live switcher inside the portfolio header so Bukola can test all three in context.

## D-015: Wireframe approved; Phase 3 & 4 Interactive Application Scaffolded
- **Status:** Accepted
- **Decision:** Bukola approved the `architecture-and-wireframes.md` blueprint. Scaffolded the Astro 5 + React 19 + Tailwind CSS application with both the **Formal View (`/`)** and all **Three Fun Worlds (`/realms?world=soldier|poet|king`)**, backed by single-file editable content in `src/data/portfolioData.ts`.

---
## Session 05 decisions (2026-11-15), Visual Redesign ("One Sky, Three Stars")

## D-016: Visual Redesign — "One Sky, Three Stars" (Cinematic Editorial)
- **Status:** Accepted
- **Decision:** Replaced the Session 04 card-heavy dashboard look with the **"One Sky, Three Stars" Cinematic Editorial** design system (`docs/05-redesign/redesign-blueprint.md`):
  - **Hero:** Full-viewport interactive night-sky canvas (`OrionSkyCanvas.tsx`) where Orion's three belt stars (*Alnitak = Soldier*, *Alnilam = Poet*, *Mintaka = King*) act directly as the Hat Lens selector.
  - **Typography & Color Discipline:** Monumental `Instrument Serif` display headlines (`clamp(3.2rem, 8.2vw, 7.75rem)`), `1px` architectural hairlines instead of repetitive boxes, `#FF9900` used strictly as light (starlight, single italic accent phrase, primary CTA), and custom SVG line glyphs (`PersonaGlyphs.tsx`) replacing all emojis.
  - **Three Diorama Worlds (`/realms`):** Generated 4 cohesive stylized 3D diorama keyframes (`realm-soldier-ship.jpg`, `realm-poet-sky.jpg`, `realm-king-village.jpg`, `hop-mascot.jpg` in `public/images/redesign/` and `docs/05-redesign/concept-art/`) and built an interactive camera-zoom diorama stage with pinned `#FF9900` beacons and a frosted-glass Field Note HUD.

## D-017: Content-Integrity Verification
- **Status:** Accepted
- **Decision:** Replaced all placeholder/invented Substack pull-quotes with **100% verbatim lines** extracted from `oracleswisdom.substack.com/feed` (`docs/05-redesign/verified-essay-lines.md`), removed unverified metrics and song titles, and added newly verified GitHub projects (`Kapoww` live at `kapoww.versionphi.com`, `Tactico-by-Bukola`, updated `ShreDDR` 1D/2D/3D shard description, and `AuraUI` holographic HUD recorder).


### D-018: Default Editorial Light Mode with Gradual Sunset-to-Midnight Animation & Contained Hero Typography
- **Date:** 2026-11-15 (Session 06)
- **Decision:**
  1. **Default Light Mode (`data-theme="light"`, `skyProgress = 0`):** The Formal Portfolio (`/`) now opens by default in a warm archival paper/daylight theme (`#FAF6EE` page background, `#F2ECE1` elevated surface, `#151311` obsidian ink, `#5E574D` warm stone secondary text, and `#D97706`/`#FF9900` solar amber accents).
  2. **Gradual Sunset-to-Midnight Animation (`2400ms` continuous interpolation):** Toggling the sky theme in the top header (`Daylight` ↔ `Midnight`) drives a continuous `skyProgress` (`0 → 1` or `1 → 0`) via `requestAnimationFrame`:
     - In `OrionSkyCanvas.tsx`, the sky interpolates across 4 atmospheric stops (**Daylight Paper** → **Golden Hour Amber** → **Crimson Dusk / Twilight Violet** → **Midnight Indigo `#070814`**) as the golden Solar Astrolabe disc descends below the horizon and the 135 background stars + Orion nebula emerge.
     - Across the rest of the page, a full-viewport atmospheric sunset horizon wash (`mix-blend-multiply` / `screen`) sweeps across the screen while CSS custom properties transition surfaces, borders, and typography over `1800ms`.
  3. **Contained Hero Scale (`100vh` & zero horizontal overflow):** Reduced the Hero `<h1>` scale from `clamp(3.2rem, 8.2vw, 7.75rem)` to `clamp(2.15rem, 4vw, 3.75rem)` within a `max-w-xl lg:max-w-[540px]` left column so the headline never collides with Orion's constellation on the right and the entire Hero fits inside a single `100vh` viewport without extending beyond screen width or height.


## D-019: "The Oracle Instrument" — Awwwards-Inspired Complete Redesign (Session 07)
- **Date:** 2026-12-07 · **Status:** Accepted
- **Decision:** Replaced the Session 05/06 "Cinematic Editorial" aesthetic (`Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`, repeated numbered serif-italic-orange headings, frosted glass pills, floating AI chat bubble) with **"The Oracle Instrument"** — an original fusion of 8+ live Awwwards SOTD / Developer Award / SOTM winners:
  1. **Typography ("Architectural Print Press"):** `Big Shoulders Display` (condensed monumental uppercase) + `Bricolage Grotesque` (human UI/body) + `Fragment Mono` (telemetry & Swiss ledger) + `Newsreader` italic (strictly for verbatim Substack excerpts).
  2. **Surfaces:** Drafting Newsprint (`#EAE6DD`) + Observatory Charcoal (`#161614`) with faint `56px` drafting gridlines, stark paper Floating Swiss Dossier card, tilted physical stickers, corner-bracket reticle buttons, and zero neon box-shadows.
  3. **True Structural Triad Morphing:** Switching `00 LEDGER`, `01 SOLDIER LAB`, `02 POET PRINT`, and `03 KING DOSSIER` physically morphs the layout architecture rather than only filtering rows.
  4. **Design Engineer Instruments:** Top live telemetry rail (Ibadan WAT clock, real-time `FPS`), keyboard-first `⌘K` Oracle Command Deck (replacing floating AI bubble), `ESC` 12-column mathematical Blueprint X-Ray Grid, tactile `HOLD TO ENTER` After Hours portal, and upgraded Diegetic Field Console on `/realms` (`1`/`2`/`3`, `Z` zoom, `B` monochrome CRT).
