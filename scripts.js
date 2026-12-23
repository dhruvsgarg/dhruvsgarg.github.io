// Global variables
let allPublications = [];
let showingSelected = true;

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
  initThemeToggle();

  // Load publications data
  loadPublications();
  loadExperience();
  loadHighlights();

  // Initialize animation delays for sections
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.animationDelay = `${index * 0.1}s`;
  });

  // Adjust anchors so sticky header does not cover section headings
  function adjustSectionScrollOffset() {
    const nav = document.querySelector('.top-nav');
    const offset = (nav && nav.offsetHeight) ? nav.offsetHeight + 12 : 64; // px
    document.querySelectorAll('section').forEach(s => {
      s.style.scrollMarginTop = `${offset}px`;
    });
  }

  // run once and on resize
  adjustSectionScrollOffset();
  window.addEventListener('resize', adjustSectionScrollOffset);

  // Add event listener for toggle button
  const toggleButton = document.getElementById('toggle-publications');
  if (toggleButton) {
    toggleButton.addEventListener('click', togglePublications);
  }

});

// ---------------------------------------------------------------------------
// Theme: starts in the OS theme (set in <head> before paint); the nav toggle
// switches light/dark for the rest of the visit (sessionStorage).
// ---------------------------------------------------------------------------

const THEME_COLORS = { light: '#ffffff', dark: '#12161c' };

function savedTheme() {
  try { return sessionStorage.getItem('theme'); } catch (e) { return null; }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = THEME_COLORS[theme];
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const current = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current());
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      try { sessionStorage.setItem('theme', next); } catch (e) { /* storage blocked: still switch */ }
      applyTheme(next);
    });
  }
  // Follow OS changes until the visitor has picked a theme themselves
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', e => { if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light'); });
  }
}

// Load publications from JSON file
function loadPublications() {
  fetch('publications.json')
    .then(response => {
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      allPublications = data.publications;
      renderPublications(true);
    })
    .catch(error => {
      console.error('Error loading publications:', error);
      // Create fallback publications display if JSON loading fails
      displayFallbackPublications();
    });
}

// Fallback if JSON loading fails
function displayFallbackPublications() {
  const container = document.getElementById('publications-container');
  container.innerHTML = `Error loading publications.`;
}

// Toggle between showing all or selected publications
function togglePublications() {
  showingSelected = !showingSelected;
  renderPublications(showingSelected);

  // Update button text
  const toggleButton = document.getElementById('toggle-publications');
  toggleButton.textContent = showingSelected ? 'Show All' : 'Show Selected';
  const toggleHeader = document.getElementById('toggle-header');
  toggleHeader.textContent = showingSelected ? 'Selected Publications' : 'All Publications';
}

// Render publications based on selection state
function renderPublications(selectedOnly) {
  const publicationsContainer = document.getElementById('publications-container');
  publicationsContainer.innerHTML = '';

  const pubsToShow = selectedOnly ?
    allPublications.filter(pub => pub.selected === 1) :
    allPublications;

  pubsToShow.forEach(publication => {
    const pubElement = createPublicationElement(publication);
    publicationsContainer.appendChild(pubElement);
  });
}

// Create HTML element for a publication
function createPublicationElement(publication) {
  const pubItem = document.createElement('div');
  pubItem.className = 'publication-item';

  // Create thumbnail
  // `thumbnail` may be a string or a list of images
  const thumbnail = createRotator(publication.thumbnail, `${publication.title} thumbnail`);

  // Create content container
  const content = document.createElement('div');
  content.className = 'pub-content';

  // Add title
  const title = document.createElement('div');
  title.className = 'pub-title';
  title.textContent = publication.title;
  content.appendChild(title);

  // Add authors with highlight
  const authors = document.createElement('div');
  authors.className = 'pub-authors';

  // Format authors with highlighting
  let authorsHTML = '';
  publication.authors.forEach((author, index) => {
    // Highlight your name
    if (author.includes('D Garg')) {
      authorsHTML += `<span class="highlight-name">${author}</span>`;
    } else {
      authorsHTML += author;
    }
    if (index < publication.authors.length - 1) {
      authorsHTML += ', ';
    }
  });

  authors.innerHTML = authorsHTML;
  content.appendChild(authors);

  // Add venue with award if present
  const venueContainer = document.createElement('div');
  venueContainer.className = 'pub-venue-container';

  const venue = document.createElement('div');
  venue.className = 'pub-venue';
  venue.textContent = publication.venue;
  venueContainer.appendChild(venue);

  // Add award if it exists
  if (publication.award && publication.award.length > 0) {
    const award = document.createElement('div');
    award.className = 'pub-award';
    award.textContent = publication.award;
    venueContainer.appendChild(award);
  }

  content.appendChild(venueContainer);

  // Add links if they exist
  if (publication.links) {
    const links = document.createElement('div');
    links.className = 'pub-links';
    // Helper to create a link element
    const makeLink = (href, label) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return a;
    };

    // Order: pdf, doi, link, code, project, video
    let firstAdded = false;
    if (publication.links.pdf) {
      if (firstAdded) links.appendChild(document.createTextNode(' '));
      links.appendChild(makeLink(publication.links.pdf, '[PDF]'));
      firstAdded = true;
    }
    if (publication.links.doi) {
      if (firstAdded) links.appendChild(document.createTextNode(' '));
      links.appendChild(makeLink(publication.links.doi, '[DOI]'));
      firstAdded = true;
    }
    if (publication.links.link) {
      if (firstAdded) links.appendChild(document.createTextNode(' '));
      links.appendChild(makeLink(publication.links.link, '[Link]'));
      firstAdded = true;
    }
    if (publication.links.code) {
      if (firstAdded) links.appendChild(document.createTextNode(' '));
      links.appendChild(makeLink(publication.links.code, '[Code]'));
      firstAdded = true;
    }
    if (publication.links.project) {
      if (firstAdded) links.appendChild(document.createTextNode(' '));
      links.appendChild(makeLink(publication.links.project, '[Project Page]'));
      firstAdded = true;
    }
    if (publication.links.video) {
      if (firstAdded) links.appendChild(document.createTextNode(' '));
      links.appendChild(makeLink(publication.links.video, '[Video]'));
      firstAdded = true;
    }

    content.appendChild(links);
  }

  // Assemble the publication item
  pubItem.appendChild(thumbnail);
  pubItem.appendChild(content);

  return pubItem;
}

// Modal functionality for viewing original images
function openModal(imageSrc) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  modal.style.display = "block";
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
  modalImg.src = imageSrc;
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.classList.remove('show');
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

// Close modal when clicking outside the image
window.onclick = function (event) {
  const modal = document.getElementById('imageModal');
  if (event.target == modal) {
    closeModal();
  }
}



// ---------------------------------------------------------------------------
// Image rotator (shared by Publications, Experience and Highlights)
// ---------------------------------------------------------------------------

const ROTATE_MS = 5000;

// images: a path, or a list of paths / { "placeholder": "text" }.
// size: 'lg' (publication cards, default) or 'sm' (highlight cards).
function createRotator(images, altText, size) {
  const list = (Array.isArray(images) ? images : [images]).filter(Boolean);
  const root = document.createElement('div');
  root.className = `rotator pub-thumbnail ${size === 'sm' ? 'rotator-sm' : ''}`;

  const slides = list.map((item, i) => {
    const slide = document.createElement('div');
    slide.className = 'rot-slide';
    if (typeof item === 'object') {
      slide.classList.add('rot-placeholder');
      slide.dataset.placeholder = '1';
      slide.textContent = item.placeholder || '';
    } else {
      const img = document.createElement('img');
      img.src = item;
      img.alt = altText || '';
      img.loading = 'lazy';
      if (item.includes('/logos/')) img.classList.add('contain');
      slide.dataset.src = item;
      slide.appendChild(img);
    }
    root.appendChild(slide);
    return slide;
  });

  let current = 0;
  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === current));
    dots.forEach((d, k) => d.classList.toggle('active', k === current));
  };

  const dots = [];
  if (slides.length > 1) {
    const dotBar = document.createElement('div');
    dotBar.className = 'rot-dots';
    slides.forEach((_, k) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'rot-dot';
      d.setAttribute('aria-label', `Show image ${k + 1} of ${slides.length}`);
      d.addEventListener('click', (e) => { e.stopPropagation(); show(k); });
      dotBar.appendChild(d);
      dots.push(d);
    });
    root.appendChild(dotBar);
  }
  if (slides.length) show(0);

  // Click (or Enter) opens the image currently shown
  const open = () => {
    const src = slides[current] && slides[current].dataset.src;
    if (src) openModal(src);
  };
  root.addEventListener('click', open);
  root.tabIndex = 0;
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') open();
  });

  // Auto-rotation: not with one image, nor under reduced motion
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduced) {
    let paused = false, visible = false, timer = null;
    const tick = () => {
      if (!root.isConnected) { clearInterval(timer); return; } // card was re-rendered
      if (!paused && visible) show(current + 1);
    };
    timer = setInterval(tick, ROTATE_MS);
    ['mouseenter', 'focusin'].forEach(ev => root.addEventListener(ev, () => { paused = true; }));
    ['mouseleave', 'focusout'].forEach(ev => root.addEventListener(ev, () => { paused = false; }));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }).observe(root);
    } else {
      visible = true;
    }
  }
  return root;
}

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

function fetchJSON(path) {
  return fetch(path).then(r => {
    if (!r.ok) throw new Error(`${path}: ${r.status}`);
    return r.json();
  });
}

function renderLinks(links) {
  const entries = Object.entries(links || {});
  if (!entries.length) return null;
  const box = el('div', 'pub-links');
  entries.forEach(([label, href]) => {
    const a = el('a', '', `[${label}]`);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    box.appendChild(a);
  });
  return box;
}

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

// "2026-08-31" / "2026-12-17" -> "Aug 31 – Dec 17, 2026"; "2025-05" / "2025-08" -> "May – Aug 2025"
function formatRange(start, end) {
  const p = d => { const [y, m, day] = d.split('-'); return { y, m: MONTHS[+m - 1], day: day ? +day : null }; };
  const a = p(start), b = p(end);
  const part = x => (x.day ? `${x.m} ${x.day}` : x.m);
  return a.y === b.y ? `${part(a)} – ${part(b)}, ${a.y}` : `${part(a)}, ${a.y} – ${part(b)}, ${b.y}`;
}

function loadExperience() {
  const box = document.getElementById('experience-container');
  fetchJSON('experience.json').then(data => {
    data.experience.forEach(job => {
      const wrap = el('div', 'exp-org');
      const head = el('div', 'exp-head');
      head.appendChild(el('span', 'exp-org-name', job.org));
      const meta = [job.group, job.role, job.location].filter(Boolean).join(' · ');
      head.appendChild(el('span', 'exp-meta', meta));
      head.appendChild(el('span', 'exp-dates', formatRange(job.start, job.end)));
      wrap.appendChild(head);

      const grid = el('div', 'exp-projects');
      job.projects.forEach(p => {
        const card = el('div', 'publication-item');
        card.appendChild(createRotator(p.images, p.title));
        const content = el('div', 'pub-content');
        content.appendChild(el('div', 'pub-title', p.title));
        content.appendChild(el('div', 'exp-summary', p.summary));
        if (p.demo) {
          const line = el('div', 'pub-venue');
          line.textContent = `Demo: ${p.demo.event}${p.demo.when ? ' · ' + p.demo.when : ''}`;
          content.appendChild(line);
        }
        const links = renderLinks(p.links);
        if (links) content.appendChild(links);
        card.appendChild(content);
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      box.appendChild(wrap);
    });
  }).catch(err => {
    console.error('Error loading experience:', err);
    box.textContent = 'Error loading experience.';
  });
}

// ---------------------------------------------------------------------------
// Highlights
// ---------------------------------------------------------------------------

// Labels and display order of the categories; `open` = expanded by default
const CATEGORIES = [
  { id: 'research', label: 'Research', open: true },
  { id: 'internships', label: 'Internships' },
  { id: 'talks', label: 'Talks & Demos' },
  { id: 'life', label: 'Life Adventures' }
];

// Marker colors per place category
const PLACE_COLORS = {
  'conference': '#4a74b9',
  'talk': '#7b5ea7',
  'road-trip': '#e07b39',
  'national-park': '#2f9e5b',
  'race': '#d6455d',
  'work': '#4a5568',
  'vacation': '#d4a017',
  'layover': '#9aa5b1'
};

let highlightsData = null;
let mapStarted = false;

function sortKey(h) {
  if (!h.date) return '';
  return h.date.length === 7 ? h.date + '-01' : h.date;
}

function formatMonth(date) {
  if (!date) return 'Date TBD';
  const [y, m] = date.split('-');
  return `${MONTHS[+m - 1]} ${y}`;
}

// Newest first; undated items last. Array.sort is stable, so ties keep file order.
function sortedHighlights(list) {
  return list.slice().sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}

function categoryChips(h) {
  const box = el('span', 'hl-chips');
  h.categories.forEach(id => {
    const c = CATEGORIES.find(x => x.id === id);
    if (c) box.appendChild(el('span', 'hl-chip', c.label));
  });
  return box;
}

function createHighlightElement(h, showChips) {
  const hasImages = h.images && h.images.length;
  const item = el('div', hasImages ? 'hl-item hl-card' : 'hl-item');
  if (hasImages) item.appendChild(createRotator(h.images, h.title, 'sm'));
  const body = el('div', 'hl-body');
  const top = el('div', 'hl-top');
  top.appendChild(el('span', 'hl-date', formatMonth(h.date)));
  if (showChips) top.appendChild(categoryChips(h));
  body.appendChild(top);
  body.appendChild(el('div', 'hl-title', h.title));
  if (h.text) body.appendChild(el('div', 'hl-text', h.text));
  const links = renderLinks(h.links);
  if (links) body.appendChild(links);
  item.appendChild(body);
  return item;
}

function loadHighlights() {
  const latestBox = document.getElementById('latest-container');
  const box = document.getElementById('highlights-container');
  fetchJSON('highlights.json').then(data => {
    highlightsData = data;
    const sorted = sortedHighlights(data.highlights);

    // Latest: the 3 newest dated items from all categories
    sorted.filter(h => h.date).slice(0, 3).forEach(h => latestBox.appendChild(createHighlightElement(h, true)));

    // One collapsible section per category
    CATEGORIES.forEach(cat => {
      const items = sorted.filter(h => h.categories.includes(cat.id));
      if (!items.length) return;
      const details = document.createElement('details');
      details.className = 'hl-category';
      details.open = !!cat.open;
      const summary = el('summary', '', `${cat.label} `);
      summary.appendChild(el('span', 'hl-count', `(${items.length})`));
      details.appendChild(summary);

      if (cat.id === 'life') {
        const mapBox = el('div', 'travel-map');
        mapBox.id = 'travel-map';
        mapBox.setAttribute('role', 'img');
        mapBox.setAttribute('aria-label', 'Map of places visited');
        details.appendChild(mapBox);
        // Load the map the first time this section is opened
        details.addEventListener('toggle', () => {
          if (details.open && !mapStarted) { mapStarted = true; startTravelMap(mapBox); }
        });
      }
      const grid = el('div', 'hl-grid');
      items.forEach(h => grid.appendChild(createHighlightElement(h, false)));
      details.appendChild(grid);
      box.appendChild(details);
    });
  }).catch(err => {
    console.error('Error loading highlights:', err);
    box.textContent = 'Error loading highlights.';
  });
}

// ---------------------------------------------------------------------------
// Travel map (Leaflet, loaded on demand)
// ---------------------------------------------------------------------------

const LEAFLET = {
  css: { href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', sri: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=' },
  js: { src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', sri: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=' }
};

function loadLeaflet() {
  return new Promise((resolve, reject) => {
    if (window.L) return resolve();
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = LEAFLET.css.href;
    css.integrity = LEAFLET.css.sri;
    css.crossOrigin = '';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = LEAFLET.js.src;
    js.integrity = LEAFLET.js.sri;
    js.crossOrigin = '';
    js.onload = () => resolve();
    js.onerror = () => reject(new Error('Leaflet failed to load'));
    document.head.appendChild(js);
  });
}

function startTravelMap(mapBox) {
  loadLeaflet().then(() => {
    const map = L.map(mapBox, { scrollWheelZoom: false }).setView([39, -40], 2);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const { places, highlights } = highlightsData;
    const byId = {};
    places.forEach(p => { byId[p.id] = p; });

    // Only places that some highlight refers to are shown (marker, legend, bounds)
    const used = new Set(highlights.flatMap(h => h.places || []));
    const shown = places.filter(p => used.has(p.id));
    shown.forEach(p => {
      const marker = L.circleMarker([p.lat, p.lng], {
        radius: 7, color: '#fff', weight: 1.5, fillColor: PLACE_COLORS[p.category] || '#4a74b9', fillOpacity: 0.9
      }).addTo(map);
      const pop = document.createElement('div');
      pop.appendChild(el('strong', '', p.name));
      const refs = sortedHighlights(highlights.filter(h => (h.places || []).includes(p.id)));
      if (refs.length) {
        const ul = document.createElement('ul');
        ul.className = 'map-popup-list';
        refs.forEach(h => ul.appendChild(el('li', '', `${formatMonth(h.date)}: ${h.title}`)));
        pop.appendChild(ul);
      }
      marker.bindPopup(pop);
    });

    highlights.filter(h => h.route && h.places && h.places.length > 1).forEach(h => {
      const pts = h.places.map(id => byId[id]).filter(Boolean).map(p => [p.lat, p.lng]);
      L.polyline(pts, { color: PLACE_COLORS['road-trip'], weight: 3, opacity: 0.7, dashArray: '6 6' })
        .bindTooltip(h.title).addTo(map);
    });

    // Legend: only categories in use
    const legend = L.control({ position: 'bottomleft' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div', 'map-legend');
      [...new Set(shown.map(p => p.category))].forEach(cat => {
        const row = el('div', 'map-legend-row');
        const dot = el('span', 'map-legend-dot');
        dot.style.background = PLACE_COLORS[cat] || '#4a74b9';
        row.appendChild(dot);
        row.appendChild(document.createTextNode(cat.replace('-', ' ')));
        div.appendChild(row);
      });
      return div;
    };
    legend.addTo(map);

    map.invalidateSize();
    const all = shown.map(p => [p.lat, p.lng]);
    if (all.length) map.fitBounds(all, { padding: [20, 20] });
  }).catch(err => {
    console.error(err);
    mapBox.textContent = 'The map could not be loaded.';
  });
}
