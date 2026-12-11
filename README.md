# JOES TECHNOLOGIES Website

The official website for **JOES TECHNOLOGIES**. This repository contains a lightweight static website presenting the organisation, its technology services, selected projects, and contact information.

## Website

- Live website: https://joestechnologies.linkpc.net/
- Source repository: https://github.com/Quranhub1/joes-technologies

## Technology

- Semantic HTML5 pages and reusable HTML fragments
- Modular CSS stylesheets
- Native JavaScript ES modules
- JSON-LD structured data for the homepage and service pages
- XML sitemap and robots.txt
- No frontend framework or server-side runtime is required. The small homepage entry point loads its header, footer and each content section from separate HTML files.

## Project structure

```text
.
├── index.html                 # Lightweight homepage shell
├── components/
│   ├── head.html
│   ├── header.html
│   ├── footer.html
│   └── sections/
│       ├── hero.html
│       ├── services.html
│       ├── about.html
│       ├── work.html
│       └── contact.html
├── scripts/
│   └── build-homepage.js
├── assets/
│   ├── css/                   # Modular stylesheets
│   └── js/
│       ├── main.js
│       └── modules/
│           ├── section-loader.js
│           ├── ambient-effects.js
│           ├── site-utils.js
│           └── project-gallery.js
├── services/
├── privacy.html
├── terms.html
├── robots.txt
├── sitemap.xml
└── site-images/
```

## Homepage sections

Each visible homepage area has its own HTML file. Edit the relevant file directly:

- Hero: `components/sections/hero.html`
- Services: `components/sections/services.html`
- About: `components/sections/about.html`
- Work and project gallery: `components/sections/work.html`
- Contact: `components/sections/contact.html`
- Navigation: `components/header.html`
- Footer: `components/footer.html`
- SEO metadata and structured data: `components/head.html`

The browser loads these fragments into the matching placeholders in `index.html` using `assets/js/modules/section-loader.js`. The existing CSS classes, IDs, links and visual design are retained. Keep the section IDs unchanged because navigation and styles depend on them.

After changing the homepage shell or its component list, run `node scripts/build-homepage.js` from the repository root. This regenerates the small root `index.html`. Changes to an individual section file do not require rebuilding the shell.

## Run locally

Serve the repository over HTTP; browser fetch requests do not work reliably from `file://` URLs.

```powershell
python -m http.server 8000
```

Open http://localhost:8000/.

## Styles and JavaScript

- Edit the focused stylesheet under `assets/css/`. `assets/css/main.css` imports the homepage stylesheets in their intended order.
- `assets/js/modules/section-loader.js` loads the HTML fragments.
- `assets/js/main.js` and its modules initialise homepage behaviour after all fragments have loaded.
- Service pages share `assets/css/services.css`; privacy and terms pages share `assets/css/legal.css`.

## SEO and publishing

The homepage title, metadata, Google Search Console verification tag and JSON-LD remain in the initial HTML head. The visible homepage content is loaded as HTML fragments after the shell loads, so ensure JavaScript is enabled and test the live page after publishing. Search engines can render JavaScript, but server-rendered HTML is generally more immediately crawlable.

Keep `robots.txt` and `sitemap.xml` aligned with public page URLs. After publishing, check the live pages and submit or refresh the sitemap in Google Search Console. Sitemap submission helps discovery; it does not guarantee indexing or rankings.

## Deployment

Upload the static files while preserving the directory structure, including `components/`, `assets/`, `services/` and `site-images/`. The host must serve the HTML fragments as same-origin files so the browser can fetch them. After changing the shell or loader, run `node scripts/build-homepage.js` and upload the regenerated `index.html` too.

## Project status

Describe products and services accurately according to their current development and availability status. Do not describe work-in-progress software as generally available, certified or production-ready unless independently confirmed.

© 2026 JOES TECHNOLOGIES.
