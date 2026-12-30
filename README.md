# Yetti Pir Ziyarat

A specialist Naqshbandi pilgrimage website for foreign visitors to Uzbekistan, centred on the Seven Pirs of Bukhara, extended to the twelve Golden Chain shrines in Uzbekistan (plus Attar in Denov, Ahrar in Samarkand, Zohid in Oltinsoy, Darvesh Muhammad and Imkanagiy in Kitob) and a curated tier of more Naqshbandi shrines beyond the chain.

Static site, no build step. Five languages — English, Bahasa (Indonesian/Malay), Turkish, Russian and Uzbek (latest Latin orthography Ö Ğ Ş Ç) — with an introduction to the Naqshbandi path, a dedicated page per pir, a Leaflet/OpenStreetMap tourist map with numbered clickable shrine pins, indicative packages, a ziyarat guide, practical information, a credited photo gallery, a rotating "Today's wisdom" bar, and an enquiry form that prepares a copyable/email-ready summary (no backend yet).

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
node check.js   # content/structure checker (260 checks)
node tools/generate-seo.js   # regenerate static language pages after content edits
```

## Enable GitHub Pages

Repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**. No workflow file is needed; `.nojekyll` is included so files are served as-is.

## Files

- `index.html` — page shell, SEO/OG meta
- `assets/style.css` — styling (warm sand / turquoise / deep green)
- `assets/data.js` — all content in five languages, pir/package/gallery data
- `assets/chain.js` — five extra Golden Chain shrines, 12-vs-13 count note, Golden Chain package, tier-2 shrines; merged into the data at load
- `assets/redesign.js` — contact configuration (empty until owner supplies verified details) + redesign UI strings in five languages
- `assets/places.js` / `COORDINATES.md` — structured coordinate-verification record for all 16 places
- `assets/app.js` — rendering, routing, dropdown/hamburger nav, maps, planner, wisdom, gallery lightbox, enquiry form
- `en/ id/ tr/ ru/ uz/` — generated static SEO pages (regenerate: `node tools/generate-seo.js`); `sitemap.xml`, `robots.txt`, `404.html`
- `PROJECT_PROGRESS.md` — redesign status, classifications, outstanding owner inputs
- `IMAGE_CREDITS.md` — photograph attribution/licensing record
- `check.js` — verifies language-dictionary parity, twelve shrines, four packages, tier-2 shrines, credits, no invented licence/reviews, file presence and size

## Honesty rules built in

- Prices are **indicative** and labelled "confirmed on enquiry"; anchor prices ($199/car one-day, $399/person three-day group) follow current market benchmarks.
- No invented licence number, reviews, ratings, traveller counts or confirmed departure dates. Group departures (Ramadan / Eid / September) are "dates to be confirmed — register interest".
- Popular customs (wish tree, Sangi Murod stone, "three visits = Hajj") are labelled popular belief/custom, never tariqat doctrine.
- Map pins use verified coordinates where available; village-level pins are labelled approximate.
- Where no licensed photo of a shrine exists, an elegant medallion panel is shown instead of another shrine's picture.

## Image credits

All photographs are from Wikimedia Commons, credited in the gallery and on pir pages:

- Ulugbek Madrasa, Gijduvon — Alaexis, CC BY-SA
- Bahauddin Naqshband complex courtyard — Bgag, CC0
- Po-i-Kalyan, Bukhara — Maksimsokolov, CC BY-SA 4.0
- Samanid Mausoleum, Bukhara — Bgag (Bernard Gagnon), CC0
- Registan, Samarkand — Bernard Gagnon, CC0

Map tiles © OpenStreetMap contributors.

## Integration TODOs

1. Licensed local operator partner: identity, licence number, contract, deposit/cancellation terms — then publish them on About/Packages.
2. Real WhatsApp / Telegram number and contact email; wire the enquiry form to a backend or form service so enquiries are received automatically.
3. Confirm all package prices, hotel tiers and single-room supplements with suppliers.
4. Confirm real fixed-departure dates (Ramadan / Eid / September festival).
5. Replace medallion panels with licensed/own photographs of the Riwgari, Faghnawi, Ramitani, Sammasi and Kulal shrines; verify exact shrine coordinates on the ground.
6. Custom domain, analytics, privacy/terms pages; later languages: Urdu, Persian, Arabic.

## Enrichment (2026-12-29)

- `assets/enrich.js`: per-pir history, works/teachings and reported sayings in all
  five languages, silsila timeline on the Introduction page, Sources section in
  About, expanded Today's Wisdom pool (28 sayings per language), and additional
  credited Wikimedia Commons photographs (pir pages + gallery).
- Sayings are reported sayings from named later sources, not verbatim records;
  contested dates are flagged on the pir pages and timeline.
- Shrines still without a licensed Commons photograph (Faghnawi, Ramitani, Sammasi) keep the medallion panel — no substitute images.

## Golden Chain extension (2026-12-30)

- "Beyond the Seven Pirs" section: shrines 8–12 with cards, dedicated pages,
  second map (pins 8–12), timeline extended with the Ya'qub Charkhi
  (Tajikistan) gap, and a 10-day "Golden Chain — 12 shrines" indicative package.
- Count stated honestly: 12 main-chain masters buried in Uzbekistan;
  Maxdumi A'zam at Dahbed is a 13th famous shrine from the Dahbediya branch.
  No official "12 sites" list is claimed. Muhammad Zohid's Oltinsoy shrine is
  labelled local tradition — many chain sources place his tomb at Vakhsh,
  Tajikistan.
- Ahrar uses the existing credited Commons photo; Attar, Zohid, Darvesh
  Muhammad and Imkanagiy keep medallions with "view photo at source" links.
- Tier 2 "More Naqshbandi shrines" (not silsila-numbered): Muhammad Parsa
  madrasa/symbolic tomb in Bukhara (he is buried in Medina — stated on site),
  Chor Bakr Juybari necropolis, Maxdumi A'zam Dahbed (13th/branch), and Sufi
  Olloyor at Katta Vaxshuvor. Sayfiddin Bakharzi was researched and dropped:
  Kubrawiyya, pre-Naqshbandi. Add-on days noted on Packages.
