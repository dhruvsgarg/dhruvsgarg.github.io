# Site plan

**Last updated: 2026-12-22**

This is the only plan file. Update it in place: change the date, mark items `done` or `dropped` (or delete them), and add new work. Don't create new plan files. When an item is done, describe the result in [README.md](../README.md), not here.

> This file is served publicly by GitHub Pages. Keep unpublished results (numbers, plots) out of it.

Status key: `todo` · `in progress` · `done` · `dropped` · `blocked (reason)`

---

## Where things stand

The SK hynix internship, the Experience section, the Latest strip, categorized Highlights, the shared image rotator and the lazy-loaded Leaflet travel map are all implemented. How they work and the JSON formats are in [README.md](../README.md). What is left is content (placeholders on the live page) and a few checks.

## Decisions to keep honoring

- **Confidentiality.** The SK hynix work is unpublished. The site describes the problem, the approach, the hardware and the public demos, with qualitative claims only: no numbers and no internal plots. After the paper is out: add links and final results.
- **Double-blind.** Both SK hynix projects will go to double-blind venues. On the site: no system or paper names, and no wording copied from a paper's title or abstract. Describe the work at the level of the public demo. Add the paper's name when it is accepted or public. This applies to `publications.json` too (README's "under review" rule). A diagram we draw ourselves is allowed only if it shows no more than the demo did.
- **Open question:** A-Mosaic (Adobe) is already a named "In Preparation" entry in `publications.json` and appears by name in Experience and Highlights. Check whether it is also going to a double-blind venue; if so, anonymize it everywhere.
- Don't name the road-trip friend unless they agree.

## Work items

### 1. Assets: `blocked (needs files from Dhruv / official press kits)`
- Official event logos for **OCP Global Summit** and **SC26**, from their media/press kits, saved small under `images/logos/` (don't alter them). Then replace the `"OCP logo coming soon"` and `"SC26 logo coming soon"` placeholders with the paths, in both `experience.json` and `highlights.json`. Paths containing `/logos/` are fitted without cropping.
- Photos to add, replacing the `{ "placeholder": ... }` entries in `highlights.json` / `experience.json`: OCP stall, SC26 stall, half-marathon, Atlanta → Sunnyvale road trip, lab trip to Orlando/Tampa, national parks.
- Keep images small (see README "Images").

### 2. Values to fill in (Dhruv): `todo`
Search the JSON files for `TBD` and `coming`.
- Half-marathon finish time (`highlights.json`, text "Finish time: TBD.").
- Lab trip month: March or April 2024 (currently `2024-03`; the text says "TBD"). Remove the "TBD" from the text once known.
- Atlanta → Sunnyvale road-trip stops: add the stop places to `places` (category `road-trip`) and list them in order in the item's `places`. The route is currently a straight line Atlanta → Sunnyvale. Confirm the dates (Aug 25–29, 2026).
- National parks: dates (items currently have `"date": null`, shown as "Date TBD"), friends' groups, photos, and more parks as separate items (one place each).
- Older highlights from before 2025 can be added.

### 3. Checks not yet done: `todo`
Only the desktop render was checked (headless Chrome). Still to verify in a real browser:
- Mobile width (≈375 px): header, nav wrapping, Experience and Highlights cards.
- Open "Life Adventures": the map loads (and only then: no Leaflet request before), markers, legend, popups, the two routes.
- Rotation: cross-fade every 5 s, pause on hover, dots work, and no rotation with `prefers-reduced-motion: reduce`.
- Modal opens the image currently shown, not the placeholder.
- Optionally add a nav link for "Latest" (currently none).

### 4. When the SK hynix papers are public: `blocked (waiting on acceptance/arXiv)`
Add paper names, links and final results to the Experience cards and `publications.json`, and drop the double-blind wording.
