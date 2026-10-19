# Booking-first prototype (Claude variant)

Parallel prototype of `02 Mainframe/03_THY_OAK_HOUSES/04_Direct_Booking_Website/specs/2026-09-16-booking-first-property-page-design.md`.
A separate ChatGPT variant lives at `.claude/worktrees/booking-first-prototype/prototypes/booking-first/`.

Self-contained: no imports from `website/` or `shared/`. Photos and logo copied into `assets/`.

## Versions

| Version | Folder | What it is |
|---|---|---|
| **v3 (current)** | `index.html` (forside), `tiny/`, `ocean/`, `om-os/` | Agreed middle ground (below) |
| v2 | `v2-airbnb/` | Close Airbnb copy — over-corrected |
| v1 | `v1-rail/` | Full-height forest rail as in the reference mockup |

v3 code: `styles/listing.css` · `scripts/listing.js` (house pages) · `scripts/front.js` (forside) · content in `data/tiny.js`, `data/ocean.js`.
Serve the project root and go to `/prototypes/booking-first-claude/`.

## Forside

Compact entry page per the plan: two house cards plus Om os. No search, filters, prices or booking form; booking lives on each house page.
Everything factual is read from the house data files, `review-stats.js` and the photo projection, so it cannot drift from the house pages.
The combined rating is computed from both houses, weighted by review count. Copy for the intro, "Stedet" and "Book direkte" comes from the older `website/index.html`.
The logo on every page links to the forside.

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
(`isBlocked(date)`, `quote(req)`). Replace it with Lodgify / Hospitable. Prices are labelled **Demo**.
Demo: nights on the 10th–14th of any month are booked. Force states: `?engine=fail`, `?engine=slow`, `?engine=unavailable`.

## Content still missing for MVP

- Photo of Brian & Mona
- Contact email / phone
- Cancellation and privacy policies

Listing facts (beds, amenities, rules) and review numbers were matched to the Mainframe property files and the live Airbnb listings on 2026-10-19.

## Photos

The gallery is a **projection of the Mainframe**. Do not edit `data/photos.generated.js` or `assets/{tiny,ocean}/photos/` by hand.

- Source of truth (order, room, alt text, uses): `02 Mainframe/03_THY_OAK_HOUSES/01_Properties/photos/` (`PHOTOS_CONTRACT.md` + one registry per house).
- Image store: `03 Output/Assets/ThyOakHouses/airbnb-photos/{house}/` (originals) and `.../web/{id}.jpg` (1600px).
- Regenerate after a registry change: `node tools/project-photos.mjs` from `03_Thy_Oak_Houses/`. `--check` reports drift without writing.

The older hand-picked web copies (`assets/{tiny,ocean}/*.jpg`) are still used by the story and sleep sections.
