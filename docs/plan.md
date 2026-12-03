# TERRAWAY: build plan and design decisions

TERRAWAY is a fictional, premium curated adventure-travel brand for Indonesia. This repository is a frontend portfolio
project: a static, multi-page site with no booking, reservation, payment, or backend of any kind.

## Design Read

Reading this as: a multi-page brand and discovery site for international travellers drawn to Indonesia's less-visited
places, in an organic-editorial travel-magazine language, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

- ENERGY 3: full-bleed cinematic photography and confident serif headlines set the tone on every page.
- RHYTHM 3: sections change composition on purpose (offset photo pairs, an index list, a dark route section, a
  numbered essay column). No two adjacent sections share a layout.
- MOTION 2: hero reveal, restrained fade-up on chosen blocks, CSS scroll-driven parallax on a few images, cross-document
  view transitions. No scroll hijacking, no pinning, nothing that loops.

## Identity motif: field notes

1. **Coordinates as a voice.** Every place carries its real latitude and longitude, set in small tabular DM Sans
   (`8°39′S 119°35′E`). It appears on heroes, cards and map popups, and ties the site to real geography.
2. **The route line.** A thin dashed clay line with round stops. It connects the journeys on the homepage, becomes the
   day-by-day itinerary spine, and is drawn the same way on the Leaflet map. Same mark in three places.
3. **Chapter numbering.** Sections are numbered like a magazine feature (`No. 03`) in Playfair Display.

## Decisions (one line each)

| Decision | Reason |
|---|---|
| Astro 7, static output | Multi-page routes with zero JS by default fit "static-first, lightweight"; islands only where needed. |
| Vanilla TS scripts, no UI framework | Filters, drawer, itinerary and lightbox are small; a framework would add weight without benefit. |
| Native cross-document view transitions (CSS only) | Subtle page transitions with no router JS; browsers without support simply navigate normally. |
| Leaflet + OpenStreetMap standard tiles | Interactive markers and routes with no API key (CARTO now watermarks keyless tiles); attribution on every map. |
| Self-hosted Playfair Display + DM Sans (Fontsource) | Brief's typefaces; self-hosting avoids a third-party request on the critical path. |
| Unsplash photos hotlinked with credits | Unsplash License permits it; imgix params give AVIF/WebP and exact responsive sizes. |
| Captions only name verified places | The brief forbids misrepresenting locations; unverified shots get descriptive captions. |
| Warm Ivory dominant, Forest for weight, Clay as the single accent | Matches the brief's 45/25/20/5/5 distribution. |
| Darker same-hue text steps (`#8F4F33`, `#5C5B52`, `#C9C1AE`, `#D99A73`) | Brief's accent and secondary text miss AA at small sizes; these keep the hue and pass. |
| Display type capped (hero ~5.75rem, sections ~3.5rem) | Owner prefers moderate display sizes over oversized headlines. |
| Radius: 2px controls, 0 on photographs | Editorial print feel; photographs read as plates, not app cards. |
| Shadows only on the open mobile drawer and lightbox | Elevation used only where a layer truly sits above the page. |
| No team names or faces on Our Story | No real team data exists; roles are described instead of inventing people. |
| Prices shown as "Illustrative" in IDR | Demo pricing must not read as a real offer. |
| Contact uses a `.example` demo address and no form | No delivery integration exists, so nothing claims a message was sent. |
| CTAs "Explore Journeys", "Discover Destination", "Read More", "Get in Touch" | Required by the owner's brief (override of the generic-CTA rule, recorded here). |

## Phases

1. Foundation and design system (tokens, type, layout, nav, footer, routing, photo component, data model)
2. Core pages: Home, Destinations listing, Experiences, Our Story, Contact
3. Destination detail, Journeys listing and detail, filters, itinerary, maps, gallery
4. Journal listing and articles, search, reading time, motion and visual refinement
5. QA: routes, links, controls, breakpoints, console, accessibility, performance, README

Each phase is validated, committed and pushed to `origin/main` before the next begins.
