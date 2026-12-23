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
   name sits centred mid-screen; the Work index, About and Contact are each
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
| `--rule` | `rgba(20,20,19,.16)` | horizontal hairlines only (footer, pager, contact rows) |
| `--light` | `#1E46FF` | projection blue — interactive events only |

No gradients except the backdrop's paper-fade vignette; artwork edges stay
crisp (no feather masks or edge blur).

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
- The Work index uses a **4-column staggered field** on desktop (≥ 770px) that
  flattens to **one full-width column** below 770px, modeled on Sodeoka's
  column-first archive; About stacks a full-width headshot above an open bio
  column. Gutters and page margins supply the "paper around" every plate.
- Surfaces are flat and **unboxed**: no borders, frames, cards or boxed grids
  around content; only horizontal hairlines separate footer/pager/contact rows.
  No border-radius on content, no drop shadows.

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

**Work index — column-first staggered field (after Sodeoka's Practice archive)**
The layout is an open visual index, not a row-based mosaic: equal-width
columns start on one line and flow independently from there, so their heights
ragged naturally as plates keep their source proportions.

- **Desktop (≥ 770px): 4 equal columns**, grouped into two pairs. The left
  pair is the priority block, read row by row: column 1 **Mist Migration →
  e=g=g=s=c=r=e=e=n=s**, column 2 **fountain-to-be/rain → J-Word**. The right
  pair holds the rest: column 3 **Guest Book**, column 4 **Void**. All four
  columns share the same top line and gap; there are no forced row breaks or
  shared tile heights. (Sodeoka uses 5 columns; 4 keeps JJ's six index works
  balanced without two near-empty columns.)
- **Vertical rhythm:** tight, as on Sodeoka — small captions sit immediately
  below images, and the next plate follows after ~12–16px on desktop (no large
  gaps between rows).
- **Machine Lab Show** closes the page below the column field as a full-width,
  uncropped `2560/360` particle horizon.
- **Captions:** every item has a quiet caption **below** its image — title
  left, year right — always visible (no hover-only chip). This keeps the
  index scannable on every device.
- **Plate treatment:** borderless, uncropped images at their native aspect
  ratios, with crisp full-bleed edges (no feather mask or edge blur). No
  `object-fit` crop.
- **Hover / focus:** the image grows **2 %** (`scale(1.02)`) inside the paper
  gutters and the title turns projection blue.
- **Catalogue order in `works`:** Guest Book → Mist Migration → Void →
  fountain-to-be/rain → e=g=g=s=c=r=e=e=n=s → Machine Lab Show → J-Word.
  This still drives the detail-page "next work" chain; the Work index display
  priority is set separately via column placement + mobile `--order`.
- **Touch:** no hover scaling; tapping opens the work detail.

**Mobile index (≤ 769px): one full-width column**
- Matching Sodeoka's `mobile full_width` switch at 770px, the desktop column
  wrappers unwrap (`display: contents`) and every plate becomes a full-width
  single-column item with its caption below (~8–12px between items).
- Mobile reading order follows priority of importance (alternating formats
  rather than stacking both portraits): Mist Migration →
  fountain-to-be/rain → e=g=g=s=c=r=e=e=n=s → J-Word → Guest Book → Void →
  Machine Lab Show.
- Between 770px and 899px the Work index already uses the 4-column desktop
  field, while the hero/About layout breakpoint remains 900px.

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
2. **Head Shot above Bio** — stacked vertically at every width. The head shot
   sits first as a full-width cinematic plate (desktop `height: clamp(320px,
   42vw, 600px)`, `object-position: 50% 46%`), keeping the face centred. Below
   it, the open bio text (no border/frame) sits at a readable `max-width: 42em`
   with `text-wrap: pretty`, flush to the left page margin.
3. **Experience** — italic Bodoni heading + open **typographic logo field**
   (no cell borders or fill — spacing and alignment group the marks):
   - Desktop 4-column grid: **CalArts** centred across cols 2–3 (two rows) with
     note "Creative Computing, graduating 2028"; left column `tiat` (top),
     `SPECTRA STUDIO` (bottom); right column `Water & Power` (top),
     `Cevera Yoon` (bottom); **J-WORD** as a full-width band below with note
     "Visual half of the audiovisual group".
   - Real logo files were never supplied — these are deliberate typographic
     stand-ins; swap the `.wm-*` spans for SVG/PNG marks in the same cells.

**Mobile / tablet (< 900px)**
- Panels stack as one column capped at **600px** (prevents over-wide bio lines
  on tablets): **4:3 landscape head shot** first, then open bio text below.
- Experience logo wall becomes 2 columns, keeping the desktop pairing:
  CalArts full-width row, then `tiat | Water & Power`, then
  `SPECTRA STUDIO | Cevera Yoon`, then the J-WORD band stacked left.
- Spacing between epigraph → panels → Experience → wall is tightened on
  mobile.

**Backdrop:** `about.jpg` (inverted `postershit.7`).

### Contact — `/contact`

- An open list (`min-height: clamp(420px, 64vh, 780px)`) with no outer frame:
  three oversized rows separated by horizontal hairlines only — **Email**,
  **Instagram**, **Resume** — each word in large Bodoni, meta right-aligned.
- Row hover/focus: word shifts right slightly and turns projection blue; meta
  darkens and the arrow nudges up-right.
- Behaviour: Email → `mailto:`, Instagram → new tab, Resume → PDF in new tab
  (`asset()` prefixed); external links include sr-only "(opens in a new tab)".
- Mobile (< 640px): meta drops under each word, left-aligned; list min-height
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

- 2 % image scale-up on hover/focus (reduced from 4.5 % in review), over
  0.55s `var(--ease)`; growth sits inside the paper gutters while the caption
  below stays still. The title turns projection blue.
- Captions are always visible beneath each plate — no hover-only information.
- Image edges are hard/crisp; there is no feather mask or edge blur.

### 6.3 Backdrops

- **Inversion:** each backdrop is generated from a white-on-black particle
  render with `scripts/invert-backgrounds.py` — luminance mapped to an ink
  alpha over `--paper`, removing the noise floor:
  - about ← `postershit.7.jpg`
  - contact ← `postershit.8.jpg`
  - work ← `postershit.10.jpg`
- **Zoom:** rendered fixed at 132 % of the **large viewport** (`100lvh`, with
  `100vh` fallback), centred, so it always bleeds past every edge. Using the
  stable large-viewport height prevents mobile browser chrome collapsing from
  resizing/scaling the particle field mid-scroll.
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
  off plate scaling and backdrop drift.
- No entrance/scroll-reveal animations on content; the page is fully present on
  load.

### 6.5 Interaction device handling

- `@media (hover: hover)` wraps hover-only affordances (nav hover, work plate
  scale/title colour, backdrop drift is gated by pointer type in JS fallback);
  captions are always visible, and touch devices get no sticky hover states.
- Links/buttons set `-webkit-tap-highlight-color: transparent`.

---

## 7. Responsive rules

| Breakpoint | Behaviour |
|---|---|
| `≥ 900px` | Work index in 4 equal staggered columns + full-width horizon; Work hero centred; About full-width headshot above open bio; logo field 4-col + band; Contact rows single line word + right meta. |
| `770–899px` | Work index stays 4-column desktop field; Work hero full first screen; About stacks (panels max-width 600px, 4:3 head shot first, open bio text below); open logo field 2-col with paired columns. |
| `≤ 769px` | Work index flattens to one full-width column with captions below (Sodeoka's 770px switch); mobile order alternates portrait/landscape plates; Viewport-based clamp typography scales down. |
| `≤ 640px` | Contact rows stack word over meta; contact list min-height 56vh; footer stacks. |
| Hover capability | Hover effects only where hover exists; touch gets labels + tap states. |
| Motion preference | `prefers-reduced-motion: reduce` → static backdrop, no plate scale, instant name swap. |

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
- Work index items are links with descriptive `aria-label`s ("View {title},
  {year}"); images are decorative (`alt=""`) since the visible caption below
  carries the title and year.
- Artwork/hero images have written alt text in `content.ts` (including the
  Mist Migration, Void, J-Word etc. descriptions); the headshot has alt text;
  backdrops and caption chips are `aria-hidden`/empty alt.
- Touch targets: nav links padded, work plates large; captions sit inside the
  same link and need no pointer handling.
- Motion honours reduced-motion (including scroll-driven timelines).
- Contrast: ink and ink-soft on paper exceed AA for their sizes; projection
  blue is used for large display/word interactive states.

---

## 9. Content model & placeholders

All copy and catalogue data live in `src/lib/content.ts`:
`works` (array, order = detail-page next-work chain), `profile`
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
13. **Work index redesign (Sodeoka reference)** — replaced the 12-column, 3-row
    mosaic with a Sodeoka-style column-first index: top-aligned equal columns
    flowing independently, native image aspect ratios with no crop, captions
    below each plate (title left, year right, always visible), and Machine Lab
    Show as the closing full-width horizon. Hero name lock-up and particle
    paper system unchanged.
14. **Sodeoka mobile recheck** — proper image-loaded captures + DOM measurements
    showed Sodeoka is one full-width column through 769px (body class `mobile
    full_width`) and switches to its multi-column desktop field at exactly
    770px, with tight ~7–15px vertical item gaps. Our index was updated to that
    breakpoint: one full-width mobile column with alternating portrait/landscape
    order, tighter desktop/mobile gaps, and the same 4-column desktop field
    (kept at 4 rather than Sodeoka's 5 to balance JJ's six index works).
15. **Unboxed pages** — removed all visible container boxes: About bio border
    and padding, logo-wall cell grid/borders/fill (now an open typographic
    field with spacing only), and the Contact outer frame. Contact keeps its
    horizontal row hairlines; footer/pager rules remain. No boxes around content.
16. **Crisp image edges** — removed the four-side CSS mask feather from Work
    index plates; images now run to hard, unfiltered edges.
17. **Priority reorder + headshot first** — Work index now leads with priority:
    Mist Migration → fountain-to-be/rain → e=g=g=s=c=r=e=e=n=s → J-Word, then
    Guest Book, Void, and the closing Machine Lab horizon. About stacks a
    full-width headshot above the open bio at every breakpoint.

---

## 12. Implementation map

| Concern | Where |
|---|---|
| Design tokens, all layout & motion CSS | `src/app/globals.css` |
| Name lock-up content & pin state | `src/components/NameLockup.tsx` |
| Backdrop component + fallback drift | `src/components/PageBackground.tsx` |
| Nav active state | `src/components/SiteNav.tsx` |
| Footer | `src/components/SiteFooter.tsx` |
| Work column index + order | `src/app/page.tsx` |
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
