# Yetti Pir Ziyarat — Project Progress

Last updated: 2026-12-30 (redesign checkpoint, local; not yet pushed/live)

## Baseline preserved

Pre-redesign checkpoint copied to `hidden_files/checkpoint-pre-redesign/` (outside the
published site). All existing content kept: 7 Seven Pirs, 5 Golden Chain shrines,
4 tier-2 shrines, 5 languages, 4 packages, maps, 32 wisdom sayings/language,
25-photo gallery, enquiry form. Checker: `node check.js` — 260 checks, ALL PASSED.

## Orthography conflict (owner decision pending)

The master prompt's Phase 6 asked to revert Uzbek to O'zbek/G'ijduvon spelling.
That was **not applied**: the standing instruction across all sites is the latest
Uzbek Latin orthography (Ö Ğ Ş Ç). Uzbek content was instead checked for natural
expression within ÖĞŞÇ. Owner is being asked in parallel; if he confirms the
revert, it is a mechanical pass over data/enrich/chain/redesign + SEO regeneration.

## Completed and verified (local)

- **Design system**: palette #103F3A / #176D70 / #B99349 / #FAF7F0 / #F1E8D7 /
  #24332F / #66736D; serif display + readable sans body at 17.5px, generous
  line-height, centred titles, no duplicated headings, gold used sparingly.
- **Navigation**: single-row desktop nav with accessible dropdowns
  (Home / Discover / Sacred places / Plan your visit / Tours & prices / About /
  Contact), sticky header, language switcher, prominent Contact button;
  mobile hamburger with expandable submenus, 44px+ touch targets, no horizontal
  nav scrolling. All labels in 5 languages.
- **Homepage**: hero (Bahauddin Naqshband complex photo, credited), eyebrow,
  motto, two CTAs; ~120-word editorial introduction with photo; interactive
  route map + synchronized numbered route list (hover/focus highlights pin),
  schematic-line labelling, approximate legs; Meet the Seven Pirs cards;
  package cards with duration/start/price-basis + comparison table; wisdom
  editorial block with attribution note; why-us (verifiable claims only);
  planned departures labelled unconfirmed; photo strip; FAQ; contact teaser.
- **Coordinates**: all 16 places audited (OSM/Wikidata/TRIDM/registers).
  5 pins corrected — Riwgari (649 m, now OSM complex point 40.122834,64.499696),
  Faghnawi (5.6 km), Ramitani (10.2 km), Sammasi (10.9 km), Sufi Olloyor
  (1.9 km, still approximate); Darvesh promoted to exact. Structured record in
  `assets/places.js` + `COORDINATES.md`. Zohid approximate + identification
  disputed; Imkanagiy approximate/unverified at building level; Parsa symbolic
  tomb; Dahbed branch — honesty labels preserved.
- **Maps**: numbered pins, popups with profile link + Google/Yandex directions,
  active-pin highlighting, reset + fullscreen controls, scroll-wheel zoom off,
  dashed schematic route (not claimed as road geometry).
- **Shrine profiles**: table of contents, section hierarchy, references block,
  directions links, prev/next across the 12, teacher/successor labels with the
  Charkhi gap handled honestly; lineage-vs-route clarification on Introduction.
- **Packages**: comparison cards/table (group size + pricing unit explicit),
  expandable day-by-day, inclusions/exclusions, enquire buttons preselecting
  the package. Prices remain indicative drafts.
- **Planner**: arrival/days/group/style/mobility/language → recommends an
  existing package only (no interpolated prices), printable itinerary,
  enquire handoff with package + group size carried over.
- **Gallery**: category filters, keyboard-focusable figures, accessible
  lightbox (prev/next, arrow keys, Escape, swipe, focus return), credits.
- **Enquiry**: central `CONTACT` config in `assets/redesign.js`; fields incl.
  preferred language, accommodation, mobility, privacy acknowledgement;
  validation (required, positive-integer group size, email shape, privacy);
  form state + selected package preserved across language switching; honest
  copy-summary state — no empty mailto, no fake delivery claim.
- **SEO**: 150 generated static pages (`en/ id/ tr/ ru/ uz/` × home, 9 sections,
  16 shrines, 4 tours) with unique titles/meta, canonical, reciprocal hreflang
  + x-default, OG/Twitter, JSON-LD (WebSite/BreadcrumbList/TouristAttraction/
  TouristTrip; no ratings), `sitemap.xml` (151 URLs), `robots.txt`, `404.html`,
  legacy hash URLs preserved, `?lang=` deep links. Regenerate with
  `node tools/generate-seo.js`.
- **Accessibility/performance**: skip link, focus-visible rings, aria labels/
  expanded states, reduced-motion support, print stylesheet, lazy images with
  dimensions, deferred Leaflet with load retry, preconnect to image host.
- **Dev language removed**: no "medallion placeholder" / "integration stage"
  text visible; `IMAGE_CREDITS.md` records all 45 embedded Commons images.

## Implemented but awaiting external verification

- Live rendering after push (photos/maps from Commons/OSM/Leaflet CDNs,
  mobile widths 320–430px, dropdown behaviour) — no local browser available
  in the build environment; QA was checker + served-page HTTP checks +
  ID/reference audit. Parent must verify live in affected languages + mobile.
- Route-leg distances/times and distKm for moved pins: approximate road
  estimates derived from verified pins, not surveyed/routed. Verify with a
  routing service or on the ground before commercial use.
- Lighthouse scores not measured (no browser); targets not claimed.

## Awaiting owner-provided information

- Verified contact destination (email / WhatsApp / Telegram / phone) to
  activate enquiry delivery — fill `CONTACT` in `assets/redesign.js`; mailto
  button appears automatically once `CONTACT.email` is set. A form backend
  (e.g. Formspree/serverless) still needs owner account + authorization.
- Licensed operator identity/licence, office address, hours, booking/payment/
  cancellation terms — publish only when verified; site currently says tours
  are delivered with a licensed local operator, details confirmed at booking.
- Confirmed package prices, hotel tiers, departure dates (Ramadan/Eid/
  September festival currently "dates to be confirmed").
- Own/licensed photographs for Faghnawi, Ramitani, Sammasi, Zohid, Darvesh,
  Imkanagiy, Parsa, Sufi Olloyor (medallion + source link meanwhile).
- Uzbek orthography decision (ÖĞŞÇ kept vs master-prompt revert).
- Brand/domain confirmation (Yetti Pir Ziyarat; custom domain not bought).

## Unresolved / future

- Road-geometry routing (OSRM precompute) — schematic line labelled meanwhile.
- Future languages (Bahasa Melayu separate, Arabic RTL, Urdu, Persian,
  Uzbek Cyrillic) — architecture ready, translations not started.
- Imkanagiy building-exact coordinate; Zohid identification dispute.
- Analytics/privacy/terms pages at integration stage.

## Readiness assessment

- **Informational publication**: ready to push and verify live.
- **Commercial tourism operations**: not ready — no verified contact channel,
  operator, licence, confirmed prices/dates or payment route yet. The site
  states this honestly and takes no bookings or payments.

## Phase 2 (2026-12-30, local checkpoint — not yet pushed)
- **Road routes**: OSRM one-off precompute (2 requests, attributed) cached in
  `assets/routes.js` (25.9 KB, lazy-loaded with Leaflet). Seven Pirs circuit
  Bukhara→silsila→Bukhara 181.2 km / 204 min; Golden Chain circuit 1,247.6 km /
  1,141 min; all 16 legs road geometry, no schematic legs; free-flow estimates
  labelled; attribution © OpenStreetMap contributors (ODbL), routing OSRM/FOSSGIS.
  Displayed legs aligned to OSRM. Caveat: demo-server terms fit one-off
  attributed precompute; self-host/permission if routes become core/paid or
  need regular refresh; never live per-visitor OSRM calls.
- **QA fixes**: operator claim softened to future/conditional in 5 languages
  (no operator verified yet); hamburger breakpoint 900→1024px (nav overflow
  901–990px in id/tr/ru/uz); Uzbek ÖĞŞÇ guard extended to I18N.uz + Turkish
  "tartışmalı"→"bahsli" in Uzbek chain; pir TOC sec-shrine/sec-adab ids;
  gallery/strip keyboard access + lightbox focus trap; dropdown single-state
  ARIA; enquiry selects + planner preserved across language switch; map CDN
  failure fallback note; tier-2 document.title; focus outline turquoise.
  SEO pages: sibling footer nav, per-shrine og:image, fetchpriority, 44px
  language targets. Live QA: all pages/assets 200, sitemap 151, real 404;
  headless Chromium widths 320–1440 no overflow (external tiles/photos
  tunnel-blocked in that browser — verify live after push).
- **Performance measured**: initial local payload 424,249 B raw / 137,962 B
  gzip before → 425,382 / 138,734 after (app fixes added bytes), but Leaflet
  CSS+JS and places.js removed from initial load (lazy on map route), routes.js
  lazy, scripts deferred, hero preloaded, editorial image 960→640px, srcset
  480/960 + decoding async on cards/gallery, full-resolution originals → 960px
  thumbs. No Lighthouse (not installed) — no scores claimed. Biggest remaining
  win: per-language data split (~85–95 KB gzip est.), deferred as risky.
- **Imkanagiy pin**: still approximate 39.12633,66.98982 — Nominatim/Overpass
  found no building-level record; mosque node 154 m SSW may be the 1895
  register object, moving the pin would be guessing. Needs ground GPS.
- Checker: 279 checks, ALL PASSED. Uzbek ÖĞŞÇ confirmed by owner 2026-12-30.
