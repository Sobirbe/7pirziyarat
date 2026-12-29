# Yetti Pir Ziyarat

A specialist Naqshbandi pilgrimage website for foreign visitors to Uzbekistan, centred on the Seven Pirs of Bukhara: Abdulkhaliq Ghijduvani, Muhammad Arif Riwgari, Mahmud Anjir Faghnawi, Ali Ramitani, Muhammad Baba Sammasi, Sayyid Amir Kulal and Bahauddin Naqshband.

Static site, no build step. Five languages — English, Bahasa (Indonesian/Malay), Turkish, Russian and Uzbek (latest Latin orthography Ö Ğ Ş Ç) — with an introduction to the Naqshbandi path, a dedicated page per pir, a Leaflet/OpenStreetMap tourist map with numbered clickable shrine pins, indicative packages, a ziyarat guide, practical information, a credited photo gallery, a rotating "Today's wisdom" bar, and an enquiry form that prepares a copyable/email-ready summary (no backend yet).

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
node check.js   # content/structure checker
```

## Enable GitHub Pages

Repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**. No workflow file is needed; `.nojekyll` is included so files are served as-is.

## Files

- `index.html` — page shell, SEO/OG meta
- `assets/style.css` — styling (warm sand / turquoise / deep green)
- `assets/data.js` — all content in five languages, pir/package/gallery data
- `assets/app.js` — rendering, routing, map, wisdom rotation, gallery lightbox, enquiry form
- `check.js` — verifies language-dictionary parity, seven pirs, three packages, credits, no invented licence/reviews, file presence and size

## Honesty rules built in

- Prices are **indicative** and labelled "confirmed on enquiry"; anchor prices ($199/car one-day, $399/person three-day group) follow current market benchmarks.
- No invented licence number, reviews, ratings, traveller counts or confirmed departure dates. Group departures (Ramadan / Eid / September) are "dates to be confirmed — register interest".
- Popular customs (wish tree, Sangi Murod stone, "three visits = Hajj") are labelled popular belief/custom, never tariqat doctrine.
- Map pins use verified coordinates where available; village-level pins are labelled approximate.
- Where no licensed photo of a shrine exists, a medallion placeholder is shown instead of another shrine's picture.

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
5. Replace medallion placeholders with licensed/own photographs of the Riwgari, Faghnawi, Ramitani, Sammasi and Kulal shrines; verify exact shrine coordinates on the ground.
6. Custom domain, analytics, privacy/terms pages; later languages: Urdu, Persian, Arabic.

## Enrichment (2026-12-29)

- `assets/enrich.js`: per-pir history, works/teachings and reported sayings in all
  five languages, silsila timeline on the Introduction page, Sources section in
  About, expanded Today's Wisdom pool (28 sayings per language), and additional
  credited Wikimedia Commons photographs (pir pages + gallery).
- Sayings are reported sayings from named later sources, not verbatim records;
  contested dates are flagged on the pir pages and timeline.
- Shrines still without a licensed Commons photograph (Faghnawi, Ramitani, Sammasi) keep the medallion placeholder — no substitute images.
