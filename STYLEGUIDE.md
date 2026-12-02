# LINKIN ZERØ — Style Guide

**Platform:** Next.js 16 · Bootstrap 5 (Sass) · CSS Modules
**Last updated:** 2026-12-02

> For coding rules and architecture conventions, see [PROJECT_GUIDE.md](./PROJECT_GUIDE.md).

---

## 1. Brand

LINKIN ZERØ is a LINKIN PARK tribute band. Since December 2026 the site follows the band's own flyers and the Japanese look of the _Hybrid Theory_ and _Reanimation_ era: a dirty military-green wall (stains, hexagons, pencil scratches, spray splatter, film grain and scan lines), the katakana-style logo in white, yellow for labels and numbers, and red for blocks. No Japanese text on the page: the Japanese feel comes from the logo. It's branded as its own act, not as LINKIN PARK's official site (see the footer disclaimer), and it never copies the band's symbols, only the style. Currently frontend-only.

Principles:

- **Gritty background, clean letters.** The grit lives in the background (`public/textures/`, kept subtle) and in hard black-and-white photos; titles and the logo stay clean and readable. The big logo is drawn like a graffiti piece: white letters, thick black outline and a red 3D block. Nothing glows (no blurred glows or breathing animations).
- **Three colors with jobs.** White (`--ink`) for the logo and text; yellow (`--brand`) for labels, row numbers `[01]`, `//` separators, links on hover; red (`--red`) for section-title plates, buttons, the ticket, photo tints and the booking block. Never small red text on the green background.
- **Brackets and dotted rules.** Section titles are red plates `[FECHAS]`, links next to them read `[Historial completo →]`, lists are numbered `[01]` and separated with dotted lines, like the CD tracklist and the flyers' schedule.
- **Left-aligned, on one grid.** Every section uses `.page-container` (max 1440px, `--gutter` side margins). No centered stacks with a divider under each title.
- **Content-specific shapes**, not one generic card: shows as a numbered tour-dates list (and by year in /shows, each year opened by a thick yellow rule), members as portraits, booking as a solid red block that fades into the wall.
- **One photo treatment.** Photos on the page are black and white (`.photo-bw`); galleries, modals and the show thumbnails (the home's date list and /shows) show the original color. Portraits and the home's group photo get their color back on hover (`.photo-reveal`): a quick red tint that settles into the real colors. Touch screens have no hover, so there the same tint-then-color follows the scroll: each photo turns to color as it reaches the middle of the screen and back to black and white as it leaves.
- **Booking always at hand**: "Contratar" in the nav (desktop), the ticket in the hero and a fixed bottom bar with WhatsApp (phone). All the links live in the nav; the footer is just the logo and the tribute disclaimer.
- **Soft seams.** Hero photos and the red booking block fade into the wall at their edges instead of ending on a straight cut.

---

## 2. Colors

Source of truth: `$brand` and the `-dark` variables in [src/app/bootstrap.scss](src/app/bootstrap.scss) (same values in [src/lib/theme.ts](src/lib/theme.ts) for the manifest and `theme-color`); the rest of the tokens in [src/app/globals.css](src/app/globals.css).

| Token         | Value                             | Usage                                                                                                |
| ------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `--brand`     | `#f5b819` (yellow)                | Labels, numbers, brackets, `//`, years in /shows, active link. 9.9:1 on the background               |
| `--red`       | `#c8202a`                         | Title plates, buttons, ticket, booking block. `--ink` on it 4.8:1; black only for big titles (3.5:1) |
| `--bg`        | `#1b2014` (military green)        | Page background (also `--bs-body-bg`), under the textures                                            |
| `--ink`       | `#ecebe6`                         | Main text and the logo (also `--bs-body-color`)                                                      |
| `--ink-2`     | `#a8ab9b`                         | Secondary text: places, roles, metadata (`.text-muted`)                                              |
| `--ink-soft`  | `rgba(236,235,230,0.8)`           | Long paragraphs                                                                                      |
| `--ink-dark`  | `#0b0b0b`                         | Text on the red plates, the logo's outline, dark buttons on the red block                            |
| `--surface-2` | `#252b1c`                         | Behind photos while they load                                                                        |
| `--hairline`  | `rgba(236,235,230,0.16)`          | Thin solid rules                                                                                     |
| `--rule`      | `2px dotted rgba(236,235,230,.3)` | Dotted rules between rows and sections                                                               |

## 3. Typography and textures

Fonts in [src/app/layout.tsx](src/app/layout.tsx):

- **Archivo** (`--font-body`, variable): body copy and UI. Condensed (`font-stretch: 62%`) and uppercase for headings, eyebrows, buttons, nav links and list titles.
- `h1`/`h2`: Archivo condensed, 800, italic, uppercase. Section titles are `.plate` (red block, black text, `[ ]`, ivory frame); the home statement and the booking title use `.bracketed` (yellow brackets).
- `h3`/`h4`: Archivo 600, sentence case; inside the show lists, condensed uppercase.
- Eyebrows and labels: Archivo condensed 700, 16px, uppercase, letter-spacing 0.14em, yellow.
- **Anton** (`--font-heading`): show dates only.

Textures in `public/textures/` (raster ones from `scripts/generate-textures.sh`): `grime.webp` (stains), `grain.png` (film grain, fixed over the whole screen with scan lines in `body::after`), `wear.png` (subtracted from a solid block, the hero's red paint stains), `hex.svg`, `scratches.svg`, `splatter.svg` (the page background), `barcode.svg` (the LZ3R0 ticket).

## 4. Shared classes

In [src/app/globals.css](src/app/globals.css):

| Class                               | Effect                                                                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `.page-container`                   | Max 1440px, `--gutter` side padding: every section                                                                                |
| `.section`                          | Vertical section spacing (`--section-space`)                                                                                      |
| `.section-header`                   | Section title on the left, a link ("Historial completo →") on the right                                                           |
| `.eyebrow`                          | Small yellow condensed label above a title                                                                                        |
| `.text-link`                        | Underlined text link/button, 44px tall                                                                                            |
| `.button` + `--solid` / `--outline` | Square uppercase buttons (brand fill / light outline)                                                                             |
| `--dark` / `--dark-outline`         | Buttons on the brand-colored booking block                                                                                        |
| `--large` / `--icon`                | Taller button / square icon-only button                                                                                           |
| `.photo-bw` / `.photo-reveal`       | Black-and-white photo / its container gives the color back on hover, or with the scroll on touch screens (brand-color tint first) |
| `.text-muted`                       | Secondary text                                                                                                                    |

Component-specific styles live in each component's `.module.css`:

| Component (module)                   | What it draws                                                                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `SiteHeader`                         | Fixed nav: transparent over the hero, solid once scrolled; logo, Shows, Integrantes, Instagram and Comunidad (wide screens), "Contratar" |
| `HomeHero` / `PageHero`              | Full-screen hero with the logo in a viewfinder and the next show as a ticket / shorter hero with the page title as a plate               |
| `ShowsSections`                      | Tour-dates rows (home), next show in detail and past shows by year (/shows)                                                              |
| `MemberGrid`                         | Portrait grid (home); the nav's Integrantes scrolls to it                                                                                |
| `BookingSection`, `MobileBookingBar` | Red booking block that fades in and out, with the group photo behind (it opens full size) / fixed WhatsApp bar on phones                 |
| `Logo`                               | The katakana-style wordmark as a CSS mask (`public/icons/logo-wordmark.svg`), colored with `currentColor`                                |
| `ZeroMark`                           | The logo's Ø alone (`public/icons/zero-mark.svg`, the same as the favicon) as a graffiti piece: footer sign-off and the 0 of the 404     |
| `ShowPhotos` / `ShowPhotoGallery`    | Thumbnails and the gallery frame (16/9, 4/5 on mobile)                                                                                   |
| `PhotoDialog` / `PhotoModalTrigger`  | Photo modal (native `<dialog>`) and the photo buttons that open it                                                                       |
| `InstagramEmbed`                     | Embed frame, poster with "Tocá para cargar", skeleton and fallback link                                                                  |
| `BackToTop`, `ContactButtons`        | Floating back-to-top button; booking buttons                                                                                             |

## 5. Layout

Sections are full-width `.page-container`s; inside, CSS grid/flex in each module (Bootstrap's grid classes are no longer used in components). Rows collapse to a date column plus a stacked column on phones; the shows list goes to columns from 992px. Animations respect `prefers-reduced-motion` (including smooth scrolling).
