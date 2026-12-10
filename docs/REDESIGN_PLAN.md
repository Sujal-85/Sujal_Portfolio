# Portfolio v2 — Redesign Plan & Agent Contract

This file is the single source of truth for the redesign. Every agent reads it
first and follows it exactly. If something is unclear, choose the option that
is simpler, flatter and calmer.

---

## 1. Creative direction — "The Studio Ledger"

A portfolio that feels like a **premium design studio's printed annual report**
brought to life: editorial typography, a strict grid, hairline rules, numbered
sections, and motion that feels *physical* (weight, inertia, precise easing) —
never flashy.

Principles
1. **No gradients. Anywhere.** No `linear-gradient`, `radial-gradient`,
   `conic-gradient`, gradient text, or glow shadows. Only flat solid colours.
   (Search the code for `gradient` before finishing — it must return nothing in
   new files.)
2. **Type is the hero.** Huge display type, tight tracking, generous space.
3. **One accent colour**, used rarely (≤ 5% of any screen).
4. **Hairlines over boxes.** Sections are divided by 1px rules, not cards with
   shadows. No glassmorphism / backdrop blur except the nav bar.
5. **Motion with purpose.** Every animation reveals content or confirms
   an action. Easing `cubic-bezier(.22,1,.36,1)` ("expo-out"), 600–1100 ms.
6. **Respect users.** `prefers-reduced-motion` disables all non-essential
   motion. Everything works without JS (content visible by default; JS adds
   the `.js` class on `<html>` and only then hides elements for reveals).

### Colour tokens (flat)
| Token | Value | Use |
|---|---|---|
| `--ink` | `#0E0E0E` | page background (dark) |
| `--ink-2` | `#161616` | raised surfaces |
| `--line` | `#2A2A2A` | hairlines |
| `--paper` | `#F2EFE9` | main text; also the light "paper" sections bg |
| `--paper-ink` | `#141414` | text on paper sections |
| `--muted` | `#8C8A86` | secondary text |
| `--accent` | `#FF5B1F` | signal orange — links hover, dots, status, cursor |
| `--ok` | `#3DDC97` | "Live" status dot only |

Each project also has one flat **brand colour** (`color` in data) used as the
solid background of its cover and case-study hero.

### Typography (Google Fonts)
- Display: **"Instrument Serif"** (400, italic) — headings, big numbers.
- Sans: **"Inter Tight"** (400, 500, 600) — body, UI.
- Mono: **"JetBrains Mono"** (400, 500) — labels, meta, indexes, tags.

Scale (clamp-based, fluid):
`--fs-hero: clamp(3.5rem, 11vw, 11rem)`, `--fs-h1: clamp(2.75rem, 7vw, 6.5rem)`,
`--fs-h2: clamp(2rem, 4.5vw, 4rem)`, `--fs-h3: clamp(1.35rem, 2vw, 1.75rem)`,
`--fs-body: 1.0625rem`, `--fs-small: .875rem`, `--fs-mono: .75rem` (uppercase,
letter-spacing .08em).

### Layout
- 12-col grid, `max-width: 1440px`, side padding `clamp(20px, 4vw, 56px)`.
- Section rhythm: `padding-block: clamp(96px, 14vw, 200px)`.
- Every section starts with a **section label row**:
  `(02) — Selected Work ............................ 2022 — 2026`
  (mono, muted, with a 1px rule beneath).

### Signature interactions
1. **Intro curtain**: solid `--paper` panel with the name counting 0→100, then
   slides up (clip-path). Only on first visit per session (`sessionStorage`).
2. **Split-line reveals**: headings split into lines; each line slides up from
   a mask (`overflow:hidden` wrapper), stagger 80 ms.
3. **Custom cursor**: 10px accent dot + 48px ring following with lerp; over
   `[data-cursor="view"]` it grows into an 88px paper circle with the word
   "View" in mono. Disabled on touch devices.
4. **Magnetic buttons** (`[data-magnetic]`): move toward pointer up to 12px.
5. **Work index with floating preview**: on the home page, the project list is
   a big typographic table (index · name · type · year). Hovering a row shows a
   floating cover card that follows the cursor (desktop). Mobile shows cards.
6. **Page transitions**: clicking an internal link drops a solid `--accent`
   panel (clip-path from bottom), navigates, and the next page lifts it.
7. **Marquee**: services/stack marquee in big serif italic, speed reacts to
   scroll velocity.
8. **Counters**: numbers in the stats row count up when visible.
9. **Smooth scroll**: Lenis + GSAP ScrollTrigger.

---

## 2. Tech & file architecture

Static site (GitHub Pages, custom domain in `CNAME` — do not touch `CNAME`,
`.nojekyll`, `Sujal_Resume.pdf`, `backend/`).

Libraries via CDN only: GSAP 3.12 + ScrollTrigger, Lenis 1.x. No jQuery, no
Bootstrap in new pages. EmailJS stays for the contact form (same keys:
publicKey `SJffOjr6XEwP6yeyX`, service `service_mkn9nin`, template
`template_rn3sodg`, same param names `to_name, from_name, from_email,
subject, message`).

```
index.html            Home (rewritten)
projects.html         Work index — all projects, filterable (rewritten)
project.html          Case-study template; renders ?p=<slug> from data (new)
single.html           Replace with a tiny redirect to projects.html
css/core.css          Tokens, reset, typography, grid, shared components (new)
css/home.css          Home-only styles (new)
css/work.css          projects.html + project.html styles (new)
js/core.js            Shared behaviour: lenis, cursor, magnetic, reveals,
                      intro, page transition, nav, marquee, counters (new)
js/projects-data.js   window.PROJECTS = [...] — all project content (new)
js/home.js            Home-only: work-index hover preview, contact form
js/work.js            Renders projects.html grid + project.html case study
images/projects/<slug>/...   screenshots (cover.jpg etc.)
```
Old files in `css/`, `js/`, `fonts/`, `scss/` stay in the repo (harmless) but
new pages must not load them.

### Shared component class names (contract between agents)
Defined in `css/core.css` / `js/core.js`; pages only use them:
- Layout: `.container`, `.grid` (12 col), `.section`, `.section--paper`
  (light paper section), `.section-label` (label row: `<span class="idx">(02)</span><span>Selected Work</span><span class="meta">2022 — 2026</span>`).
- Type: `.display` (serif hero), `.h1`, `.h2`, `.h3`, `.lead`, `.mono`, `.muted`, `.italic`.
- Reveal hooks: `[data-split]` (split heading into lines and reveal),
  `[data-reveal]` (fade-up block), `[data-reveal-stagger]` (children stagger),
  `[data-count="100"]` (counter, optional `data-suffix="+"`),
  `[data-parallax="0.15"]` (image parallax), `[data-magnetic]`,
  `[data-cursor="view"]`, `[data-marquee]` (marquee track).
- UI: `.btn` (pill, 1px border, fills with paper on hover — fill slides up),
  `.btn--solid` (paper bg, ink text), `.link-line` (underline grows on hover),
  `.tag` (mono chip, 1px border), `.status` + `.status--live|--building|--concept`
  (dot + label), `.rule` (1px hr).
- Chrome: `<header class="nav">` with `.nav__logo`, `.nav__links`, `.nav__cta`,
  `.nav__burger`; `<div class="menu">` full-screen mobile menu;
  `<div class="cursor"><span class="cursor__dot"></span><span class="cursor__ring"><em>View</em></span></div>`;
  `<div class="transition"></div>`; `<div class="intro">…</div>` (home only);
  `<footer class="footer">`.
- `js/core.js` exposes `window.Core = { lenis, refresh(), initReveals(root) }`
  so `work.js` can call `Core.initReveals(container)` after rendering HTML.

### Shared header/footer HTML
Header links: Work (`projects.html`), About (`index.html#about`), Experience
(`index.html#experience`), Contact (`index.html#contact`), CTA "Resume ↗"
(`Sujal_Resume.pdf`). Logo: `Sujal Khedekar` in serif + small accent dot.
Footer: giant serif "Let's build something rare." line, email link
(`khedekarsujay720@gmail.com`), phone `+91 9359742537`, socials (GitHub
`https://github.com/Sujal-85`, LinkedIn `https://www.linkedin.com/in/sujal-khedekar/`,
Play Store `https://play.google.com/store/apps/dev?id=7016254060856930064`,
WhatsApp `https://wa.me/919359742537`), local time in Ratnagiri (IST, live
clock), "© 2026 Sujal Khedekar".

---

## 3. Project data schema (`js/projects-data.js`)

```js
window.PROJECTS = [{
  slug: 'cashly',                 // used in project.html?p=cashly
  name: 'Cashly',
  tagline: 'one-line promise',
  kind: 'Own product' | 'Client project' | 'Freelance' | 'Internship' | 'Academic',
  client: 'Ratnagreen Techno Services' | null,
  status: 'live' | 'building' | 'concept',
  statusLabel: 'Live on Play Store',
  year: '2026',
  role: 'Founder · Design & Engineering',
  platforms: ['Android', 'Web'],
  categories: ['mobile','web','automation','ai'],  // for filters
  color: '#1F3D2B',               // flat brand colour for cover & hero
  textOnColor: '#F2EFE9',
  featured: true, order: 1,
  metrics: [{ value: 100, suffix: '+', label: 'Downloads' }],
  summary: '2–3 sentence overview',
  problem: 'paragraph',
  solution: 'paragraph',
  features: [{ title: '...', text: '...' }],   // 4–8
  stack: ['Flutter','Firebase'],
  process: [{ step: 'Discover', text: '...' }], // 3–4 steps
  outcome: 'paragraph',
  gallery: ['images/projects/x/1.jpg'],        // may be empty
  cover: 'images/projects/x/cover.jpg' | null, // null => typographic cover
  links: [{ label: 'Live site', url: '...' }],
  testimonial: { quote, name, role } | null,
}]
```
When `cover` is null, the UI renders a **typographic cover**: solid `color`
background, project name in huge serif italic, index number and kind in mono,
plus a minimal flat device frame outline. This must look intentional and premium.

---

## 4. Project content (facts — do not invent beyond these)

Order on site (featured first):

1. **Cashly** — Own product · status live · Android (Play Store) · **100+ downloads**.
   Personal money app. Details not available from the repo — write modest,
   generic copy ("track spending, budgets, insights") and mark the object with
   `// TODO(sujal): confirm Cashly features, stack, Play Store link`.
   Stack guess allowed only as `['Flutter','Firebase']` with the same TODO.
2. **WhatsApp CRM** — Own product · live · 2 paying clients currently using it.
   Built on an open-source MIT foundation (wacrm) and extended/deployed for
   clients. Next.js 16, React, TypeScript, Supabase (Postgres + Auth +
   pgvector), WhatsApp Business Cloud API, Tailwind, shadcn/ui, React Flow
   (automation builder), Recharts, Vitest, Docker, MCP server.
   Features: shared team inbox, contacts/tags/custom fields + CSV import, Kanban
   sales pipelines, broadcasts with Meta templates + read tracking, no-code
   automation builder, AI reply assistant + knowledge base (RAG), real-time
   dashboard, roles (owner/admin/agent/viewer), public REST API with scoped
   keys, MCP server, caller reports. Live: https://whatsapp-crm-delta-three.vercel.app
3. **Ratnagreen Techno Services** — Client project · live · organic waste
   management (compost & biogas) company. A full ecosystem:
   (a) Flutter business app (v2.0.7, Play Store `com.ratnagreen.business`):
   orders, billing (PDF invoices), production tasks, biogas & compost
   follow-ups, purchase bills, salary records, admin tasks, customer chat,
   speech-to-text, voice notes, charts, push notifications, over-the-air
   updates (Shorebird / FireOTA), map location picker;
   (b) Node.js WhatsApp backend on Google Cloud Run + MongoDB with n8n flows;
   (c) Website https://www.ratnagreen.in (React + Vite, Tailwind, shadcn, GSAP);
   (d) Admin control hub https://admin.ratnagreen.in.
   Testimonial: Manish Apte — "Sujal digitized our organic waste management
   with incredible efficiency. His integration of WhatsApp API and automated
   workflows completely transformed how we handle customer service."
   Existing images: `images/projects/ratnagreen.jpg`, `images/projects/ratnagreen-static/*`, `images/projects/n8n/ratnagreen*.png`.
4. **SpringOne** — Client project · live · clinic growth & patient-relationship
   platform built for **Spring Clinic**. TanStack Start (React SSR), TypeScript,
   Tailwind, Radix/shadcn, Firebase/Firestore, Node.js backend, Framer Motion,
   Recharts. Modules: patient records, campaigns, automated follow-ups,
   feedback & Google-review collection via QR, WhatsApp messaging, social media
   planner, poster generator, AI assistant, analytics dashboard, database view,
   settings. Live: https://spring-clinic.vercel.app
5. **Weora** — Client project · status building (not fully complete) ·
   "Better meals. Better everyday." Premium home-style meal service for working
   professionals in Hinjawadi, Pune. Landing site + multi-step founding-member
   waitlist questionnaire (diet: Veg / Non-Veg / Jain, frequency, budget),
   server functions sending email via Nodemailer. TanStack Start, Vite,
   Tailwind v4, Framer Motion, Lenis, React Hook Form + Zod. Brand palette:
   ivory, evergreen, terracotta. Live: https://www.weora.in
6. **Delegra** — Own product · status concept · "a small idea" in early
   exploration. No details available: short, honest copy ("an early-stage idea
   I'm exploring — details coming soon") and
   `// TODO(sujal): add Delegra description`.
7. **FlowLink** — Academic (final year major project) · dual-app ecosystem for
   customers, retailers & wholesalers; Flutter, Node.js, Socket.io, Firebase,
   JWT, Google Cloud, Google Maps, Gemini AI analytics, ML Kit OCR, Cloudinary,
   n8n OTP flows; Shorts-style product discovery; cab/auto bookings.
   GitHub https://github.com/Sujal-85/Flowlink. Image `images/projects/flowlink.jpg`.
8. **Prasanna Caterers** — Sponsored college project · live · mess app: meal
   booking, billing, UPI payments; reduced manual work 60%+. Flutter, Firebase,
   MongoDB, Cloud Functions. Play Store `com.finolex.mess`; admin
   https://prasanna-caterers.vercel.app. Testimonial: Sandeep Tambe — "The mess
   management app Sujal developed reduced our manual workload by over 60%. His
   ability to simplify complex billing and booking systems is truly impressive
   for an engineer." Image `images/projects/prasanna.jpg`.
9. **WebTestPro** — Internship · AI web-testing platform: Next.js, Python AI
   agents, n8n, Playwright, Docker, AWS/GCP. Live https://webtestpro.vercel.app.
   Images `images/projects/webtestpro/*`.
10. **Amrapali** — Client · brand website (https://www.amrapalihomestay.in) +
   WhatsApp booking automation in n8n (booking, payment, feedback). Images
   `images/projects/amrapali-static/*`, `images/projects/n8n/amrapali.png`.
   Testimonial: Dr. Prashant Paranjape — "Sujal delivered a stunning brand
   website that perfectly captured our premium vision. His technical expertise
   paired with an eye for modern UI design made him our top choice."

### Profile facts (home page)
Sujal Khedekar · Full Stack Developer, Flutter Engineer & Automation builder ·
Ratnagiri, Maharashtra, India · B.E. IT, Finolex Academy of Management and
Technology (2022–2026, CGPA 9.3) · HSC DBJ College Chiplun 85.5% · SSC
Paranjape Motiwale Highschool 94.2% (School rank 1).
Experience: Full Stack Developer Intern — Aivalytics (Remote), Dec 2025–Present
(scalable modules, 40% faster deploys, AI/ML APIs); Software Engineer Intern —
WebTestPro, Apr–Sep 2025 (UI/UX revamp, +35% mobile responsiveness, Lighthouse
automation); Web Developer Intern — Gadre Infotech, Jun 2024 (team of 6, −25%
server load time, 10+ features).
Services: Full-stack web (Next.js / MERN / TanStack), Flutter apps, WhatsApp &
n8n automation, AI integrations & agents, Cloud & DevOps (GCP/AWS/Docker),
Product UI/UX.
Stack: Flutter, Dart, React, Next.js, TanStack, TypeScript, Node.js, Express,
Python, Flask, Firebase, Supabase, MongoDB, MySQL, PostgreSQL, n8n, Docker,
GCP, AWS, Git, Figma.
Stats: 10+ shipped projects, 5 client businesses, 3 internships, 100+ app
downloads (Cashly), 9.3 CGPA.

---

## 5. Page specs

### Home (`index.html`)
1. **Intro curtain** (see §1).
2. **Hero** — full viewport. Top mono row: "Portfolio ©2026 · Ratnagiri, IN · Available for work ●".
   Giant serif: "Sujal" / *Khedekar* (italic) split across two lines with
   offset alignment. Right column: short lead "I design & engineer products —
   apps, CRMs and automations — for real businesses." + 2 buttons (View work,
   Get in touch). Bottom row: rotating role word (Flutter apps / Web platforms
   / WhatsApp automation / AI agents) and a scroll indicator. Portrait
   `images/bg_1.png` in a tall frame with parallax, grayscale → colour on hover.
3. **Stats strip** — 5 counters separated by vertical hairlines.
4. **(01) About** — paper section. Large serif statement paragraph with a few
   words in italic, plus education timeline in small table form.
5. **(02) Selected Work** — typographic work index table of all featured
   projects (Cashly, WhatsApp CRM, Ratnagreen, SpringOne, Weora, CoachIQ,
   Delegra, Prasanna). Columns: `01` · Name (serif, huge) · kind/client ·
   status dot · year · arrow. Hover: row text shifts right 16px, other rows dim
   to 35%, floating cover follows cursor. Click → `project.html?p=slug`.
   Then "All projects (10) →" link.
6. **Marquee** of services in serif italic separated by `✳`.
7. **(03) Services** — 6 items as a numbered list with expanding rows
   (accordion: click a row → description + tags expand with height animation).
8. **(04) Experience** — timeline rows: period (mono) · role (serif) · company ·
   one-line impact.
9. **(05) Words from clients** — one big quote at a time, serif, with
   prev/next arrows and a progress counter "01 / 04". Auto-advance 7 s.
10. **(06) Stack** — grid of stack names as `.tag`s (no logos), hover accent.
11. **(07) Contact** — paper section: huge "Let's talk." + form (underlined
    inputs, floating labels) + direct links. EmailJS logic as specified.
12. Footer.

### Work index (`projects.html`)
- Header, page hero "Work" (hero size) + count "(10)" superscript.
- Filter row (mono buttons): All · Mobile · Web · Automation · AI; active has
  accent dot. Filtering animates with FLIP (GSAP Flip is optional; a
  fade/scale out-in is fine).
- Toggle view: **Grid** (2-col asymmetric cards, cover + meta) / **List**.
- Cards: cover (image or typographic), name in serif, kind · year · status.
  Hover: cover scales 1.04 inside mask, cursor "View".

### Case study (`project.html?p=slug`)
1. Hero on the project's flat `color`: breadcrumb mono "Work / 03", name huge
   serif, tagline, status dot. Meta grid with hairlines: Role · Client ·
   Platform · Year · Status. Links as buttons.
2. Full-bleed cover with parallax (or typographic cover).
3. Metrics row (counters) if present.
4. Two-column "Overview" — sticky left label, right content: summary,
   problem, solution.
5. Features — numbered grid (01–08) with hairlines; each reveals with stagger.
6. Process — horizontal steps with a line that draws on scroll.
7. Stack — tags.
8. Gallery — images in an editorial layout (1 large + 2 side by side,
   repeat); click opens a minimal full-screen lightbox (Esc / arrows).
9. Testimonial (if any) — big serif quote.
10. Outcome paragraph.
11. **Next project** — full-width block in the next project's colour: "Next —
    <Name>", huge; hover fills; click uses page transition.
- Unknown slug → friendly "Project not found" + link back.
- Set `document.title` to "<Name> — Sujal Khedekar".

---

## 6. Quality bar (QA checklist)
- No console errors on any page; no 404 requests.
- No gradients; no glassmorphism except nav.
- Lighthouse-friendly: images `loading="lazy"`, width/height attrs, fonts
  `display=swap`, meta description, Open Graph tags.
- Responsive: 375, 768, 1280, 1920. No horizontal scroll on mobile.
- Keyboard: focus-visible rings (accent outline), menu & lightbox usable with
  keyboard, Esc closes.
- `prefers-reduced-motion`: no intro, no lenis, no parallax; content visible.
- Works with JS disabled (content readable).

---

## 7. Agent team

The **manager** (main session) owns this plan, assigns work, reviews and
integrates. Specialists work in parallel on separate files:

| Agent | Owns (only edits these) |
|---|---|
| **A. Design-system engineer** | `css/core.css`, `js/core.js` |
| **B. Content & assets strategist** | `js/projects-data.js`, `images/projects/<new slugs>/` |
| **C. Home page builder** | `index.html`, `css/home.css`, `js/home.js` |
| **D. Case-study engineer** | `projects.html`, `project.html`, `single.html`, `css/work.css`, `js/work.js` |
| **E. QA & polish** (after A–D) | any file, small fixes only, with screenshots |


## 8. Owner updates (after v1 of the plan)
- FlowLink removed from the site.
- WebTestPro: cloud is GCP only (no AWS).
- Prasanna Caterers: `status: 'archived'`, label "Retired from production" — app taken down; no store links.
- New: **CoachIQ** — Work POC in progress at the office, status building, order 6 (Delegra moves to 7).
- Status values are now `live | building | concept | archived`; `.status--archived` = muted dot with a strike line.
