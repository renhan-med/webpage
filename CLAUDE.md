# CLAUDE.md — RenHan-med website

Static company website for **RenHan-med — Centrum Niezależnego Życia** (legal name in `company.legalName`: „RenHan-med sp. z o.o.”, the CEO wants the new spelling used consistently, footer included) (sale and rental of rehabilitation
equipment, home accessibility products, advice on choosing equipment). Frontend only, no backend.
Read this file instead of the whole repo; open source files only for the part you change.

## Sources of truth
- `resources/renhan-oferta.pdf` — client spec (Polish). The ONLY source of facts for copy. Invent nothing:
  no prices, brands, models, statistics, reviews, certificates, named funding programmes, promises of funding.
- `resources/renhan-logo.png` — logo + 5 ring icons. Palette (client's): navy `#0B2A55`, teal `#079CB2` (non-text/large only, 3.3:1), text-safe `--teal-strong` `#0a6e82`, gold `#C98A2E`. Brand is spelled „RenHan-med” everywhere (wordmark PNGs `src/assets/brand/wordmark*.png` are used as images, never retyped in a font).
- `DESIGN.md` — structural design model only (editorial rhythm, serif display 400, colour-block cards). Not the brand.
- `README.md` (root) is deliberately minimal, for people outside the company (public repo): what it is, the URL,
  4 commands, rights. Team/maintainer docs belong in `docs/README.md`, never in the root README.
- `docs/PLAN.md` — original plan (historical); `docs/README.md` — run/build/deploy docs for humans.

## Stack and commands
Astro 7 (static, `trailingSlash: 'always'`, `build.format: 'directory'`), TypeScript strict, plain CSS with tokens,
vanilla TS for interactivity (no UI framework). `astro-icon` + Phosphor (`ph:`) only for small UI icons.
Fonts self-hosted via Fontsource: Cormorant Garamond (headings, variable, weight 500; slogan in italic) and Lato (400/700; no Cyrillic, so Onest cyrillic file is the UK fallback).
`npm run dev` (:4321) · `npm run build` · `npm run check` (must stay 0 errors) · `npm test` (Playwright + axe on
system Chrome, `channel: 'chrome'`, builds and serves on :4373, ≈2 min). Never download Playwright browsers.
The user often runs their own `astro dev` on :4321 — don't kill it; use other ports.
Astro 7 is newer than model training data: check https://docs.astro.build before relying on an API.

## CI/CD
`.github/workflows/`: `integration.yml` (CI: PR/branches), `deployment.yml` (CD: push to master → tests → build → GitHub Pages),
`checks.yml` (reusable, parallel jobs: `astro check`, `npm audit --audit-level=high`, `npm test`; used by both).
Deploy `needs` the checks; never add `if: always()`. Docs-only pushes (`docs/**`, `**/*.md`) skip CI/CD; PRs always run
(required checks). Base path supported: `SITE_URL` may carry a path (CD passes configure-pages `base_url`, e.g.
`https://renhan-med.github.io/webpage` → links `/webpage/…`; with the custom domain it's the root). `public/CNAME` is
ignored by the Actions deploy (domain set in Settings → Pages). Node from `.nvmrc`. Validate with actionlint locally.
Repo: github.com/renhan-med/webpage (public). Stay on TypeScript 6: `@astrojs/check` peers TS ^5||^6, TS 7 breaks
`npm ci`/`astro check` (Dependabot ignores TS majors). `pr-title.yml` needs `statuses: write` because of `wip: true`.

## Architecture (where things live)
- `src/site.mjs` — `SITE_URL` (default `https://renhan.pl`) → `siteOrigin`, `basePath`, `siteUrl`, `withBase()`.
  Config uses `site: siteOrigin` + `base: basePath`. Links use `pathFor`/`localizedPath` (base included); `getStaticPaths`
  uses `routeFor` (no base); files in `public/` need `withBase('/file')`. Never hard-code a root path like `/favicon.svg`.
- `src/i18n/slugs.mjs` — PageId → localized slug (single source; PL has no prefix, `/en/`, `/uk/`): `mainSlugs`
  (7 nav pages) + `categorySlugs` (12 `category-*` sub-pages under the offer, e.g. `/oferta/kuchnia/`).
  `navSection()` marks the offer as current on category pages; breadcrumbs there are Home > Offer > Category.
  `routes.ts` helpers, `sitemap.mjs` hreflang for the sitemap.
- `src/i18n/pl.ts` is the dictionary type; `en.ts`/`uk.ts` `satisfy` it. `index.ts` runs PL/UK through
  `typeset.ts` (non-breaking space after one-letter words: w, i, z / в, і, з). `fill.ts` = `{placeholder}` filling.
- `src/pages/[...path].astro` generates all 57 routes (19 pages × 3) and maps PageId → `src/views/*View.astro`; category
  pages → `CategoryView.astro` (meta from `offer.categoryMeta` + category name/summary). `404.astro`
  is one PL page with EN/UK lines. `robots.txt.ts` is an endpoint.
- `src/layouts/BaseLayout.astro` — head (SEO, canonical, hreflang + x-default, OG, JSON-LD `MedicalBusiness` from
  `company.ts`), inline no-flash theme script, header, footer.
- `src/data/company.ts` — the ONLY place with company data (phone, e-mail, address, hours, NIP/KRS, map URLs).
  The map uses `address.mapQuery` ('Szosa Nakielska 1a, 86-065 Łochowice', the pin the user gave), not the shown address
  ('ul. Nakielska 1A', which stays as is on the site). Older note: Google doesn't know
  "1A" there and the full address jumps to Nakielska in Bydgoszcz. Swap in 'lat,lng' once the client gives a pin.
- `src/data/categories.ts` — the 12 offer categories (client's target structure, 2026-12): `items` (product types from the
  spec), optional `subcategories`, `products` (name/manufacturer/description/photo), `photo`, `gallery`. All data-only
  (how-to in `docs/README.md`). No items/products anywhere in a category ⇒ `inPreparation()` ⇒ „Oferta w przygotowaniu”
  label + advice CTA instead of „Zapytaj o sprzęt” (never imply products the client doesn't offer). Currently in
  preparation: toilet, kitchen, garden, stairs, rehabilitation. Category id = `?item=` for the form prefill.
  Never „odzież kompresyjna” (any language). `src/data/rental.ts` (rental equipment; `category` = tint key only).
- `src/components/Photo.astro` — client photos via `<Picture>`, never shown wider than the file's pixel width; `trim`
  hides white PDF-export edges. `CategoryCard.astro` (home tiles / offer overview), `ItemList.astro` (pictogram tiles).
- `src/assets/pictograms/*.svg` — 27 custom pictograms in the logo's style (48 grid, colours via
  `--pg-ink/teal/gold`); `index.ts` exports `PictogramName`. Inlined by `Pictogram.astro`, shown in `RingIcon`
  at ~64% of the ring. Weak glyphs (crutches, cushion, mattress, bath-board, ortho-comfort) always need a label.
- `src/assets/brand/logo-wave.svg` — the logo's wave (paths copied unchanged from `logo-mark.svg`); `Wave.astro` inlines it
  (home hero bottom, map preview). Never draw a new wave.
- `src/assets/brand/` — `wordmark.png` / `wordmark-on-dark.png` (the logo text), `mark-on-dark.png` (the card's gold/white mark, used by `Logo.astro` on navy: header, footer; light surfaces use the SVG mark), `logo-mark.svg` (faithful vector, colours via `--logo-ink/teal/gold`), PNG marks
  (+ `-on-dark`); old lockups with the „MED” spelling were removed. `public/og-default.png`, favicon-32 and apple-touch-icon are rendered from `mark-on-dark.png`/wordmark with the current palette. The mark is defined once per page (`LogoSymbol`) and drawn with `<use>` (`LogoMark`).
- `src/styles/tokens.css` — all colour/type/spacing tokens, light + dark (`html[data-theme]`); `--menu-breakpoint`.
- Header is a NAVY bar in both themes (gold bottom line, `.band` token scope, white nav); no CTA button in the desktop bar (the
  longer UK nav label would not fit); the CTA lives in the mobile menu. Footer credits only photos whose licence requires it.
- `src/scripts/site.ts` (theme toggle, mobile menu, language dropdown), `src/scripts/contact-form.ts` (form).
- `tests/*.spec.ts` — routes/meta, console, language switcher, theme, mobile menu, contact form, a11y, responsive,
  visual (screenshots only). `tests/helpers.ts` derives routes from `slugs.mjs`; tests never hard-code copy.

## Behaviour contracts (don't break)
- Theme: `data-theme` on `<html>`, key `theme` in localStorage (try/catch), default = `prefers-color-scheme`.
- Language switcher goes to the SAME page in another locale; on the contact page it keeps `?topic=&item=`.
- Contact form: prefill via `?topic=equipment|rental|advice|funding|other&item=<id>` (lookups with `Object.hasOwn`,
  items keyed per topic). Changing the topic replaces the message only if it still equals the last generated text.
  Submit: `PUBLIC_FORM_ENDPOINT` → POST JSON, success only after 2xx; otherwise honest `mailto:` fallback. Never a fake
  "sent". Map: Google embed loads only after a click; "Wyznacz trasę" opens directions in a new tab.
- Fixed PL texts from the spec, verbatim: motto „Od dobrego wyboru zaczyna się niezależność.”, slogan „Przestrzeń bez
  barier.”, CTAs „Zapytaj o sprzęt”, „Umów doradztwo”, „Zapytaj o wypożyczenie”, „Zapytaj o dofinansowanie”.
- Funding copy must stay non-committal (depends on product type, client's situation, current programme rules).
- Copy voice: PL „Ty”, UK „ви”, EN British spelling. Plain, calm, no marketing filler.

## Design rules (agreed with the user)
- Photos: the CLIENT now supplies them (2026-12, overrides the old "pictograms only" rule) — home hero
  `hero-niezaleznosc.jpg` + one photo per category (+ orthosis subcategories), all in `src/assets/photos/credits.json`
  (client-owned, no credit). Pictograms stay for item lists and small icons. Several files are low-res (see docs/README.md):
  ask the client for originals; never upscale them (Photo.astro). No stock/stand-in photos.
- Never put the brand name „RenHan-med” in a Cormorant heading (H1–H3): set in a display serif it reads as a fake logo
  (the client forbids retyping the logo). Brand goes in eyebrows/body text only.
- Cormorant headings weight 500 (sizes bumped ~12% for its small x-height), no all-caps anywhere, `text-wrap: balance`; 18px body; gold only for ornaments (3:1 on light),
  `--gold-text` for small text. Light sections alternate with navy bands (dark-mode band `#173a63`).
- Home first screen (client, 2026-12): eyebrow, H1 „Rozwiązania, które ułatwiają codzienne życie.” (smaller, 3D lettering
  `.text-3d`: navy + gold edge, text-shadow only), and right under it the motto as the DOMINANT big 3D line, as in the
  client's sketch (`<p>`, „niezależność” = `site.mottoAccent` in text-safe teal), slogan between two gold lines, lead, CTAs; light grey-turquoise `--surface-mist` + the logo wave at the
  bottom. The client asked to approve this first screen before go-live. H2/H1 elsewhere: `--depth-heading` (much quieter).
- Longer text blocks are justified (`.lead`, `.justify`, from 30rem, `hyphens: auto` by `<html lang>`); cards,
  buttons, captions, narrow columns stay ragged.
- Separator line–heart–line (`HeartDivider`, teal heart as in the logo, gold lines; `align="start"`; `SectionHeading heart`)
  where content is separated: values, home about/categories, mission, advice statement, category intro, footer.
- Values (About) are one per row (01–04 top to bottom); a 2-col grid read 01, 03 down the left column (client's report).
- House outline motif only in page headers; home hero = text left + lifestyle photo right (photo first on mobile),
  the logo's 5 icons with its own labels (`home.strip`, gold separators) right below the hero; `seated-figure` and `selection` pictograms are drawn from the logo.
- Accessibility is a client requirement: AA contrast both themes, ≥44–48px targets, visible focus, skip link,
  label-in-name (no aria-label that hides visible text), reduced motion = no transitions/animations.
- No scroll fade-ins, parallax, carousels, gradients-as-decoration, glassmorphism, emoji, purple.

## Status and open items
Release-ready (final review 2026-11-15). 2026-12: client round 2 (comments/*.pdf) implemented: 12-category structure,
client photos, 3D headline, justified text, heart separator, logo wave, values numbering. Waiting for: client's approval
of the new first screen; original files for the low-res photos; real products/manufacturers per category.
- E-mail is `centrumnet@renhan.pl` (user, 2026-11-18). Form stays as is (mailto fallback, no endpoint) — user decision. Phone is the salon number 736 215 287, REGON 545847467 (from the card).
- Logo label „Refundacje i formalności” vs the spec's „dofinansowania” wording — confirm with the client.
- Polish backlog (nits): home "Kontakt i dane firmy" left column leaves empty space at 1440 (sticky it);
  page-header house walls cut off by the band edge;
  long pages slightly monotonous (beige plate after plate, mostly 2-col splits).
- Rental terms/prices/regulations will come from the client — don't imply open-ended rental periods meanwhile.
