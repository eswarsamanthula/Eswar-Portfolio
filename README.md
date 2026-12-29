# Eswar Samanthula — Portfolio

A personal portfolio for **Eswar Samanthula**, a Computer Science Engineering student at Amrita Amritapuri who learns by building software and research prototypes.

[![Live site](https://img.shields.io/badge/live-eswarsamanthula.dpdns.org-1B1B1B)](https://eswarsamanthula.dpdns.org/)
[![Repository](https://img.shields.io/badge/source-GitHub-181717?logo=github&logoColor=white)](https://github.com/eswarsamanthula/Eswar-Portfolio)
[![No runtime dependencies](https://img.shields.io/badge/runtime%20deps-0-DCE7D4)](package.json)

## Overview

The site is plain HTML, CSS and JavaScript. A small Node.js build generates the homepage and six case-study pages from `src/`. There is no framework, no bundler and no third-party runtime script; fonts are self-hosted.

- **Homepage** — featured project cards with live video previews, a searchable and filterable archive of 20 projects, about section and contact links.
- **Case studies** — six in-depth write-ups (`work/<slug>/`) covering the problem, approach, outcome and limitations for THFSA, Krikbuzz Live, PaperLens, Adaptive Traffic Controller, Vidhya and PRNU.
- **Design** — warm off-white / near-black editorial canvas, serif display type, high-contrast light and dark themes, responsive from 320 px upward.

## Highlights

- Light/dark theme with a persisted preference and system default
- Featured cards with hover and keyboard video previews, tap-to-play controls, MP4/WebM fallback, off-screen pause and reduced-motion support
- Archive search, category filters and shareable URL state
- Case-study pages with regular navigation, figures and stated limitations
- Accessible: skip link, semantic landmarks, visible focus styles, ARIA-labeled controls
- SEO and social: canonical URLs, Open Graph, Twitter cards and JSON-LD
- `sitemap.xml`, `robots.txt`, web app manifest, self-hosted fonts and a résumé download
- `sw.js` retires the legacy cache-only service worker and clears old caches

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup & styling | HTML5, modern CSS (custom properties, grid, fluid `clamp()` type) |
| Behaviour | Vanilla JavaScript (ES modules, no dependencies) |
| Build | Node.js script (`src/utils/build.mjs`), no npm dependencies |
| Fonts | Manrope and Newsreader, self-hosted WOFF2 (SIL Open Font License) |
| Media | WebP screenshots, MP4 + WebM previews, SVG diagrams |
| Hosting | GitHub Pages from the root of `master`, custom domain via `CNAME` |

## Project structure

```text
.
├── index.html                  # Generated homepage (committed, served by Pages)
├── work/<slug>/index.html      # Generated case-study pages
├── src/
│   ├── pages/index.html        # Homepage shell and metadata
│   ├── components/             # nav, projects, footer partials
│   ├── data/projects.json      # Single source of truth for all 20 projects
│   ├── styles/main.css         # Theme tokens, layout and components
│   └── utils/
│       ├── build.mjs           # Generates pages; verifies media manifest
│       └── main.js             # Theme, filters, search, video previews, menu
├── public/
│   ├── media/manifest.json     # Checksums and metadata for project media
│   ├── media/projects/<slug>/  # Thumbnails, screenshots, MP4/WebM previews
│   ├── fonts/                  # Self-hosted WOFF2 + licence files
│   ├── icons/favicon.svg
│   ├── cover.png               # 1200×630 social share image
│   └── resume.pdf              # Mirrored copy of ./resume.pdf
├── sw.js                       # Retires the legacy service worker
├── manifest.json               # Web app manifest
├── CNAME                       # eswarsamanthula.dpdns.org
└── sitemap.xml, robots.txt
```

## Getting started

Requirements: **Node.js 20+** for the build, and **Python 3** (or any static file server) for local preview.

```sh
npm run build     # regenerate index.html, work/*, sitemap.xml, robots.txt
npm run lint      # syntax-check build.mjs, main.js and sw.js
npm test          # verify generated pages and every media asset/hash
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> and try the project search, category filters, video previews, case-study navigation, theme toggle and résumé download.

| Script | What it does |
| --- | --- |
| `npm run build` | Generates the homepage and six case-study pages, `sitemap.xml` and `robots.txt`; validates the media manifest |
| `npm run lint` | Runs `node --check` on the three source scripts |
| `npm test` | Runs the build in `--check` mode to confirm generated output and media are current and intact |

## Editing content

- **Projects** live in `src/data/projects.json`. Projects with a `problem` field become featured cards and get a generated case-study page at `work/<slug>/`.
- **Page sections** live in `src/components/`; the home shell and metadata live in `src/pages/index.html`.
- **Appearance and behaviour** live in `src/styles/main.css` and `src/utils/main.js`.
- **Media** lives in `public/media/projects/<slug>/` and must be listed in `public/media/manifest.json`. The build verifies every referenced asset and its SHA-256 hash; update the manifest when media changes.
- After any source edit, run `npm run build`, `npm run lint` and `npm test`, then commit the generated `index.html`, `work/`, `sitemap.xml` and `robots.txt` together with the source.

## Deployment

GitHub Pages serves the repository root of `master` at **https://eswarsamanthula.dpdns.org/**. Keep `CNAME` in place. There are no deployment workflows: pushing to `master` publishes the committed generated files.

```sh
git checkout master
git pull
npm run build && npm run lint && npm test
git add -A && git commit -m "content: update portfolio"
git push origin master
```

## Accessibility and performance notes

- Generated static HTML with no blocking runtime dependencies; fonts are local WOFF2 files.
- Video previews load lazily and never autoplay when `prefers-reduced-motion` is set; they pause when scrolled out of view.
- Chrome and other browsers receive MP4 first, with WebM as fallback. If neither format can play, the preview hides the play button and shows a clear "Preview unavailable" state.
- Keyboard users can play previews with the focusable play button; the mobile menu closes on Escape and restores focus to its trigger.

## Credits

- Typefaces: [Manrope](https://github.com/sharanda/manrope) and [Newsreader](https://github.com/productiontype/Newsreader), under the SIL Open Font License (licence files in `public/fonts/`).
- All project screenshots, walkthroughs and diagrams were captured or produced for this portfolio. PaperLens media is a clearly labelled synthetic demonstration.

## Contact

- GitHub: [@eswarsamanthula](https://github.com/eswarsamanthula)
- LinkedIn: [Eswar Samanthula](https://www.linkedin.com/in/eswar-samanthula-4bb50a1a6/)
- Email: [eswarsamanthulas@gmail.com](mailto:eswarsamanthulas@gmail.com)
