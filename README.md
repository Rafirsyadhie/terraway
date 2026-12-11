# TERRAWAY

**Live demo:** [terraway-liart.vercel.app](https://terraway-liart.vercel.app/)

**Beyond the ordinary, closer to nature.**

TERRAWAY is a fictional premium adventure and exploration travel brand for Indonesia. This repository is its
website: a static, multi-page, editorial travel site built as a frontend portfolio project.

There is deliberately **no backend, booking, reservation, payment or account system**. Journeys end in an invitation
to get in touch, and the contact details are clearly marked as demonstration data.

## What is in it

| Section | Route | Highlights |
|---|---|---|
| Home | `/` | Full-screen cinematic hero, offset destination spread, experience index with hover preview, journeys on the route line, responsible-exploration principles, journal spread |
| Destinations | `/destinations` | Featured destination, overview map of the archipelago tied to the search and region / landscape filters (URL-synced), editorial grid, regional index |
| Destination detail | `/destinations/:slug` | Overview and key facts with a best-months strip, why explore, lightbox gallery, experiences, recommended journeys, travel information, location map, related destinations, closing panel with the place marked on the archipelago |
| Journeys | `/journeys` | Featured journey, search plus destination, experience, duration, budget and difficulty filters |
| Journey detail | `/journeys/:slug` | Sticky quick information (difficulty peaks, season strip), interactive route map, altitude profile on the treks, expandable day-by-day itinerary with photographs, inclusions, accommodation ledger, gallery, important information, related journeys, regional closing map |
| Experiences | `/experiences` | Five categories in rotating compositions, linked places and journeys |
| Our Story | `/our-story` | Philosophy, mission and vision, values, responsible commitments, roles |
| Journal | `/journal`, `/journal/:slug` | Lead story, search and category filters, reading time, long-form articles with contents, inline photographs, field notes, a best-months calendar, a location map, related articles |
| Contact | `/contact` | Demo email (mailto and copy), what to include, site-specific questions; no form |
| Credits | `/credits` | Every photograph with its photographer |

Content: 12 destinations across all 7 regions, 12 journeys with full itineraries, 5 experiences, 9 articles.

## Getting started

Requirements: Node.js 20 or newer (developed on Node 24) and npm.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check (astro check) and build to dist/
npm run preview    # serve the production build on http://localhost:4321
```

The output in `dist/` is plain static HTML, CSS and a little JavaScript, deployable to any static host (Netlify,
Vercel, Cloudflare Pages, GitHub Pages). It is deployed on Vercel; if the domain changes, update `site` in
`astro.config.mjs` and the `Sitemap:` line in `public/robots.txt`.

## Stack

- **[Astro 7](https://astro.build)**, static output, zero JavaScript by default
- **Vanilla TypeScript** for the few interactive parts: filters, drawer, itinerary, lightbox, map
- **[Leaflet](https://leafletjs.com)** with OpenStreetMap tiles (drawn near-monochrome so the route is the only colour), loaded only when a map
  nears the viewport; no API key
- **Archipelago map**: a self-drawn SVG outline of Indonesia from [Natural Earth](https://www.naturalearthdata.com) 1:10m (public domain),
  built by `scripts/build-archipelago-map.mjs` into `public/maps/archipelago.svg` and reused with `<use>`, so it is downloaded once
- **Playfair Display** and **DM Sans**, self-hosted via Fontsource
- **Native cross-document view transitions** for page transitions (CSS only, disabled under reduced motion)

## Project structure

```text
src/
├── components/
│   ├── common/        Photo, PageHero, RouteMap, Gallery, filters, CTA, section heads
│   ├── layout/        SiteHeader (with drawer), SiteFooter
│   ├── home/          Homepage sections
│   ├── destinations/  Cards, explorer, featured block, regional index
│   ├── journeys/      Journey card, itinerary
│   ├── experiences/   Experience section
│   └── journal/       Article card
├── data/              Structured content (see below)
├── layouts/           BaseLayout (meta, fonts, reveal observer)
├── lib/               Photo URL builder, coordinate formatting, site config
├── pages/             Routes, including [slug] pages and sitemap.xml
├── scripts/           Shared client-side filter controller
└── styles/            tokens.css, global.css, utilities.css
scripts/               Dev-only tooling (photo library, QA, audit); never shipped
docs/plan.md           Design direction and decision log
```

## Content model

All content lives in typed modules in `src/data/`, separate from the UI:

- `destinations.ts`: places, coordinates, facts, highlights, galleries, related links
- `journeys.ts`: the journey catalogue (summary, price, difficulty, duration) plus filter bands
- `itineraries.ts`: per-journey detail: route points, days, inclusions, stays, notes
- `experiences.ts`: the five experience categories
- `articles.ts` and `articles-content.ts`: journal metadata and article bodies (reading time is computed)
- `photos.json`: the photo library, generated by `scripts/build-photo-library.mjs`
- `taxonomy.ts`: regions, landscape categories and difficulty levels

Pages render everything at build time from this data, so a journey listed on one page always matches its detail page.
To add a journey, add a catalogue entry in `journeys.ts` and an itinerary keyed by the same slug in `itineraries.ts`;
the build fails loudly if one is missing.

## Design system

Defined as CSS custom properties in `src/styles/tokens.css`.

- **Palette, Highland Earth:** Warm Ivory `#F7F4EC` (dominant), Warm Linen `#E9E1D0`, Forest Green `#293B30`,
  Burnt Clay `#B16F4A` (the single accent), Sage `#778477`, Earth Taupe `#A99B7F`, Charcoal `#34342E`.
- **Contrast:** the brief's accent and secondary text colours fall just under WCAG AA at small sizes, so darker
  same-hue steps are used for small text (`#8F4F33`, `#5C5B52`, and `#C9C1AE` / `#D99A73` on forest).
- **Type:** Playfair Display for editorial headlines (no italics), DM Sans for everything else, on a
  fluid scale with moderate display sizes.
- **Grid:** 4 / 8 / 12 columns, 1440px maximum width, 20px to 80px gutters.
- **Identity motif:** real coordinates set as field-note labels, and a dashed clay "route line" that appears on the
  homepage, the itinerary spine and the maps.
- **Motion:** gentle hero reveal, fade-up on selected blocks, CSS scroll-driven parallax on a few images, shared-element
  morph from article cards to article pages. Everything respects `prefers-reduced-motion`.

## Photography

All photographs are by independent photographers on [Unsplash](https://unsplash.com), used under the Unsplash
License, hotlinked from Unsplash's image CDN with responsive sizes and AVIF/WebP. Photos carry no visible caption or
credit on the pages themselves (the Unsplash License does not require one); every photographer is credited on
`/credits`. Photos are graded on the CDN (imgix `sat` / `con`, set per photo in `src/lib/photos.ts`) so muted and vivid frames read as
one set, and no photograph appears twice on the same page: `photoPicker()` hands frames out per page and `npm run audit`
fails if one repeats. Each photo's description is used as its alt text, and names a specific place only where the photographer
recorded it; otherwise it describes the subject. To change the library, edit the picks in `scripts/build-photo-library.mjs` and run
`node scripts/build-photo-library.mjs` (it records exact pixel dimensions so images never cause layout shift).

## Honesty notes

- Prices are **illustrative**, labelled as such wherever they appear, and in rupiah per person, twin share.
- There are **no testimonials, statistics, awards, partnerships or certifications**. Our Story says so explicitly.
- The team is described by **role**, not by invented names or faces.
- The contact address uses the reserved `.example` domain, which cannot receive mail, and the page says so.
- Map pins for camps and stations without published coordinates are marked **approximate**.

## Quality checks

With `npm run preview` running in another terminal:

```bash
npm run qa          # every route at desktop, tablet and mobile: console errors, failed requests,
                    # broken images, horizontal overflow, h1 and landmarks; drawer and header behaviour
npm run test:ui     # click-through of every interactive feature: filters, search, deep links, maps,
                    # itinerary, lightbox, copy button, keyboard and reduced-motion behaviour
npm run audit       # internal link and anchor integrity, axe-core accessibility (WCAG 2.1 AA) on
                    # every page, lab LCP/CLS, a check that every photo resolves, and that no photo repeats on a page
```

These drive the locally installed Microsoft Edge through `playwright-core`. On another machine, change the
`executablePath` in the scripts to a local Chrome or Edge. Results and screenshots go to `.evidence/` (gitignored).

Latest run at the time of writing: all 42 routes clean at three viewports, 43/43 interaction checks passing, 0 axe
violations on 82 page loads, 0 broken internal links, 75/75 photos resolving, no photo repeated on any page. Lab LCP and CLS were measured on an
unthrottled local server and are indicative only; real-world Core Web Vitals need field data from a deployed site.

## Credits

Design and development: TERRAWAY portfolio project. Photography: see `/credits`. Map data © OpenStreetMap
contributors; archipelago outline from Natural Earth (public domain).
