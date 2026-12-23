# JJ LaDue — jj_disaster

Portfolio site for JJ LaDue, new media artist and creative technologist.

**Concept: "Paper & Projection".** Gallery-white pages, artwork dropped in as
borderless ink plates, Didone display type, and one accent — projection blue —
reserved for interaction and for the name lock-up, where `JJ / LADUE` dissolves
into `JJ_ / DISASTER` on hover, focus, or tap (the `_` stays ink black).
Work, About and Contact each sit over a fixed particle backdrop — the artist's
TouchDesigner particle renders inverted to black particles on paper, zoomed in
and drifting slowly as the page scrolls.

The full design goals, visual system, page blueprints, motion rules and
decision log are in [`DESIGN.md`](./DESIGN.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → out/
```

The site exports as plain static files (`output: "export"`), so `out/` can go on
Netlify, GitHub Pages, or any bucket. To serve from a sub-path, build with
`PAGES_BASE_PATH=/jj-ladue-portfolio npm run build`.

### GitHub Pages

Live at **https://jj-disaster.github.io/jj-ladue-portfolio/**.

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export with `PAGES_BASE_PATH=/<repo>` and deploys `out/` through GitHub
Pages (Settings → Pages → Source: GitHub Actions). To preview a project-page
sub-path locally:

```bash
PAGES_BASE_PATH=/jj-ladue-portfolio npm run build
mkdir -p /tmp/site/jj-ladue-portfolio && cp -R out/. /tmp/site/jj-ladue-portfolio/
(cd /tmp/site && python3 -m http.server 4521)
# open http://localhost:4521/jj-ladue-portfolio/
```

On a custom domain or a `<user>.github.io` repo, build without `PAGES_BASE_PATH`.

## Pages

| Route | What's there |
|---|---|
| `/` | Work — a centred `JJ / LADUE` hero (full first screen on phones, where the name sits mid-screen) over a Sodeoka-style column index: 4 equal top-aligned columns at 770px and up, flattening to one full-width column below 770px (Sodeoka's exact breakpoint). Priority order leads: Mist Migration, fountain-to-be/rain, e=g=g=s=c=r=e=e=n=s, J-Word, then Guest Book, Void, and the Machine Lab Show panorama. On desktop the priority four form a 2×2 block in the left column pair and Guest Book / Void sit in the right pair; on mobile all six run single-file in that exact priority order. Every plate is uncropped with crisp edges (no edge feathering), grows ~2% on hover, and carries an always-visible caption below (title left, year right). Backdrop: `work.jpg` (postershit.10). |
| `/work/[slug]` | One work, full plates on paper, with a "next work" link (following the `works` list order). Void shows both images. |
| `/about` | `»` epigraph → full-width Head Shot above open Bio text (no frames) → open Experience logo field (CalArts centre, four venues flanking, J-WORD band, spacing only). Backdrop: `about.jpg` (postershit.7). |
| `/contact` | Open, unboxed list with horizontal row rules: Email, Instagram, Resume as oversized links. Backdrop: `contact.jpg` (postershit.8). |
| anything else | Minimal 404. |

## Structure

```
src/
  app/
    page.tsx              Work column index
    work/[slug]/page.tsx  Work detail (statically generated)
    about/page.tsx        About
    contact/page.tsx      Contact
    globals.css           All styling + design tokens (top of file)
    layout.tsx            Fonts, metadata, nav + footer shell
  components/
    NameLockup.tsx        The centred JJ / LADUE → JJ_ / DISASTER interaction
    PageBackground.tsx    Fixed particle backdrop per page
    SiteNav.tsx           Contact / Work / About
    SiteFooter.tsx
  lib/
    content.ts            ALL copy, works catalogue, contact details
    asset.ts              base-path helper for raw <img> URLs
public/
  media/works/            Optimised work images
  media/backgrounds/      Inverted particle backdrops (about / contact / work)
  headshot.jpg            Head shot
  resume.pdf              Placeholder PDF
scripts/
  invert-backgrounds.py   Regenerate a backdrop from a source particle render
```

Page backgrounds are 1080×1350 JPEGs in `public/media/backgrounds/`, rendered
fixed and zoomed (132%) behind the page (`.page-bg`) so they never scroll away.
The fixed box uses `100lvh` (large viewport height) so the backdrop keeps the
same scale while mobile browser toolbars collapse during scroll.
The slow drift is a CSS scroll-driven animation (`animation-timeline:
scroll(root block)`) that runs on the compositor thread, so it stays smooth on
phones; browsers without scroll-driven animations fall back to a rAF-throttled
scroll listener in `PageBackground.tsx` (desktop pointers only — touch devices
keep the zoomed field still rather than judder). Reduced motion disables it.
To make another backdrop from a TouchDesigner particle render:

```bash
pip install pillow numpy
python3 scripts/invert-backgrounds.py source.jpg public/media/backgrounds/about.jpg --page about
```

Design tokens (colour, type, spacing, easing) live at the top of
`src/app/globals.css`. Fonts are self-hosted via `@fontsource-variable`:
**Bodoni Moda** (display) and **Schibsted Grotesk** (text).

## Before launch — placeholders to replace

- **Email** in `src/lib/content.ts` → `profile.contact.email` (currently `hello@jjdisaster.com`).
- **Resume** → replace `public/resume.pdf` (currently a one-line placeholder PDF).
- **Instagram** → confirm the handle/URL in `profile.contact` (`@jj_disaster`).
- **Experience logos** → the wall uses typographic wordmarks as stand-ins. Swap
  the `.wm-*` spans in `src/app/about/page.tsx` for real SVG/PNG marks when you
  have them (keep the same cell layout).
- **Work captions / years** → `works` in `src/lib/content.ts`. No descriptions or
  mediums were provided, so none are shown; add them there if wanted.
- **Value line** on About (`profile.valueLine`) is drawn from the bio — edit freely.
- **Bio** is verbatim from the supplied text, with "Calarts" normalised to "CalArts".
