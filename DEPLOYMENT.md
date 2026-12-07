# Deployment Protocol & Pre-Deployment Quality Gates

> **Status:** Active & Mandatory
> **Target Repository:** `https://github.com/De-ORaCle/me`
> **Production Branch:** `main`
> **Production Site:** `https://bukola.olapade.site`

> [!IMPORTANT]
> **MANDATORY — READ BEFORE EVERY DEPLOYMENT:**
> Any developer or AI agent preparing to commit or push to `https://github.com/De-ORaCle/me` **MUST** read this document in full, enforce the exact Git identity in §1, and pass every Pre-Deployment Gate in §2 before running `git push`. Never push untested, buggy, or unresponsive builds.

---

## 1. Mandatory Git Author & Committer Identity

Every commit deployed to `https://github.com/De-ORaCle/me` **MUST** use this exact author and committer identity:

- **Name:** `Bukola Olapade`
- **Email:** `benjaminolapade@gmail.com`

### Configure & Verify Local Git Identity
Run before committing:

```powershell
git config user.name "Bukola Olapade"
git config user.email "benjaminolapade@gmail.com"

# Verify:
git config --get user.name
git config --get user.email
```

When committing via automation or CLI, explicitly pass the identity flags as an extra safeguard:

```powershell
git -c user.name="Bukola Olapade" -c user.email="benjaminolapade@gmail.com" commit -m "..."
```

**Mandatory Post-Commit Identity Check (before `git push`):**

```powershell
git log -1 --format="%an <%ae> | %cn <%ce>"
```

Expected output:

```text
Bukola Olapade <benjaminolapade@gmail.com> | Bukola Olapade <benjaminolapade@gmail.com>
```

If either author or committer does not match, amend immediately before pushing:

```powershell
git -c user.name="Bukola Olapade" -c user.email="benjaminolapade@gmail.com" commit --amend --reset-author --no-edit
```

---

## 2. Mandatory Pre-Deployment Quality & Responsiveness Gates

Every single gate below must pass with **zero failures** before pushing to `origin/main`:

### Gate 1 — Static Type Safety
```powershell
npx tsc --noEmit
```
- Must exit with code `0` and zero TypeScript errors.

### Gate 2 — Clean Production Build
```powershell
npm run build
```
- Must exit with code `0`, generate `dist/` cleanly, and report zero missing asset imports or bundler warnings that break runtime rendering.
- Note: Avoid running `npm run build` simultaneously with an active `npm run dev` file watcher on stale `.vite` caches; verify cleanly.

### Gate 3 — Privacy, NDA & Repository Hygiene Audit
Verify `git status` and staged files before committing:
- **Zero secrets / env files:** No `.env`, `.env.local`, API tokens, or private keys.
- **Zero ignored build/dev state:** No `node_modules/`, `dist/`, `.astro/`, `.astro/ballot-votes.json`, or `old portfolio/` backup directory.
- **Strict NDA & privacy boundaries:**
  - **No phone number** published anywhere on the site.
  - **Infogate Digital Systems:** Text mention only — zero screenshots or visual artifacts.
  - **Vestitude Partners / Project HOPE:** Only cleared public portal views & verified high-level CTO achievements — zero internal subdomains (e.g., `internal.vestitudepartnersltd.com`), zero unannounced partner bank names, private client data, or confidential underwriting terms.
  - **Social separation:** `@themalebukola` (X) stays strictly on After Hours (`/realms`), never on the formal homepage (`/`).

### Gate 4 — Responsive Multi-Viewport QA (Zero Bugs, Zero Overflow)
Inspect the live site across **three breakpoints** before deploying:
1. **Desktop (`1440 × 900`)**
2. **Tablet (`768 × 1024`)**
3. **Mobile (`390 × 844`)**

Verify on every viewport:
- **Zero horizontal overflow:** `document.documentElement.scrollWidth <= window.innerWidth`
- **Zero broken images:** Every `<img>` loads with `complete && naturalWidth > 0`
- **Zero overlapping or clipped UI:** Sticky navigation bar, monumental hero typography, Floating Dossier card, `02 SELECTED WORK` Master Ledger / mobile accordion, project photo sliders, `03 LETTERS`, `04 PATH` + Peer Endorsements, and `05 CONTACT` footer all reflow cleanly.

### Gate 5 — Interactive Flows & Zero Console Errors
Verify in a real browser with DevTools console monitoring:
- **Zero console errors** and **zero uncaught page exceptions**.
- **Hero Orion Belt stars** (`01 ALNITAK`, `02 ALNILAM`, `03 MINTAKA`) and **Archetype Lens tabs** (`00 TRIAD` / `01 SOLDIER` / `02 POET` / `03 KING`) switch modes cleanly.
- **Project Media Sliders** (`Electpoll`, `Vestitude`, `GDG UI & TechQuest`, `Martech.ng`, `Booth`, `Signscribe`, etc.) step smoothly with readable captions.
- **Interactive Sandboxes** (`Electpoll Ballot`, `Vestitude CTO Achievements`, `AuraUI`, `ShreDDR`, `Gestura & Devisor`) function without error.
- **`⌘K` Command Deck** opens, filters, navigates with keyboard, and answers dossier questions accurately.
- **Daylight Newsprint ↔ Observatory Charcoal** (`☾ ORION / ☀ DAY`) surface transition works cleanly with readable contrast in both modes.
- **CV PDF download links** resolve to valid files in `public/cvs/`.

### Gate 6 — Session Documentation & Final Identity Check
- Append deployment summary to `docs/SESSION_LOG.md`.
- Confirm `git remote -v` points to `https://github.com/De-ORaCle/me.git`.
- Run `git log -1 --format="%an <%ae> | %cn <%ce>"` and confirm `Bukola Olapade <benjaminolapade@gmail.com>`.

---

## 3. Standard Deployment Sequence

```powershell
# 1. Verify TypeScript & clean production build
npx tsc --noEmit
npm run build

# 2. Verify responsive layout & zero console errors across Desktop (1440px), Tablet (768px), Mobile (390px)

# 3. Verify Git identity & remote
git config user.name "Bukola Olapade"
git config user.email "benjaminolapade@gmail.com"
git remote -v

# 4. Stage, review diff, commit, verify author/committer, and push
git status
git add .
git -c user.name="Bukola Olapade" -c user.email="benjaminolapade@gmail.com" commit -m "Deploy: <concise description>"
git log -1 --format="%an <%ae> | %cn <%ce>"
git push origin main
```
