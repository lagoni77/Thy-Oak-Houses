---
title: TOH booking prototype implementation
type: implementation-guide
status: active
wing: thy_oak_houses
room: direct_booking
hall: output
created: 2026-09-16
last_reviewed: 2026-10-25
refinery_outcome: implement
source_ref:
  - 02 Mainframe/03_THY_OAK_HOUSES/04_Direct_Booking_Website/README.md
---
# Booking-first prototype (Claude variant)

Current release preparation and meaning: `02 Mainframe/03_THY_OAK_HOUSES/04_Direct_Booking_Website/README.md` (Release preparation slice — 2026-10-25). Current style: Mainframe `DESIGN_SYSTEM.md`; older design descriptions below are historical.

Implementation of `02 Mainframe/03_THY_OAK_HOUSES/04_Direct_Booking_Website/specs/2026-09-16-booking-first-property-page-design.md`.
Other build directions were retired on 2026-10-19.

Self-contained: no imports from `website/` or `shared/`. Photos and logo copied into `assets/`.

## Versions

| Version | Folder | What it is |
|---|---|---|
| **v3 (current)** | `index.html` (forside), `tiny/`, `ocean/`, `politikker/` | Agreed middle ground (below) |
| v2 | `v2-airbnb/` | Close Airbnb copy — over-corrected |
| v1 | `v1-rail/` | Full-height forest rail as in the reference mockup |

v3 code: `styles/listing.css` · `scripts/listing.js` (house pages) · `front-b/front-b.js` + `front-b/front-b.css` (forside) · content in `data/tiny.js`, `data/ocean.js`.
Serve the project root and go to `/prototypes/booking-first-claude/`.

## Forside

Current root: hero collage → two house choices → Stedet (five general area highlights with brass icons) → Om os with the real beach host photo and WhatsApp. DA/EN/DE use `scripts/i18n.js` and translated listing data. No booking form on the front page. Photo metadata is generated from Mainframe; other facts/translations are manually mirrored. Combined ratings are weighted from the dated review snapshot.

## Agreed level (Brian, 2026-09-18)

Principle: **borrow Airbnb's mechanics, not its signature.**

- Photos: big photo + thumbnail strip (spec), at a fixed 3:2 ratio — the page and photo column stay narrow enough that the hero is never letterboxed.
- Booking column: forest panel from the top of the page, beside title and photos, inside the 1120px page (not full-bleed).
- Type: hybrid, kept on the small side — title 36px, headings 24px, UI/body 16px, small 14px. Tune in `:root` of `listing.css`.
- Trust: quiet own format — rating in the facts line, reviews with quotes + Airbnb source link, short Værterne band. No laurel box, no host stats card.
- Kept from Airbnb: date popover calendar, guest steppers, outline icons on amenities + "Vis alle" dialog, sticky section nav, photo tour + viewer, mobile bottom bar + booking sheet.
- Dropped from Airbnb: 5-photo mosaic, Airbnb section names, Del/Gem, shadowed rounded cards.
- Section names follow the spec: Det vigtigste om huset · Sådan bor I · Godt at vide · Faciliteter · Ledighed · Oplevelsen · Anmeldelser · Beliggenhed · Værterne.

## Booking slot

`#booking` is the engine boundary. `BookingEngine` in `scripts/listing.js` is a mock
(`isBlocked(date)`, `quote(req)`). Hospitable is the selected future engine. Define its authority and checkout contract in Mainframe before replacing the mock. Prices are labelled **Demo**.
Demo: nights on the 10th–14th of any month are booked. Force states: `?engine=fail`, `?engine=slow`, `?engine=unavailable`.

## Content still missing for MVP

- Final cancellation and privacy policies (placeholders in `politikker/`; finish during Hospitable integration)
- Domain and launch approval
- Generated deer replacement pending retrieval
- Exact Tiny map position still estimated from Brian’s marked screenshot

Real beach host photo and regular WhatsApp +45 25 88 25 58 are implemented.

Listing facts (beds, amenities, rules) and review numbers were matched to the Mainframe property files and the live Airbnb listings on 2026-10-19.

## Photos

The gallery is a **projection of the Mainframe**. Do not edit `data/photos.generated.js` or `assets/{tiny,ocean}/photos/` by hand.

- Source of truth (order, room, alt text, uses): `02 Mainframe/03_THY_OAK_HOUSES/01_Properties/photos/` (`PHOTOS_CONTRACT.md` + one registry per house).
- Image store: `03 Output/Assets/ThyOakHouses/airbnb-photos/{house}/` (originals) and `.../web/{id}.jpg` (1600px).
- Regenerate after a registry change: `node tools/project-photos.mjs` from `03_Thy_Oak_Houses/`. `--check` reports drift without writing.

The older hand-picked web copies (`assets/{tiny,ocean}/*.jpg`) are still used by the story and sleep sections.

## Cloudflare preview preparation

From this folder:

```sh
npm ci
npm run check:cloudflare
```

`tools/preview-package.mjs` owns the selected-file package; `.release/public/` is generated, `.release/manifest.json` records hashes. Historical variants, source notes, tooling and unused host PNGs are excluded. Existing unexpected output files stop the build instead of being silently included or deleted.

After the remaining image/location/privacy gates are resolved and publication is authorized: Brian authenticates with `npx wrangler@4 login`, verify the account with `whoami`, then deploy using the same preview config. No custom domain or DNS is configured. Review the hosted pages before any production connection. Preview noindex headers are not access protection.

Cloudflare references checked 2026-10-25: [static assets](https://developers.cloudflare.com/workers/static-assets/), [headers](https://developers.cloudflare.com/workers/static-assets/headers/), [Wrangler deploy/dry-run](https://developers.cloudflare.com/workers/wrangler/commands/workers/).

Toolchain is project-local: Wrangler 4.152.0, locked dependencies. Undici 7.30.1 is overridden to address the transitive advisories reported by npm audit; revalidate this override on Wrangler upgrades. `npm audit` reports zero known vulnerabilities on 2026-10-25.

The separate Om os page was retired on 2026-10-25. Header/footer links point to the front-page `#om-os`; legacy `/om-os` URLs redirect there. Its former HTML and renderer were moved to Output Trash.
