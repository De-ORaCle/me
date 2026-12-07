# Old Portfolio Audit (v1, ~2024)

> **Location:** `/old portfolio` · **Live:** bukolaolapade.netlify.app / bukola.olapade.me
> **Purpose:** Note what to keep, fix, and leave behind so v2 is a deliberate step up.

## 1. What it is
- A single-page static site (HTML/CSS/JS) built on a **purchased/free template** (StyleShout-style: `s-intro`, `s-about`, `s-works`, Swiper, GLightbox, preloader).
- Fonts: **Castoro** (serif display) + **Public Sans** (body). Mostly greyscale palette.
- Sections: Intro → About → Selected Works (6) → Testimonials (5) → Numbers (4 counters) → Contact/Footer.
- Title / positioning: *"Creative Technologist based in Ibadan"*, with the body copy focused on **product design**.

## 2. What worked ✅
| Strength | Keep in v2? |
|---|---|
| Clear, conventional structure that recruiters can scan quickly | ✅ keep the scannability in the formal view |
| Good SEO hygiene: OG/Twitter cards, JSON-LD `Person` schema, canonical URL | ✅ carry over and improve |
| Strong testimonials with real names, roles and photos | ✅ reuse, and add newer ones |
| Case studies with real-world context (Electpoll's 8,000+ voters) | ✅ |
| Downloadable CV in the hero | ✅, but make it hat-aware (3 CVs) |
| A warm, confident professional headshot | 🟡 reuse for now |

## 3. What's outdated or weak ⚠️
| Issue | Why it matters | Fix in v2 |
|---|---|---|
| **Positioned only as a product designer** | Leaves out CTO, AI automation, full-stack, writing | A "many hats" structure |
| **Template-based** | For a *design engineer*, the portfolio itself is the most important work sample. A template signals "didn't build this" | Custom-designed and custom-built; the build quality becomes part of the case |
| **Stale data** | "20+ elections" (now 50+); education year; no 2025–26 roles | Content refresh (see [content-inventory.md](content-inventory.md)) |
| **Vanity / unverifiable metrics** | "95% positive feedback", "30k+ lines of code" read as filler to experienced reviewers | Use verifiable impact numbers (50+ elections, 1,000+ students, 300+ members) |
| **No personality** | Nothing about the writing, the "Oracle" identity, music or games | The fun view, plus small personality touches in the formal view |
| **Third-person "About" copy** | Feels distant and generic ("Bukola knows how to bring a project to life…") | First-person voice that matches his Substack |
| **Case studies live off-site** (Hashnode / Figma links) | Visitors bounce off the site; the experience is inconsistent | On-site case study pages (and keep Hashnode as canonical cross-posts if wanted) |
| **Heavy, unoptimised assets** | intro-bg.jpg ≈ 1.7 MB, plugins.js ≈ 216 KB, gallery images up to 1.7 MB | Modern image pipeline (AVIF/WebP, responsive sizes); matters for visitors on mobile data |
| **Typos** | "Deleivered", "Dveloper", "invlved", "Entreprises" | Copy proofreading pass |
| **Phone number published** | Spam / privacy risk | Email + contact form + LinkedIn only |
| **Bugs** | Electpoll "url" in JSON-LD points to electpoll.com rather than the portfolio; mixed og:url domains | Clean metadata |

## 4. Lessons for v2
1. **Scannability first** in the formal view: a recruiter should get *who / what / proof / contact* in under 10 seconds.
2. **The site is the strongest case study.** Every interaction should show design-engineering craft.
3. **Show, don't claim.** Use live demos, real numbers, and real artefacts instead of adjectives.
4. **One voice.** The Substack voice is distinctive, and the portfolio should sound like the same person.
