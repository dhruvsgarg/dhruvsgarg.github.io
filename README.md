# dhruvsgarg.github.io

Personal academic website of Dhruv Garg (PhD student, CS, Georgia Tech), served by GitHub Pages from the `master` branch at <https://dhruvsgarg.github.io/>.

This README is for maintaining the site and adding features. Work that is planned or in progress is tracked in **[docs/PLAN.md](docs/PLAN.md)**: one living plan, updated in place.

## Run locally

```sh
python3 -m http.server 8000     # then open http://localhost:8000
```

Opening `index.html` directly (`file://`) does **not** work: `scripts.js` loads its JSON with `fetch()`, which browsers block for local files. The section then shows "Error loading publications."

There is no build step and no dependencies. Fonts (Merriweather) and icons (Font Awesome 5.15) come from CDNs.

## Files

```
.
├── index.html          # the whole page: <head> metadata, header, nav and every section
├── styles.css          # all styling: theme variables at the top, responsive rules (@media) near the end
├── scripts.js          # theme toggle; renders the JSON-driven sections; image rotator and modal; travel map; nav scroll offset
├── publications.json   # publication data (see below)
├── experience.json     # internships, one card per project (see below)
├── highlights.json     # highlight items and map places (see below)
├── images/
│   ├── profile.png     # header photo; also the og:image / twitter:image
│   ├── demo.jpg        # template screenshot (unused)
│   └── thumbs/         # publication thumbnails
├── docs/PLAN.md        # the current plan for site changes
├── .nojekyll           # tells GitHub Pages to serve files as they are, without Jekyll
└── LICENSE             # MIT (from the original template)
```

## Page structure

`index.html` sections, in order: header (name, contact, social icons, photo) → sticky `nav.top-nav` → `#about` (intro and research-topic tiles) → `#latest` → `#publications` → `#experience` → `#highlights` → `#awards` → `#services` → footer.

- **Adding a section:** add a `<section id="...">` inside `<main>` and a matching `<li><a href="#...">` in `nav.top-nav`. `scripts.js` gives every section a `scroll-margin-top` automatically, so the sticky nav doesn't cover its heading.
- **Hand-written in HTML:** About (including the research-topic tiles, `ul.research-topics`: one sentence per topic, no paper links, under-review work unnamed), Awards and Service. Publications, Experience, Latest and Highlights are rendered by `scripts.js` from JSON.

## Layout and theme

**Width.** `body` is capped at `--container` (1160px). The header, footer and text sections stay in a centered `--column` (760px). Sections with `class="section-wide"` (Latest, Experience, Highlights) use the full width. A new section is narrow by default; add `section-wide` only if it holds a card grid. Grids: Experience project cards (`.exp-projects`) and Highlights items (`.hl-grid`) are two columns from 900px, Latest is three columns from 1080px, and everything is one column below that. Publications is always one column. Grid columns use `minmax(0, 1fr)` so long text can't push the page wider than a phone screen.

**Light/dark theme.** All colors are CSS variables at the top of `styles.css`: `:root` is light, `:root[data-theme="dark"]` is dark, and a `prefers-color-scheme: dark` copy of the dark block covers visitors without JavaScript. **When you add or change a color, set it in all three blocks**, and use `rgba(var(--accent-rgb), a)` for accent tints rather than a fixed rgba.

- An inline script in `<head>` sets `data-theme` before the first paint: the OS theme, or the visitor's choice if they used the toggle during this visit (`sessionStorage`, so the next visit follows the OS again). It also sets the `theme-color` meta tag.
- The toggle (`#theme-toggle`, right end of the sticky nav) switches light/dark; `initThemeToggle()` in `scripts.js` handles it and follows OS changes until the visitor has toggled. There is no "auto" state on purpose.
- Dark mode: logos (`img.contain`) sit on a light chip; the map darkens only its tile layer with a CSS filter, so markers, routes, legend and popups keep their colors; body text weight goes from 300 to 400.
- Contrast (WCAG AA, 4.5:1): light accent `#456db0` is 5.2:1 on white and 4.65:1 on the tinted link chips; dark accent `#8ab4f8` is 8.6:1 on `#12161c`. Recheck if you change a color.

## publications.json

`scripts.js` loads `publications.json` and renders each entry as a card: a thumbnail on the left, text on the right. Clicking the thumbnail opens it full-size in the modal.

```json
{
  "publications": [
    {
      "title": "Paper Title",
      "authors": ["D Garg", "A Other"],
      "venue": "NSDI 2025",
      "thumbnail": "images/thumbs/paper.png",
      "selected": 1,
      "award": "",
      "links": { "pdf": "...", "doi": "...", "link": "...", "code": "...", "project": "...", "video": "..." }
    }
  ]
}
```

| field | meaning |
|---|---|
| `title`, `venue` | plain text |
| `authors` | list of names; any name containing `D Garg` is bolded (`.highlight-name`) |
| `thumbnail` | path under `images/thumbs/`, or a list of images (see "Image rotator") |
| `selected` | `1` = shown in the default "Selected Publications" view; `0` = shown only after "Show All" |
| `award` | optional badge next to the venue; leave `""` for none |
| `links` | all optional; shown in the order pdf, doi, link, code, project, video as `[PDF] [DOI] [Link] [Code] [Project Page] [Video]` |

The list order in the file is the display order (newest first).

**Papers under double-blind review:** use an anonymized or changed title, or a placeholder such as "A work on scheduling for datacenter workloads", with venue "Under Review". Don't link a PDF. Restore the real title and add links once the paper is public.

## Image rotator

`createRotator(images, alt, size)` in `scripts.js` builds every image box (publications, experience, highlights). `images` is a path or a list whose items are paths or `{ "placeholder": "Photo coming soon" }` (a styled box with that text). With several images it cross-fades every 5 s; it pauses on hover/focus and while off-screen. Under `prefers-reduced-motion` it doesn't rotate, and the dots switch images by hand. A click opens the current image in the modal. Paths containing `/logos/` are fitted without cropping.

## experience.json

```json
{ "experience": [ {
  "org": "...", "group": "...", "role": "...", "location": "...",
  "start": "2026-08-31", "end": "2026-12-17",
  "projects": [ {
    "title": "...", "summary": "...",
    "demo": { "event": "...", "when": "Oct 12–15, 2026" },
    "images": ["images/..", { "placeholder": "..." }], "links": { "Label": "url" }
  } ]
} ] }
```

`group`, `location`, `demo` and `links` are optional. Dates are `YYYY-MM` or `YYYY-MM-DD`. Each project is one card. SK hynix work is unpublished and double-blind: no numbers, plots, or system or paper names (see docs/PLAN.md).

## highlights.json

```json
{ "places": [ { "id": "sf", "name": "San Francisco, CA, USA", "lat": 37.77, "lng": -122.42, "category": "race" } ],
  "highlights": [ {
    "date": "2026-11-01", "title": "...", "text": "...",
    "categories": ["life"], "images": [], "places": ["sf"], "route": false, "links": { "Label": "url" }
  } ] }
```

- `date`: `YYYY-MM` or `YYYY-MM-DD`; `null` shows "Date TBD" and sorts last. Newest first.
- `categories`: `research`, `internships`, `talks`, `life`. Labels, order and which sections start open are the `CATEGORIES` constant in `scripts.js`. An item appears in every category it lists.
- "Latest" = the 3 newest dated items. Items without `images` render as a compact line.
- Place categories (marker colors, `PLACE_COLORS` in `scripts.js`): `conference`, `talk`, `road-trip`, `national-park`, `race`, `work`, `vacation`, `layover`. A place is shown on the map only if at least one item lists it in `places`.
- **Adding a trip or event:** (1) add any new place to `places` with an `id`, name, `lat`/`lng` (right-click the spot in Google Maps to copy them) and a `category`; (2) add one item to `highlights` with `categories: ["life"]` (or `talks`, ...) and `places: ["that-id"]`. Nothing else to touch. An existing place can be reused by many items.
- `route: true` joins the item's `places`, in order, as a line on the map.
- The map (Leaflet 1.9.4 from unpkg with SRI hashes, OpenStreetMap tiles) is loaded only when "Life Adventures" is first opened. Update the hashes in `LEAFLET` if you change the version.

## Images

- Thumbnails are shown at about 200 px wide. Keep them small: a width of about 400–600 px, under ~150 KB, in PNG for diagrams and JPG or WebP for photos.
- Use lowercase file names with underscores, e.g. `images/thumbs/client_availability_fl.png`.
- For `images/profile.png`, keep the absolute URL in the `og:image` and `twitter:image` meta tags in sync if you rename it.

## Checklist for every update

1. Run the site locally and check the changed section, also on a narrow (mobile-width) window and in both light and dark themes (nav toggle).
2. Update `Last updated: <Month Year>` in the footer.
3. If the year has changed, check the About text (e.g. "fourth year PhD student").
4. If you change the name, title or social profiles, also update the `<meta>` tags and the JSON-LD block in `<head>`.
5. Don't publish unpublished results (numbers, plots) from papers in progress or from internships. Describe the work, and add the results when the paper is public.
6. Commit to `master` and push. GitHub Pages redeploys within a minute or two.

## Credits

Design and original source: [Yuhui Zhang's website](https://cs.stanford.edu/~yuhuiz/) (minimal academic template). MIT License.
