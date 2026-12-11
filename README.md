# JOES TECHNOLOGIES Website

The official website for **JOES TECHNOLOGIES**. This repository contains a lightweight, static website presenting the organisation, its technology services, selected projects, and contact information.

## Website

- Live website: http://joestechnologies.linkpc.net/
- Source repository: https://github.com/Quranhub1/joes-technologies

## Technology

- Semantic HTML5 pages
- Modular CSS stylesheets
- Native JavaScript ES modules
- JSON-LD structured data for the homepage and service pages
- XML sitemap and robots.txt
- No frontend framework or server-side runtime is required. A small Node.js build script assembles reusable HTML source components into the static, crawlable homepage before publishing.

## Project structure

```text
.
├── index.html                 # Generated homepage (do not edit directly)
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
├── privacy.html
├── terms.html
├── robots.txt
├── sitemap.xml
├── services/
│   ├── website-development-uganda.html
│   ├── custom-software-development-uganda.html
│   ├── school-management-software-uganda.html
│   ├── pharmacy-management-software-uganda.html
│   └── ai-application-development-uganda.html
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── tokens-base.css
│   │   ├── ambient-effects.css
│   │   ├── navigation-layout.css
│   │   ├── page-sections.css
│   │   ├── project-effects.css
│   │   ├── contact-responsive.css
│   │   ├── services.css
│   │   └── legal.css
│   └── js/
│       ├── main.js
│       └── modules/
│           ├── ambient-effects.js
│           ├── site-utils.js
│           ├── project-gallery.js
│           └── year.js
└── site-images/
```

## Homepage HTML components

The homepage is authored in reusable files under `components/`. Edit the relevant section file, then run `node scripts/build-homepage.js` from the repository root. This regenerates the root `index.html`, which is the file served to visitors and search engines. The generated page keeps the complete homepage HTML in the initial response; it does not fetch sections in the browser. Commit both the component source and regenerated `index.html`.

## Run locally

Because this is a static website, it can be previewed using any static HTTP server. For example, with Python installed:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000/ in a browser.

Run the command from the repository root. Opening the HTML files directly with `file://` is not recommended because browser module-loading restrictions can affect JavaScript ES modules.

## Editing guide

### Homepage styles

- Edit the focused stylesheet under `assets/css/` that owns the relevant component or layout.
- `assets/css/main.css` imports the homepage stylesheets in their intended order. Keep the import list in sync when adding or renaming a module.

### Service pages

- The five pages under `services/` share `assets/css/services.css`.
- Their titles, descriptions, canonical URLs, page content, FAQs, and structured data remain page-specific. Update those elements on the relevant page rather than copying them into a shared stylesheet.

### Privacy and terms pages

- `privacy.html` and `terms.html` share `assets/css/legal.css`.

### JavaScript

- `assets/js/main.js` is the homepage entry point.
- Homepage behavior is separated into modules under `assets/js/modules/`.
- The service and legal pages remain static HTML and load only the scripts they need.

### Images

- Keep website images in `site-images/` unless a component is deliberately migrated to another asset location.
- When changing image filenames, update every reference in HTML and JavaScript.

## SEO and publishing notes

- Keep `robots.txt` and `sitemap.xml` aligned with the public page URLs.
- Preserve each indexable page's unique title, meta description, canonical URL, and relevant structured data.
- The homepage includes a Google Search Console site-verification meta tag. Do not remove it unless the verification method is deliberately changed.
- After publishing changes, check the live pages and submit or refresh the sitemap in Google Search Console. Sitemap submission helps discovery; it does not guarantee indexing or rankings.

## Deployment

Upload the repository's static files while preserving the directory structure. The hosting service must serve the root `index.html`, the `assets/` directory, the `services/` pages, and the `site-images/` directory. After editing homepage components, run `node scripts/build-homepage.js` and upload the regenerated root `index.html` together with the repository's static files.

## Project status

This repository is the source for the JOES TECHNOLOGIES website. Product and service descriptions should accurately reflect their current development and availability status. Do not describe work-in-progress software as generally available, certified, or production-ready unless that status has been independently confirmed.

## Contact

Use the current contact links displayed on the website for enquiries.

---

© 2026 JOES TECHNOLOGIES.
