# Site plan

**Last updated: 2026-12-23**

This is the only plan file. Update it in place: change the date, mark items `done` or `dropped` (or delete them), and add new work. Don't create new plan files. When an item is done, describe the result in [README.md](../README.md), not here.

> This file is served publicly by GitHub Pages. Keep unpublished results (numbers, plots) out of it.

Status key: `todo` · `in progress` · `done` · `dropped` · `blocked (reason)`

---

## Where things stand

The SK hynix internship, the Experience section, the Latest strip, categorized Highlights, the shared image rotator and the lazy-loaded Leaflet travel map are all implemented, as are the light/dark theme and the wider layout. How they work and the JSON formats are in [README.md](../README.md). What is left is content (placeholders on the live page) and a few checks.

## Decisions to keep honoring

- **Confidentiality.** The SK hynix work is unpublished. The site describes the problem, the approach, the hardware and the public demos, with qualitative claims only: no numbers and no internal plots. After the paper is out: add links and final results.
- **Double-blind.** Both SK hynix projects will go to double-blind venues. On the site: no system or paper names, and no wording copied from a paper's title or abstract. Describe the work at the level of the public demo. Add the paper's name when it is accepted or public. This applies to `publications.json` too (README's "under review" rule). A diagram we draw ourselves is allowed only if it shows no more than the demo did.
- **A-Mosaic (Adobe)** is not going to a double-blind venue yet, so it stays named as is. Revisit if that changes.
- Don't name the road-trip friend unless they agree.

## Work items

### 1. Photos still to add: `todo`
All logos, the park photos and the finish time, lab-trip month, road-trip stops and park dates are in. What is left are photos, each a `{ "placeholder": ... }` entry in `highlights.json`:
- Half-marathon, road trip, lab trip to Orlando/Tampa. Optional: more national-park photos and parks (one place per item), older pre-2025 highlights.
- No stall photos: the booths show more than the demo, and they are unreadable at thumbnail size.
- Keep images small (see README "Images").

### 2. Still unknown: `todo`
- Whether the road-trip friend agrees to be named (until then, unnamed).

### 3. Checks not yet done: `todo`
Only the desktop render was checked (headless Chrome). Still to verify in a real browser:
- Mobile width (≈375 px): header, nav wrapping, Experience and Highlights cards.
- Open "Life Adventures": the map loads (and only then: no Leaflet request before), markers, legend, popups, the two routes.
- Rotation: cross-fade every 5 s, pause on hover, dots work, and no rotation with `prefers-reduced-motion: reduce`.
- Modal opens the image currently shown, not the placeholder.
- Theme: toggle on a real phone (the mobile browser bar should change color with it), and a Leaflet popup in dark mode.
- Optionally add a nav link for "Latest" (currently none).

### 4. When the SK hynix papers are public: `blocked (waiting on acceptance/arXiv)`
Add paper names, links and final results to the Experience cards and `publications.json`, and drop the double-blind wording.
