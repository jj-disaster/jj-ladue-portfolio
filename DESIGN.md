# Design Notes — JJ LaDue / jj_disaster

Portfolio for **JJ LaDue**, LA-based new media artist and creative technologist
(*jj_disaster*). This document records the design goals, the visual system, the
per-page blueprints, the motion rules, and the decisions made across review
rounds. Operational instructions (run / build / deploy) live in `README.md`.

---

## 1. Design goals

1. **Artist first, portfolio second.** Artwork and the name carry the page;
   interface chrome recedes to hairlines, small type and generous paper.
2. **Minimal and elegant, not generic.** A gallery-white, typographic system
   with one deliberate accent and one signature interaction — no template
   clichés (see §10).
3. **One strong idea:** the name lock-up `JJ / LADUE` is the hero of the Work
   page; on interaction it becomes `JJ_ / DISASTER` (the artist's handle
   `jj_disaster`).
4. **The artist's own visual language bleeds through.** Particle renders from
   the artist's TouchDesigner work become paper-on-ink backdrops under every
   main page, inverted to black particles on gallery paper.
5. **Mobile is a first-class view.** On first open on a phone, the artist's
   name sits centred mid-screen; the Work mosaic, About and Contact are each
   arranged for one-handed scanning.
6. **Motion is felt, not performed.** Short, compositor-friendly, purposeful
   transitions; nothing animates in on page load; `prefers-reduced-motion` is
   honoured everywhere.
7. **Fast, static, dependency-light.** Next.js static export, self-hosted
   variable fonts, no animation libraries; deploys as plain files to GitHub
   Pages.
8. **Editable by the artist.** All copy, catalogue order and contact details
   live in one typed file (`src/lib/content.ts`); design tokens sit at the top
   of `src/app/globals.css`.

---

## 2. Concept — "Paper & Projection"

- **Paper:** the site is a gallery sheet — `#F2F2EE` warm-white, ink-black type,
  hairline rules, borderless plates, no cards, no shadows.
- **Projection:** a single blue (`#1E46FF`, from the blue light in the work) is
  saved for *events*: the `DISASTER` word in the name lock-up, the `»` mark, the
  selected nav underline state, hover colour on Contact words, and links.
- **Particles:** the artist's particle-system renders are inverted
  (white-on-black → black-on-paper) and layered behind Work, About and Contact
  as a zoomed, slowly drifting field that fades into paper at the screen edges.
  Work pages stay on clean paper for focus on the piece.

---

## 3. Visual system

### Colour tokens (`:root` in `src/app/globals.css`)

| Token | Value | Role |
|---|---|---|
| `--paper` | `#F2F2EE` | gallery paper; page ground |
| `--ink` | `#141413` | text, rules, name |
| `--ink-soft` | `#66665F` | meta, captions, nav at rest |
| `--rule` | `rgba(20,20,19,.16)` | hairlines, plate borders, logo-wall grid |
| `--light` | `#1E46FF` | projection blue — interactive events only |

No gradients except hairlines/gradient masks used for image edge feathering
and the backdrop's paper-fade vignette.

### Typography

Self-hosted via `@fontsource-variable`; no external font requests.

- **Display — Bodoni Moda Variable** (`"opsz" 96, "wght" ~460–560`, italic for
  emphasis): name lock-up, Work detail titles, Experience heading and logo
  wordmarks, Contact words, 404 title, epigraph.
- **Text — Schibsted Grotesk Variable**: navigation, footer, bio, captions,
  contact meta, small labels, some wordmarks (`tiat`, `SPECTRA STUDIO`,
  `J-WORD`, `CalArts` note).
- Sizes are fluid `clamp()`s; body copy sits at ~15.5–17.5px with 1.55–1.62
  line-height; display type is tight-tracked (`-0.025em` to `-0.03em`).

### Spacing & layout

- `.shell`: max-width 1760px, side padding `clamp(16px, 3.2vw, 52px)`.
- Grid gutter token `--gap: clamp(10px, 1.4vw, 22px)`; header height
  `--head-h: clamp(58px, 4.6vw, 78px)`.
- Primary layouts use a **12-column grid** (Work mosaic, About panels); gutters
  and page margins supply the "paper around" every plate.
- Surfaces are flat: 1px `--rule` borders for plates and the logo wall, no
  border-radius on content, no drop shadows.

---

## 4. Global shell

- **Header:** centred nav `Contact · Work · About` (order fixed from the
  original sketch). The active route is tracked with `aria-current="page"` and
  shown as ink text plus a 1.5px underline that wipes from the left.
  Hover styles are gated to `@media (hover: hover)`; tap highlight is
  suppressed, so links cannot remain "stuck" highlighted on touch after
  navigation.
- **Footer:** hairline top rule; `© 2026 JJ LaDue` left, `Los Angeles,
  California` right (stacks on small phones).
- **Backdrop:** every main page renders `<PageBackground name="…">` as a fixed
  layer (`z-index: -1`) behind content; page background is `--paper` and body
  background is transparent so the layer shows through.

---

## 5. Page blueprints

### Work — `/`

**Hero name lock-up**
- Centred above the gallery on desktop and mobile. On phones the hero is a
  full first screen (`min-height: calc(100svh - header)`), so `JJ / LADUE` is
  the first thing seen, mid-screen, before scrolling to work.
- `JJ LADUE`, all caps, both lines centred; both words overlap in one grid cell
  so nothing shifts when the word changes.
- On hover, keyboard focus, or tap-pin: a black `_` wipes in after `JJ` and
  **LADUE dissolves into DISASTER** in projection blue, per letter
  (see §6.1).
- Full accessible name `JJ LaDue, also known as jj_disaster` on an
  `aria-pressed` toggle button inside the `<h1>`; tap toggles the pinned state.

**Mosaic — 12 columns, three balanced rows (desktop ≥ 900px)**
Every plate has similar visual weight: no piece dominates or reduces to a
thumbnail.

| Row | Order (left → right) | Notes |
|---|---|---|
| 1 | **Guest Book** (portrait, 3 cols) · **Mist Migration** (wide landscape, 6 cols) · **Void** (portrait, 3 cols) | Mist Migration sits near the top of both the mosaic and the works list. |
| 2 | **fountain-to-be/rain** · **e=g=g=s=c=r=e=e=n=s** · **J-Word** (4 cols each, near-square triptych) | 3:2 sources cropped into a consistent row height. |
| 3 | **Machine Lab Show** | Full-width, uncropped `2560/360` panorama as a closing particle horizon. |

- **Order in `works`:** Guest Book → Mist Migration → Void →
  fountain-to-be/rain → e=g=g=s=c=r=e=e=n=s → Machine Lab Show → J-Word.
  This drives the detail-page "next work" chain too.
- **Plate treatment:** borderless cover-cropped images; each has a subtle
  edge feather (CSS mask on all four sides, ~6–14px) so the image dissolves
  into the particle paper behind it instead of ending on a hard rectangle.
  Crop focus is tuned per work (`object-position`).
- **Hover / focus:** plate grows **2 %** (`scale(1.02)`), remains within the
  surrounding paper gutters, and reveals a small paper gallery-label chip
  (title + year, ink on paper) bottom-left. Captions are always visible on
  touch devices (`@media (hover: none)`).
- **Touch:** no hover scaling; tapping opens the work detail.

**Mobile mosaic (< 900px, DOM reading order)**
- Mist Migration (full width, 3:2) →
- Guest Book & J-Word (pair, 4:5) →
- Void (full width, 4:3) →
- e=g=g=s=c=r=e=e=n=s (full width, 3:2) →
- fountain-to-be/rain (full width, 3:2) →
- Machine Lab Show (full width, 4:1).

### Work detail — `/work/[slug]/`

- Back link (`← Work`), display-serif title left and year right, plates stacked
  centred on plain paper (`max-height: min(84vh, 1100px)`, no crop, no backdrop
  so the work is viewed clean).
- Void shows both images (`void.jpg`, `void-alt.jpg`).
- "Next work" pager at bottom right: small label + display-serif title, hover
  turns blue; follows `works` order.
- Statically generated for every slug via `generateStaticParams`; unknown slugs
  render the 404.

### About — `/about`

**Editorial structure**
1. **Epigraph** — `»` (projection blue) + one italic Bodoni line drawn from
   the bio: *"The elegance of a medium is in the forms hidden inside it."*
   Editable via `profile.valueLine`.
2. **Bio + Head Shot plates** — equal halves of the 12-column grid on desktop
   (cols 1–6 / 7–12), same height, flush to both page margins. Bio sits in a
   hairline-bordered paper plate with `text-wrap: pretty`; the head shot fills
   the right plate edge-to-edge as a landscape crop of the square photo
   (`object-position: 50% 42%`), keeping the face centred.
3. **Experience** — italic Bodoni heading + hairline **typographic logo wall**:
   - Desktop 4-column grid: **CalArts** centred across cols 2–3 (two rows) with
     note "Creative Computing, graduating 2028"; left column `tiat` (top),
     `SPECTRA STUDIO` (bottom); right column `Water & Power` (top),
     `Cevera Yoon` (bottom); **J-WORD** as a full-width band below with note
     "Visual half of the audiovisual group".
   - Real logo files were never supplied — these are deliberate typographic
     stand-ins; swap the `.wm-*` spans for SVG/PNG marks in the same cells.

**Mobile / tablet (< 900px)**
- Panels stack as one column capped at **600px** (prevents over-wide bio lines
  on tablets): bordered bio card → compact **4:3 landscape head shot** (replaces
  the former oversized 4:5 portrait).
- Experience logo wall becomes 2 columns, keeping the desktop pairing:
  CalArts full-width row, then `tiat | Water & Power`, then
  `SPECTRA STUDIO | Cevera Yoon`, then the J-WORD band stacked left.
- Spacing between epigraph → panels → Experience → wall is tightened on
  mobile.

**Backdrop:** `about.jpg` (inverted `postershit.7`).

### Contact — `/contact`

- One large hairline-framed plate (`min-height: clamp(420px, 64vh, 780px)`)
  holding three oversized rows separated by hairlines: **Email**,
  **Instagram**, **Resume** — each word in large Bodoni, meta right-aligned.
- Row hover/focus: word shifts right slightly and turns projection blue; meta
  darkens and the arrow nudges up-right.
- Behaviour: Email → `mailto:`, Instagram → new tab, Resume → PDF in new tab
  (`asset()` prefixed); external links include sr-only "(opens in a new tab)".
- Mobile (< 640px): meta drops under each word, left-aligned; plate min-height
  56vh.

**Backdrop:** `contact.jpg` (inverted `postershit.8`).

### 404

Centred-ish minimal page: display-serif "Nothing here.", short note, underlined
"Back to work" link. Exported as `404.html`, which GitHub Pages serves for
unknown paths.

---

## 6. Motion & interaction rules

### 6.1 Name lock-up (the signature interaction)

**Behaviour:** hover, keyboard focus, or tap-pinned (`aria-pressed="true"`)
switches `LADUE` → `DISASTER`. On touch, tapping toggles the pin. The `_` after
`JJ` is ink black; `DISASTER` is projection blue.

**Final animation — soft projected dissolve** (the second of three explored;
kept after the sharper split-flap flip was tried and rejected):
- Each letter of `LADUE` lifts slightly (`translateY(-0.14em)`), blurs to
  `0.06em` and fades out (`opacity → 0`), staggered left → right.
- Each letter of `DISASTER` resolves from `translateY(0.14em)`,
  `blur(0.06em)`, `opacity 0` to flat, sharp, full opacity, staggered left →
  right with a slightly longer wave.
- Underscore bar is out of flow so nothing shifts; it wipes in with
  `scaleX(0 → 1)` from the left, stays ink black, and retracts on exit.
- Only `transform`, `opacity` and `filter` animate; both words share one grid
  cell so layout never reflows. Reduced motion collapses it to an instant swap.
- **Rejected alternatives:** (1) per-letter slot-machine roll with RGB glitch;
  (3) per-letter 3D split-flap flip, with and without fade — both tried live
  and reverted.

### 6.2 Plates

- 2 % scale-up on hover/focus (reduced from 4.5 % in review), over 0.55s
  `var(--ease)`; growth sits inside the paper gutters.
- Label chip fades/slides up in 0.3–0.5s; always visible on `(hover: none)`.
- Edge feather is a static CSS mask on the image; it travels with the plate as
  it scales.

### 6.3 Backdrops

- **Inversion:** each backdrop is generated from a white-on-black particle
  render with `scripts/invert-backgrounds.py` — luminance mapped to an ink
  alpha over `--paper`, removing the noise floor:
  - about ← `postershit.7.jpg`
  - contact ← `postershit.8.jpg`
  - work ← `postershit.10.jpg`
- **Zoom:** rendered fixed at 132 % of the viewport, centred, so it always
  bleeds past every edge.
- **Edge fade:** fixed `::after` radial paper gradient dissolves particles into
  paper toward screen borders/corners; centre stays clear.
- **Scroll drift:** the field moves *in the same direction* as the page, at a
  fraction of scroll speed (image translateY from +10 % of its height at the
  top to −10 % at the bottom; roughly 0.25–0.35× page speed, never 1:1).
  - Modern browsers: CSS scroll-driven animation
    (`animation-timeline: scroll(root block)`, `animation-fill-mode: both`),
    running on the compositor thread — smooth on phones.
  - Fallback for browsers without scroll timelines: rAF-throttled scroll
    listener on desktop pointers only; touch devices keep the zoomed field
    still instead of juddering.
  - Reduced motion: animation disabled, centred static field.

### 6.4 Other touches

- Nav underline wipe 0.4s on hover (hover-capable devices only) and on
  `aria-current`; `:focus-visible` shows the underline as well as the outline.
- Contact rows shift/blue on hover/focus; pager title turns blue.
- Global reduced-motion block shortens transitions/animations to ~0 and turns
  off tile scaling and backdrop drift.
- No entrance/scroll-reveal animations on content; the page is fully present on
  load.

### 6.5 Interaction device handling

- `@media (hover: hover)` wraps hover-only affordances (nav hover, tile hover
  scale, backdrop drift is gated by pointer type in JS fallback); `@media
  (hover: none)` reveals tile captions permanently and suppresses sticky hover.
- Links/buttons set `-webkit-tap-highlight-color: transparent`.

---

## 7. Responsive rules

| Breakpoint | Behaviour |
|---|---|
| `≥ 900px` | 12-column Work mosaic (3 rows); Work hero centred; About panels 6/6; logo wall 4-col + band; Contact rows single line word + right meta. |
| `≤ 899px` | Work mosaic reflows to mobile order (row explicit grid placements dropped); Work hero full first screen; About stacks (panels max-width 600px, bio card, 4:3 head shot); logo wall 2-col with paired columns; Viewport-based clamp typography scales down. |
| `≤ 640px` | Contact rows stack word over meta; contact plate min-height 56vh; footer stacks. |
| Hover capability | Hover effects only where hover exists; touch gets labels + tap states. |
| Motion preference | `prefers-reduced-motion: reduce` → static backdrop, no tile scale, instant name swap. |

Fluid type/spacing (`clamp()`) handles everything between breakpoints; layout
containers are width-constrained (`.shell` max 1760px, About mobile stack max
600px).

---

## 8. Accessibility

- Landmarks: `<header>` with `<nav aria-label="Primary">`, `<main>`,
  `<footer>`; pages use one `<h1>` (name lock-up on Work, work title on detail,
  display titles on About/Contact/404).
- Nav uses `aria-current="page"`; focus is visible via `:focus-visible` outline
  (`2px solid var(--light)`).
- Name lock-up is a real `<button>` with `aria-pressed`, labelled
  "JJ LaDue, also known as jj_disaster"; decorative letter spans are
  `aria-hidden`, so screen readers always hear the full identity (both visible
  and hidden words are hidden from AT; the button label carries it).
- Mosaic tiles are links with descriptive `aria-label`s ("View {title},
  {year}"); images are decorative (`alt=""`) since labels carry the title.
- Artwork/hero images have written alt text in `content.ts` (including the
  Mist Migration, Void, J-Word etc. descriptions); the headshot has alt text;
  backdrops and caption chips are `aria-hidden`/empty alt.
- Touch targets: nav links padded, tiles large; caption chips don't trap
  pointers (`pointer-events: none`).
- Motion honours reduced-motion (including scroll-driven timelines).
- Contrast: ink and ink-soft on paper exceed AA for their sizes; projection
  blue is used for large display/word interactive states.

---

## 9. Content model & placeholders

All copy and catalogue data live in `src/lib/content.ts`:
`works` (array, order = mosaic pairing + next-work chain), `profile`
(`valueLine`, `bio`, `headshot`, `experience`, `contact`).

**Placeholders to replace before launch (flagged in code/README):**
- **Email** `hello@jjdisaster.com` (`profile.contact.email`).
- **Resume** `public/resume.pdf` is a placeholder one-page PDF.
- **Instagram** `@jj_disaster` / URL assumed (`profile.contact`).
- **Experience logos** are typographic wordmarks (font stand-ins) awaiting real
  marks; keep `.logo-cell--*` structure and replace `.wm-*` contents.
- **Value line** (About epigraph) was written from the bio — edit freely.
- **Work metadata**: titles and years only; no medium/description supplied, so
  none shown (add to `works` if wanted).
- **Bio** kept verbatim from the supplied text, with "Calarts" normalised to
  "CalArts" and curly apostrophes.

---

## 10. Non-goals / clichés deliberately avoided

- No cream + terracotta palette, no near-black background with acid-green
  accent, no purple gradients, no glassmorphism, no three-card SaaS feature
  rows, no rounded cards or drop-shadow stacks.
- No all-caps eyebrow labels above every section, no middot meta strings
  (`Los Angeles · Artist · 2026`), no stats rows.
- No GSAP/Motion/Framer dependency; no scroll-triggered fade-up entrances.
- No smooth-scroll hijacking, no scroll-jacking, no 1:1 parallax, no hover-only
  information on touch.
- No dark full-bleed sections; paper stays light throughout.

---

## 11. Decision log (review rounds)

1. **Initial build from wireframes** — "Paper & Projection" system, 4 work
   images + Mist Migration added later; centred nav order Contact / Work /
   About; Work mosaic following sketch rows; About epigraph + Bio/Head Shot
   plates + Experience wall; Contact 3-row plate; static export.
2. **Mist Migration added** — supplied `IMG_9217.jpg` optimised (2240×1493)
   into `public/media/works/mist-migration.jpg`; new work in catalogue, mosaic
   and detail route.
3. **Mosaic rework (user critique)** — sketch layout wasn't working: replaced
   with balanced 12-col gallery (no oversized or tiny tiles), centred name on
   desktop and as full-first-screen hero on mobile, `_` on hover, centred
   header, paper gutters around plates, 2 % hover growth, caption chips, removed
   duplicate Void crop from mosaic.
4. **Particle backdrops** — artist's 3 particle renders inverted to black on
   paper, mapped About=1st, Contact=2nd, Work=3rd; fixed layer behind content,
   `PageBackground` component.
5. **Backdrop evolution** — zoomed 132 %, slow scroll drift (same direction as
   page), edge fade into paper, then inverted scroll direction; compositor
   scroll-driven animation for mobile smoothness with safe fallback.
6. **Name transition iterations** — (1) per-letter roll + RGB glitch →
   (2) soft per-letter blur/fade dissolve (kept) → (3) sharp per-letter 3D
   split-flap flip, then flip + fade → reverted to (2).
7. **Mosaic plate edges** — subtle four-side mask feather so plates dissolve
   into the particle paper.
8. **Mist Migration order** — moved to second in `works` and row-1 centre in
   the mosaic (near the top; leads mobile list) so it's seen early.
9. **Tile hover** — reduced growth from 4.5 % to 2 %.
10. **About cleanup** — desktop bio/head shot now equal halves flush to
    margins; mobile single max-600px column with compact 4:3 head shot; logo
    wall paired columns on mobile; tightened spacing.
11. **Mobile polish** — smooth compositor backdrop drift; hover styles gated to
    hover-capable devices so tapped nav links no longer stay highlighted;
    tap-highlight suppressed.
12. **Deployment** — public GitHub repo `jj-disaster/jj-ladue-portfolio`,
    GitHub Actions build with `PAGES_BASE_PATH=/jj-ladue-portfolio` and Pages
    deploy at `https://jj-disaster.github.io/jj-ladue-portfolio/`.

---

## 12. Implementation map

| Concern | Where |
|---|---|
| Design tokens, all layout & motion CSS | `src/app/globals.css` |
| Name lock-up content & pin state | `src/components/NameLockup.tsx` |
| Backdrop component + fallback drift | `src/components/PageBackground.tsx` |
| Nav active state | `src/components/SiteNav.tsx` |
| Footer | `src/components/SiteFooter.tsx` |
| Work mosaic + order | `src/app/page.tsx` |
| Work detail (static routes) | `src/app/work/[slug]/page.tsx` |
| About | `src/app/about/page.tsx` |
| Contact | `src/app/contact/page.tsx` |
| 404 | `src/app/not-found.tsx` |
| All copy / works / contact data | `src/lib/content.ts` |
| Sub-path asset prefix | `src/lib/asset.ts`, `next.config.ts` |
| Invert backdrop generator | `scripts/invert-backgrounds.py` |
| Backdrops / work images | `public/media/backgrounds/`, `public/media/works/` |
| Deploy workflow | `.github/workflows/deploy.yml` |

Design tokens are the source of truth for colour, type and easing; page
components carry no visual logic beyond class names and data.
