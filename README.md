# Sweet Potato BD — মিষ্টি আলু

Offline bilingual (English / বাংলা) guide to sweet potato — **misti alu** (*Ipomoea batatas*) — in Bangladesh: the rabi season, vine cuttings at 60 × 30 cm, BARI/BAU varieties, the ~10.5 vs ~40 t/ha yield gap, a field + kitchen planner, a harvest log and a quiz. Zero network requests, zero dependencies, works from `file://`.

**Live:** https://fahad3235.github.io/sweet-potato-bd/ · **Repo:** https://github.com/fahad3235/sweet-potato-bd
Muse Project Factory Ω run **#739** (2026-12-25, 10:00 Asia/Dhaka slot).

## Problem

Misti alu feeds char, coastal and homestead-edge plots where rice struggles, and its March–May harvest lands in the lean rice-shortage months — yet national yield averages only ~10.5 t/ha against ~40 t/ha in BARI trials. The knowledge that closes that gap (variety choice, top cuttings, spacing, balanced fertiliser) is scattered across DAE, BARI and journal documents. Sweet Potato BD puts source-labelled facts, a planner and a personal harvest log into one offline page any farmer or home cook can open on a phone.

## Features

1. **Guide** — 8 source-labelled facts: not-a-potato botany, rabi calendar (plant mid-Oct–end-Nov, harvest Mar–May), 25–30 cm top cuttings at 60 × 30 cm, the yield gap (10.5 national vs 39.88 t/ha BARI Mistialu-12 trial), ~302,073 t national production (FAOSTAT 2024), DAE fertiliser doses, USDA vitamin-A figures, lean-season food security.
2. **Varieties** — 8 entries (BARI Mistialu-12/15/9, Kamala Sundari, Tripty, BAU Sweet Potato-1/2, local) with EN/বাংলা search, group filter and favourites.
3. **Planner** — field: area in decimal → vine cuttings at 60 × 30 cm, yield band (national average 10.5 → Mistialu-12 trial 39.88 t/ha), DAE fertiliser scaled to the plot, optional value at *your* price; kitchen: servings × 130 g → grams, kcal and vitamin A (orange flesh). Validated inputs, outputs labelled estimates.
4. **Quality & Safety** — 6 cards: buying, curing, storage, sweet potato weevil, saving vines, cooking.
5. **Harvest log** — localStorage log (date/variety/kg/note), future dates rejected, running total.
6. **Quiz** — 8 bilingual questions with explanations and a persisted best score.
7. **Data** — JSON export, strict-validated import, typed-DELETE erase. EN/বাংলা toggle persisted, Bengali digits, 390px mobile layout.

## Stack

Vanilla HTML/CSS/JS, no build step, no dependencies. `js/core.js` holds data + pure logic (UMD: browser global + Node `module.exports` for tests); `js/app.js` is the UI. All state in `localStorage`.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/sweet-potato-bd.git
cd sweet-potato-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 40 unit tests: data integrity, planner math, validation, quiz, search
node tests/smoke.mjs      # 46 headless-Chromium smoke checks @1280px and @390px (needs a Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

Latest results: **40/40 unit + 46/46 smoke**, 0 page errors, 0 network requests, no horizontal overflow. See `TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages from `main` root. Any static host works; there is no server, database or environment variable.

## Data sources (verified 2026-12-25)

- DAE crop sheet via BAMIS (Agro News Today summary) — rabi planting window, 25–30 cm top cuttings, 60 × 30 cm spacing, fertiliser per hectare and per decimal.
- BARI variety trials, Heliyon 2023 (2021–22, five districts) — BARI Mistialu-12 39.88 t/ha; Sustainability 2021 on-farm trials — Mistialu-8/12/14 vs local check.
- FAOSTAT 2024 production 302,073 t; BBS figures via BARI researchers — 279,801 t on 26,528 ha (2020–21), national average ~10.5 t/ha.
- Bangladesh Agricultural University spacing trial (Nov 2021–Apr 2022) — BAU Sweet Potato-1..4 flesh colours, BAU-2 peak 24.72 t/ha at 60 × 30 cm.
- Banglapedia via Nexora BD — Kamala Sundari / Tripti 40–50 t/ha under good management; Daily Star Jan 2024 — Jamalpur area.
- USDA FoodData Central FDC 168482 — raw orange-fleshed nutrition per 100 g.

## Limitations

- Planner yield band spans national average to best trial result; your field will land somewhere inside (or below) depending on variety, soil and care. It is an estimate, not a promise.
- Fertiliser doses are DAE general recommendations; soil-test-based advice from your local DAE office takes precedence.
- Variety list is a curated subset (BARI has released 17+ lines), not a complete catalogue; seed/vine availability varies by district and season.
- Nutrition figures are for orange-fleshed roots; white/purple types differ.

## Status

PUBLISHED_AND_VERIFIED — public repo, GitHub Pages live, tests green (see `TEST_RESULTS.md`).
