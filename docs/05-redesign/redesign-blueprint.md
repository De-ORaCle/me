# Redesign Blueprint: "One Sky, Three Stars"

> **Phase:** 5, Visual Redesign (Session 05, 2026-11-15)
> **Why:** Bukola's verdict on the v2 build (Session 04): *"not wowing."* This blueprint keeps every agreed decision (Soldier · Poet · King, formal view first, three explore-and-click worlds, `#FF9900`, Hop, the Oracle) and replaces the **visual language, interaction design and content quality**.
> **Companion design:** live hi-fi prototype at `http://localhost:4321/redesign` (source: `src/pages/redesign.astro`) + world concept art in `public/images/redesign/`.

---

## 1. Audit of the Session 04 build

> [!NOTE]
> The browser tool could not connect to Chrome (remote debugging off), so this audit was done from the source code (`src/components/*.tsx`, `src/data/portfolioData.ts`).

### 1.1 Why it doesn't wow

| # | Problem | Where | Effect |
|---|---|---|---|
| 1 | **No visual centerpiece.** Hero = text + a small framed photo card on a faint grid | `FormalPortfolio.tsx` hero | Nothing to remember 5 seconds later |
| 2 | **One card style for everything** (`rounded-2xl bg-#131419 border-#232530`) for metrics, projects, timeline, essays, testimonials | Whole site | Monotonous "admin dashboard" rhythm, no hierarchy |
| 3 | **Monospace overload.** Nearly every label, button and badge is uppercase JetBrains Mono (`TRACK 01 // …`) | Whole site | Reads like a terminal, not a premium portfolio; 10–11px text hurts legibility |
| 4 | **Orange everywhere.** Borders, pills, badges, buttons, headings, glows | Whole site | The accent stops meaning anything |
| 5 | **Emojis as icons** (⚔️🪶👑🐇🛸🏰🚨) | Nav, cards, realms | Cheapens the brand instantly |
| 6 | **Developer chrome in the UI.** A "LIVE ORACLE MARK SWITCHER" bar sits above the nav | Top of page | Feels unfinished |
| 7 | **Crowded header.** Logo + 4 lens pills + CTA in one row | Nav | Breaks on mobile |
| 8 | **Walls of text per project** (summary + problem + solution + widget + stack + links) | Work cards | Visitors skim nothing |
| 9 | **Almost no motion.** Hover colour changes only; the lens switch is an instant swap | Whole site | Static, lifeless |
| 10 | **Realms are flat diagrams.** SVG rectangles with emoji labels + dashboard side panels. Three.js/R3F are installed but **unused** | `RealmsExplorer.tsx` | Not "worlds"; no immersion |
| 11 | **Heavy for what it is.** The whole formal page is one hydrated React island (`client:load`, ~215 KB runtime) | `index.astro` | Contradicts the "fast by default" principle |

### 1.2 Content-integrity problems (must fix before anything ships)

The Session 03–04 content contains **invented material presented as fact**. On a portfolio that recruiters will verify, this is the biggest risk of all.

| Invented / unverified | Where | Fix |
|---|---|---|
| **Fake essay pull-quotes** (e.g., *"We have become experts at mopping the floor…"*), none of which appear in the essays | `ESSAYS[].pullQuote` | Replace with **real lines** pulled from the RSS feed (see §6, saved in `docs/05-redesign/verified-essay-lines.md`) |
| Fake metrics: "142 Leads", "89.4% auto-qualified", "+34% SLA velocity", "100% staff adoption", "sub-30ms tracking", "30+ products designed", "6 enterprise modules" | Widgets, lens metrics, projects | Remove. Only use numbers Bukola has stated or the CVs contain |
| Invented song titles ("Ike Dweck — Soft Horizon", "Vicent Lima — Quiet Storm") | `SPOTIFY_TRACKS` | Show **artists only** until the live Spotify API is wired |
| "Gestura supports Yoruba Sign Language", plus Yoruba translations | Gestura widget | Unverified, so remove until Bukola confirms |
| Repo links for **Gestura** and **Devisor** | Projects | **These repos are not public** on GitHub, so mark them "repo on request" |
| "100+ GitHub repositories" | Metrics | 105 public, but **75 are forks** (≈30 originals). Use "30+ original repos" or drop the stat |
| "Ask the Oracle AI" is keyword matching pretending to be AI | `AskOracleDrawer.tsx` | Label as a demo until the real Gemini-backed endpoint exists |
| Electpoll ballot with pre-filled fake vote counts | Ballot widget | Real backend later; until then, show only the visitor's own vote, with no fake tallies |
| HiiL €1,000 Grand Prize & UIRESDEV 3rd place | Everywhere | From public press coverage via web search. **Bukola to confirm** wording |

### 1.3 New verified material found this session (GitHub API)
- **ShreDDR** now covers *"destroyed physical documents **and 3D artifacts** … algorithmic alignment, global optimization, human-in-the-loop validation."*
- **AuraUI** includes a *"built-in background screen recorder that injects a sci-fi Jarvis-style holographic HUD directly into your videos."*
- **Kapoww**: real-time multiplayer quiz platform, **live at kapoww.versionphi.com**.
- **Tactico**: interactive football tactics board with AI insights (a perfect fit for the Liverpool / eFootball side).
- **Minion-AI** (Nov 2026): privacy-first desktop productivity and work-journaling companion.
- **Sybaris**: medtech web app (nearest hospitals, virtual consultation, pharmacy).

---

## 2. Creative direction

### The big idea: **"One Sky, Three Stars"**
Orion's belt is three stars in a line. Bukola's identity is three archetypes in one person. **The constellation stops being a decoration and becomes the interface:**

- On the formal view, the hero is a living night sky. **Orion's three belt stars are the Hat Lens.** Hover a star to meet the Soldier, the Poet or the King; click it and the whole page re-tunes to that persona.
- To leave for the fun side, you **dive into a star**. Each belt star is a doorway to its world (Soldier → The Ship, Poet → Orion's Sky, King → The Village).
- One metaphor ties together the brand mark (the Orion Lens), the navigation, the transition and the worlds.

### Tone: **Cinematic Editorial**
A film title sequence crossed with a literary magazine. Big, confident serif typography (the Poet). Precise, quiet UI (the Soldier). Space, restraint and authority (the King). Dark, warm and grainy, like a night photograph, with orange used only as **light**.

### Seven design principles
1. **One centerpiece per screen.** Every section has a single hero element: a giant line of type, an image, an interaction.
2. **Typography is the hero.** Display serif at 8–12vw. Sans for reading. Mono only for tiny metadata, never for buttons or headings.
3. **Orange is light, not paint.** `#FF9900` appears as starlight, glows, one italic word per headline, and the primary button. Target: under 5% of pixels.
4. **No emojis. Ever.** Personas get custom line glyphs: a **blade** (Soldier), a **nib** (Poet), a **crown** (King).
5. **Motion with meaning.** Things arrive (staggered line reveals, mask wipes); the sky responds to the cursor; the lens switch is a choreographed transition, not a swap. All of it respects `prefers-reduced-motion`.
6. **Truth only.** Every number, quote and link is verifiable.
7. **HTML first, spectacle on demand.** The formal view is static Astro + tiny vanilla islands (sky canvas ≈ 6 KB). The 3D worlds are lazy-loaded only when someone dives in.

---

## 3. Design system v3

### 3.1 Colour
| Token | Value | Use |
|---|---|---|
| `--ink` | `#0B0A09` | Page background (warm near-black, never pure `#000`) |
| `--night` | `#070814` | Sky areas (hero, footer, realms) |
| `--surface` | `#141210` | Rare raised surfaces (drawer, ballot) |
| `--bone` | `#EDE6DA` | Primary text |
| `--muted` | `#8E877C` | Secondary text |
| `--line` | `rgba(237,230,218,.10)` | Hairlines |
| `--oracle` | `#FF9900` | Primary accent, starlight |
| `--ember` | `#FF6A1A` | Deep glow / gradient end |
| `--starlight` | `#FFD49A` | Soft highlight, star cores |
| Soldier tint | `#FF9900` → `#9AE6B4` (terminal) | Lens accent |
| Poet tint | `#FF9900` → `#8E9BFF` (nebula) | Lens accent |
| King tint | `#FF9900` → `#FF5A4E` (crimson-gold) | Lens accent |

Texture: a fixed **film-grain overlay** (SVG noise, 6% opacity) and a soft vignette across the whole site.

### 3.2 Typography
| Role | Face | Size / leading / tracking |
|---|---|---|
| Display (name, chapter titles) | **Instrument Serif** (italic for emphasis words) | `clamp(64px, 11vw, 200px)` / 0.88 / −0.02em |
| Headline | Instrument Serif | `clamp(40px, 5vw, 80px)` / 1.0 |
| Body | **Plus Jakarta Sans** 400/500 | 17–19px / 1.6 |
| UI / buttons | Plus Jakarta Sans 500 | 14–15px |
| Metadata only | JetBrains Mono 500 | 11–12px, uppercase, +0.14em, `--muted` |

### 3.3 Layout & spacing
12-column grid, 1440px max, fluid margins `clamp(20px, 5vw, 80px)`. Sections breathe: 160–240px vertical rhythm on desktop. Asymmetric compositions; no section is a uniform grid of identical cards.

### 3.4 Motion tokens
| Token | Value |
|---|---|
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` (expo out) |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` |
| Durations | 200ms (hover) · 700ms (reveal) · 1400ms (hero intro) |
| Stagger | 60–80ms per line/word |

Signature motions: **line-mask reveal** (text slides up from behind a mask), **constellation draw** (lines stroke in star to star), **star flare** (lens select), **cursor parallax** on the sky, **magnetic** primary buttons, **custom cursor** (a small star that expands into a ring on interactive elements, desktop only).

### 3.5 Persona glyphs (replace emojis)
Thin 1.5px line icons drawn in the same geometry as the Orion Lens mark:
- **Soldier:** a vertical blade with a crossguard
- **Poet:** a pen nib with a slit and breather hole
- **King:** a three-point crown (three points = three belt stars)

### 3.6 Logo
With the sky as the hero, **Mark A, the Orion Lens, becomes the natural choice** (it *is* the hero in miniature). It is refined for small sizes: the dashed axis is removed, strokes are thicker, and the lens is simplified. The final pick is still Bukola's (see §8).

---

## 4. Formal view (`/`): section blueprint

```mermaid
flowchart TD
    A["01 HERO: The Belt (live sky, name, 3 belt stars = lens)"] --> B["02 MANIFESTO: scroll-lit sentence"]
    B --> C["03 PROOF: four verified numbers, oversized"]
    C --> D["04 WORK: cinematic chapters, filtered by lens"]
    D --> E["05 THE THREE: Soldier / Poet / King triptych"]
    E --> F["06 PATH: editorial timeline"]
    F --> G["07 LETTERS: magazine index of essays (real lines)"]
    G --> H["08 VOICES: one testimonial at a time"]
    H --> I["09 AFTER HOURS: dive-into-a-star portal to the 3 worlds"]
    I --> J["10 CONTACT: giant 'Let's build.' under the night sky"]
```

| # | Section | Centerpiece & behaviour |
|---|---|---|
| 01 | **Hero: The Belt** | Full-viewport canvas night sky with parallax and twinkle; Orion draws itself star by star on load. Left: `BUKOLA OLAPADE` in giant serif; line *"Design Engineer. Soldier, Poet, **King**."* (the italic word changes with the lens). The **three belt stars are buttons**: hover shows the persona name + one-liner; click flares the star, re-tints the page and filters the content below. Under the sky: *"Choose a star — or take all three."* Mobile: the stars are also offered as three tappable chips. |
| 02 | **Manifesto** | His real line, oversized: *"I notice problems around me, whether technical or not, and don't rest till I have the solutions."* Words light up from muted to bone as you scroll. |
| 03 | **Proof** | Four huge numbers on hairlines, no cards: **100+** elections on Electpoll · **1st** HiiL Justice Hackathon (€1,000) · **1,000+** students reached at GDG UI · **CTO** at Vestitude. They count up on reveal. |
| 04 | **Work: chapters** | Each project is a full-width row: number (`01`), title in display serif, one sentence, role tags, and a large image that reveals with a mask and drifts on scroll. Hover: the image tilts slightly and a "View case" ring follows the cursor. The lens filters and re-orders the chapters with a fade/slide. Interactive proofs (ballot, AuraUI pad, unshred) **move into the case-study pages** instead of crowding the list. |
| 05 | **The Three** | A triptych of tall panels: Soldier / Poet / King, each with its glyph, a one-line creed in serif, the hats it covers, and "Enter the world →". Hovering one dims the other two. |
| 06 | **Path** | Editorial timeline: year column in mono, role in serif, company in sans, one line each. Hover a row to expand its highlights. Infogate is shown as text only, with a small "NDA" tag. |
| 07 | **Letters** | A magazine index: each essay = big serif title + **a real opening line** + reading time. Hover shows the subtitle and an arrow. "Read all letters in Orion's Sky →". *23, but who's counting?* stays excluded. |
| 08 | **Voices** | One testimonial at a time, huge serif quote, avatar + name; auto-advances with a thin progress line; arrows to navigate. |
| 09 | **After hours** | The sky returns. *"After hours, the Oracle plays."* The three belt stars appear again, each with a world card (concept art). Clicking zooms into the star (transition) and opens `/realms?world=…`. Hop peeks in from the edge as guide. |
| 10 | **Contact** | Giant *"Let's build."* · email as a large link · LinkedIn, GitHub, Substack, Hashnode, Instagram · CV download (lens-aware). **No phone, no X** on formal. |

**Header:** minimal and fixed: mark + name on the left; `Work · Path · Letters · Contact` in the centre; on the right, a small **lens indicator** (three dots that mirror the belt) and an "After hours" link. It hides on scroll down and returns on scroll up.

**Ask the Oracle:** a single quiet button bottom-right ("Ask the Oracle"), opening a glass drawer. It's clearly labelled a demo until the real Gemini endpoint is live.

---

## 5. The three worlds (`/realms`): art direction & build plan

### 5.1 Shared experience
- **Entry:** the camera dives through Orion's belt; the chosen star blooms into the world.
- **Interaction:** explore and click (confirmed, A3). Hotspots glow softly; clicking glides the camera to the spot, and a glass "field note" panel slides in.
- **Guide:** **Hop** (white rabbit, orange-tipped ears) sits in a corner and comments on what you click.
- **Switcher:** the three belt stars sit at the top centre as the world switcher; "Back to work" at the top left.

### 5.2 World art direction (see concept art in `public/images/redesign/`)
| World | Look | Hotspots (unchanged from D-012) |
|---|---|---|
| **The Ship** (Soldier) | Isometric cutaway spaceship in an amber post-apocalyptic nebula; hazard lights, teal terminals, drifting dust | Emergency table (*Find the Impostor*), Reactor lab (real-world problems: Electpoll, AuraUI, ShreDDR), Arcade (*Flip Oracle*, *Kapoww*, X link), Cryo bay (apocalyptic watchlist, Hop) |
| **Orion's Sky** (Poet) | Rooftop telescope and reading chair above an Ibadan-like skyline; vast indigo sky; belt stars in gold | Each essay = a star in a constellation; the telescope = reader; the music aurora = favourite artists / live Spotify |
| **The Village** (King) | Floating isometric island at dusk; lava-gold citadel; stadium; burrow; workshop; airship | Town Hall 16 (`Oracle #LOG98QVY2`), Clan Castle (GDG UI), Stadium (Liverpool, eFootball, **Tactico**), Hop's burrow + airship (travel list), Workshop (repos, hackathons) |

### 5.3 Build strategy (two stages)
1. **Stage A: Illustrated dioramas (ship first).** Each world is a layered, illustrated scene (2.5D parallax with 3–5 depth layers) with glowing hotspots and camera-style zooms (CSS transforms). Fast, beautiful and mobile-friendly. Final art: custom illustration or 3D renders; the generated concept art is the **reference**, not the final asset.
2. **Stage B: Real-time 3D.** Rebuild each diorama in **React Three Fiber** (low-poly GLB models, Draco/KTX2, bloom + depth-of-field post-processing), lazy-loaded per world, with Stage A as the automatic fallback for low-end devices and reduced-motion users.

---

## 6. Content rules for v3 (additions)
- **Quotes:** only real sentences from the essays (`docs/05-redesign/verified-essay-lines.md`).
- **Numbers:** only 100+ elections, 1,000+ students, 16+ events, 300+ members, TechQuest 250+ / 8 experts, HiiL 1st place (€1,000, pending confirmation), UIRESDEV 3rd, 90%+ hackathon win rate (Bukola's own claim).
- **New projects to add:** Kapoww (live), Tactico, ShreDDR (docs + 3D artifacts), AuraUI (HUD recorder), Minion-AI, Sybaris.
- **Gestura / Devisor:** CV descriptions only; "repo on request".
- **Music:** artists only (Noah Kahan, Ike Dweck, Vicent Lima, AURORA, Jon Bellion, M83, Twenty One Pilots, Imagine Dragons, NF) until the Spotify API is live.

---

## 7. Technical plan

| Area | v2 (now) | v3 (redesign) |
|---|---|---|
| Formal page | One React island, `client:load` | **Astro components**, static HTML; vanilla TS islands: `sky.ts` (canvas), `lens.ts`, `reveal.ts`, `cursor.ts` |
| Smooth scroll / motion | None | Native CSS + IntersectionObserver; optional **Lenis** (3 KB) and **GSAP ScrollTrigger** only if needed |
| Lens state | React state | `data-lens` attribute on `<html>`, CSS variables for tints, `?lens=` in the URL; elements carry `data-lenses="soldier king"` |
| Worlds | Flat SVG | Stage A layered illustration → Stage B R3F (lazy per world) |
| Content | `portfolioData.ts` | Astro **content collections** (+ Keystatic later) so Bukola can edit |
| Budget | ~260 KB JS | Formal view **< 40 KB JS**, LCP < 1.8s on 4G; each world < 4 MB, lazy |
| Accessibility | Small mono text, weak focus states | 16px+ body, visible focus rings, full keyboard support for belt stars, reduced-motion path, alt text everywhere |

### Migration steps (after Bukola approves the design)
1. Content cleanup: replace invented content in `portfolioData.ts` (or move to content collections).
2. Build the v3 formal view as Astro components, using `/redesign` as the reference.
3. Replace `/` with v3; keep v2 at `/v2` temporarily for comparison, then delete it.
4. Realms Stage A (illustrated dioramas) → Stage B (R3F), one world at a time, starting with whichever world Bukola likes best.

---

## 8. Decisions needed from Bukola
1. **Approve the direction** ("One Sky, Three Stars", Cinematic Editorial) after viewing `/redesign`.
2. **Logo:** confirm Mark A (refined Orion Lens) now that it echoes the hero, or pick B/C.
3. **Confirm facts:** HiiL User-Friendly Justice Hackathon 1st place (€1,000) & UIRESDEV 3rd place; is Gestura's Yoruba Sign Language support real?
4. **Which world to build first** at full quality (the Ship, the Sky or the Village)?
5. **Final world art:** commission custom 3D/illustration, or build the scenes in code (R3F) directly from the concept art?
