# Test results — sweet-potato-bd (run #739, 2026-12-25)

## Unit tests — `node tests/run-tests.js`
**40/40 passed.** Data integrity (8 facts / 8 varieties / 6 quality cards / 8 quiz, all bilingual, unique ids, verified figures present), planner math (55,555.6 cuttings/ha from 60 × 30 cm; 33 decimal → 7,419 cuttings, 1,402–5,326 kg; 247.105 decimal = 1 ha → 10,500–39,880 kg; DAE fertiliser scaling; value band), kitchen (4 servings → 520 g / 447 kcal / 3,687 µg vit A), input validation (area/price/servings), EN + বাংলা search, group filters, log validation (future/kg/date/note), import validation (app/favs/future/null), quiz grading (perfect/zero/unanswered/bad length), Bengali digits.

## Smoke tests — `node tests/smoke.mjs`
**46/46 passed** (23 checks × 1280px and 390px, headless Chromium over `file://` via CDP): title, 7 tabs, 8 fact cards, মিষ্টি আলু visible, no horizontal overflow, 8 varieties, বাংলা search narrows to 1, empty state, favourite persisted, planner cuttings/yield/value, invalid area rejected, kitchen 520 g, log empty state, log add + persisted, future log rejected, 8 quiz questions, quiz 8/8 + best saved, বাংলা toggle + persisted, typed-DELETE erase clears data, **0 page errors, 0 network requests**.

No repair cycles needed — first full run green on both suites.
