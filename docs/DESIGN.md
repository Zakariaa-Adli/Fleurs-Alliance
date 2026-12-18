# Lorist — Atelier Moderne

Design notes for the Lorist / Fleurs Alliance site (static HTML, CSS, JS; no build step).

## 1. Concept

**Atelier Moderne** is a light, contemporary florist identity. It replaces the earlier
dark "Aubergine Ledger" look with porcelain paper, lilac fields, petal and wine accents,
soft shapes and calm motion.

The site keeps the real facts of the shop: Fleurs Alliance creations sold through the
Lorist site, the Gauthier atelier at 72 Rue Moussa Bnou Noussair, Casablanca, the fixed
17.00 MAD delivery fee, the 5.0 rating, 9h / 7j/7 hours, WhatsApp ordering and the
@fleurs_alliance account.

## 2. Design system

### Colour tokens (`css/style.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--porcelain` | `#F5F1F4` | Page ground |
| `--lilac` | `#ECE2EA` | Alternate sections, page headers |
| `--petal` | `#E6CDD7` | Soft accent on dark sections |
| `--ink` | `#221826` | Primary text |
| `--ink-soft` | `#5C4A5E` | Secondary text |
| `--aubergine` | `#2B1529` | Dark sections, footer, mobile menu, modal shade |
| `--wine` | `#7B2146` | Primary buttons, links, accents |
| `--wine-deep` | `#5E1936` | Button hover |
| `--rose` | `#B86B88` | Small decorative accents, hover rules |
| `--moss` | `#4E5F47` | Reserved botanical accent |
| `--gold` | `#B08A4A` | Stars only |
| `--card` | `#FCFAFB` | Card surfaces |
| `--line` | `rgba(34,24,38,.12)` | Borders and dividers |
| `--line-soft` | `rgba(34,24,38,.07)` | Quiet card borders |

Radii: `12px`, `20px`, `28px` and pill (`999px`). Cards use `22–26px`; buttons and tags are pills.

### Typography

- Display: **Fraunces** (variable, soft serif) for headlines, product names, footer line.
- UI: **Work Sans** for body, navigation, labels, buttons.
- Arabic: **Noto Naskh Arabic** for display, **IBM Plex Sans Arabic** for UI.
- Space Mono was removed. Eyebrows are small Work Sans labels with a rose dot, not
  tracked uppercase labels. No numbered chapter markers, no fake item numbers.

### Components

- **Nav**: fixed, transparent over the light hero and page headers, then frosted
  porcelain when scrolled (`.nav.solid`). Address button, language switcher, WhatsApp CTA
  and hamburger appear by breakpoint (CTA from 900px, address from 1100px).
- **Hero**: light two-column composition. Copy on one side; an arch-cropped photo with a
  round inset photo and a small "Atelier Gauthier, Casablanca" pill on the other.
- **Store bar**: white card over the hero edge with the Fleurs Alliance logo, name,
  rating, delivery fee, location and catalogue link.
- **Sections**: porcelain and lilac bands; one dark aubergine band for the video and one
  for the process steps. Footer is aubergine.
- **Category grid**: 7 / 5 / 4 / 3 / 2 columns with square 18–22px radius photos.
- **Product cards**: soft cards with 1:1 photo, category label, display name, price and
  full-width pill CTA. Home preview keeps a 2×2 feature card from 961px. Catalogue page
  keeps 55 products and shows sticky scrollable category pills.
- **Gallery**: mixed-span photo grid with the existing lightbox.
- **Address dialog**: rounded panel, zone chips, language switch, focus trap, focus return.
- **Mobile menu**: aubergine overlay, display-font links, full-width WhatsApp button,
  light ghost address button (contrast probed: text `rgb(245,241,244)` on aubergine).

### Motion

- One orchestrated hero entrance (opacity and 18px rise, staggered 0.05–0.43s).
- Quiet scroll reveals: opacity and 16px rise, no scaling or blur.
- Hero photo parallax: 6% drift on the arch photo, skipped for reduced motion and offscreen.
- All motion is disabled under `prefers-reduced-motion: reduce`.
- No GSAP, Locomotive or other animation library was added. Native CSS and
  IntersectionObserver cover the needed motion with zero extra weight.

## 3. Mockup and prototype

No Figma integration was available in this environment, so the high-fidelity prototype is
the implemented site itself, with `docs/screenshots/` holding captured views at 390px,
1920px, catalogue cards, contact map, mobile menu and Arabic RTL. The tokens above are the
single source of truth in `css/style.css`.

## 4. Skills used

Installed as plain Markdown under `.agents/skills/` (17 skills, sources and pinned
commits in `.agents/skills/NOTICE.md`). Key influence:

- `frontend-design`: avoid generic AI layouts (cream + serif, tracked all-caps labels,
  numbered chrome, tickers, seals, arrow glyphs); choose a clear visual direction.
- `brand-visual-language`: one identity, consistent voice across pages and languages.
- `antislop-copywriting`: remove em dashes and clichés; keep concrete shop facts.
- `antislop-layoutmobile`: sticky horizontal category tabs, two-column mobile products,
  reachable controls.
- `better-accessibility` / `web-design-guidelines`: focus trap, `aria-hidden` on closed
  overlays, focus return, skip link, labels, reduced motion, target sizes.
- `better-motion` / `animate`: short, restrained, purposeful motion.
- `better-typography`, `better-colors`, `better-layout`, `better-interface`, `better-ui`,
  `better-writing`: scale, contrast, spacing and copy checks.
- `figma-design-to-code`: reference only (no Figma access).
- `webapp-testing`: manual browser QA via the built-in preview browser.

## 5. QA results

Checked in the built-in Chromium preview against a local static server.

- **Widths**: 360, 390, 768, 1024, 1440, 1920 on home; 390 on catalogue and contact.
  No horizontal page overflow at any checked width (`scrollWidth <= clientWidth`).
- **RTL Arabic**: home at 390 renders RTL with no overflow. The skip link was moved from
  `left:-999px` to an off-screen fixed transform so RTL no longer reports a 1390px
  scroll width. Phone numbers are marked `dir="ltr"` so digits read correctly in Arabic.
- **Catalogue 390**: 55 cards in 2 columns; category pill bar sticks under the nav and
  scrolls horizontally (1839px content in a 335px track).
- **Contact 390**: map renders at 336×440 with label pill; no overflow.
- **Mobile menu**: opens, moves focus to the first link, closed state is `aria-hidden`.
- **Address dialog**: opens at 390 (343px wide panel, fits 844px viewport), language
  toggle switches to Arabic live.
- **Console/network**: no console errors; CSS, JS, fonts, images, video and map iframe
  returned 200 at the checked home load.
- **Syntax**: `node --check js/i18n.js` and `node --check js/main.js` pass.

## 6. Known limits

- No Figma file or Figma MCP was available; the prototype is the coded site.
- Screenshots come from the built-in preview browser, which pauses when its window is
  hidden; reveal animations were forced visible for capture.
- No Lighthouse or Playwright run was done (not installed, zero-dependency project).
- Lighthouse-level performance, real-device Safari/Firefox and full screen-reader
  testing were not measured.
