# Eswar Samanthula — Portfolio

I’m Eswar Samanthula, a B.Tech Computer Science and Engineering student at Amrita Vishwa Vidyapeetham, graduating in 2027. My projects explore machine learning, computer vision, security and web development.

[![Live site](https://img.shields.io/badge/live-eswarsamanthula.dpdns.org-1B1B1B)](https://eswarsamanthula.dpdns.org/)
[![Repository](https://img.shields.io/badge/source-GitHub-181717?logo=github&logoColor=white)](https://github.com/eswarsamanthula/Eswar-Portfolio)
[![No runtime dependencies](https://img.shields.io/badge/runtime%20deps-0-DCE7D4)](package.json)

[![Portfolio homepage](public/cover.png)](https://eswarsamanthula.dpdns.org/)

## Selected work

The [homepage](https://eswarsamanthula.dpdns.org/#work) features eight case studies. Filter them by AI / ML, Full Stack, Research or Applications. Each study describes the engineering problem, implementation, results and limitations.

| Project | What the case study shows |
| --- | --- |
| [THFSA](https://eswarsamanthula.dpdns.org/work/thfsa/) | EfficientFormer-L1 scanner identification and verification on stored images |
| [Krikbuzz Live](https://eswarsamanthula.dpdns.org/work/krikbuzz-live/) | A recorded simulated T20 match centre with ball-by-ball updates |
| [VIDHYA College Helpdesk](https://eswarsamanthula.dpdns.org/work/vidhya/) | Answers grounded in a fictional college handbook |
| [PaperLens](https://eswarsamanthula.dpdns.org/work/paperlens/) | Local manuscript review using a synthetic document |
| [Adaptive Traffic Signal Controller](https://eswarsamanthula.dpdns.org/work/adaptive-traffic-controller/) | MQTT signal timing and a simulation dashboard |
| [Secure Student Portal](https://eswarsamanthula.dpdns.org/work/secure-student-portal/) | Role-based access and a sample organization announcement |
| [PRNU Smartphone Authentication](https://eswarsamanthula.dpdns.org/work/prnu/) | Camera sensor matching and experimental figures |
| [Dormsy](https://eswarsamanthula.dpdns.org/work/dormsy/) | Hostel management workflows for students, wardens and administrators |

The [project archive](https://eswarsamanthula.dpdns.org/#archive) contains ten additional projects. Every archive row now includes a captured screenshot: six were added on 29 December 2026 (StudyGenie, Liftly, Limitless, Weather Insight, Ritual and Tab). Limitless, Ritual and Tab show their public onboarding or sign-in gates. Open the heading to search by name, technology or topic. Copy the resulting URL to share a filter, such as [calculator projects](https://eswarsamanthula.dpdns.org/?q=calc#archive).

Ten recorded previews are available across the featured projects and archive. Hover or use keyboard focus on desktop, or tap **Play** on a touchscreen. All other project entries show a screenshot.

## Screenshots and engineering notes

[Desktop](tests/baseline/light-1440.webp) · [Mobile](tests/baseline/light-390.webp) · [Dark theme](tests/baseline/dark-1440.webp) · [Case study](tests/baseline/case.webp)

The [engineering notes](https://eswarsamanthula.dpdns.org/#writing) discuss how to interpret results and implementation trade-offs. Each case study includes a static sequence with an optional step animation. These diagrams explain the implementation. Recorded previews come from real applications.

## Highlights

- Light/dark theme with a persisted preference and system default
- Featured cards with hover and keyboard video previews, tap-to-play controls, MP4/WebM fallback, off-screen pause and reduced-motion support
- Archive search, category filters and shareable URL state, with screenshots for all ten archive entries
- Case-study pages with regular navigation, figures and stated limitations
- Accessible: skip link, semantic landmarks, visible focus styles, ARIA-labeled controls
- SEO and social: canonical URLs, Open Graph, Twitter cards and JSON-LD
- `sitemap.xml`, `robots.txt`, web app manifest, self-hosted fonts and a résumé download
- `sw.js` retires the legacy cache-only service worker and clears old caches

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup & styling | HTML5, modern CSS (custom properties, grid, fluid `clamp()` type) |
| Behaviour | Vanilla JavaScript in a deferred browser script |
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
| `npm run build` | Generates the homepage and eight case-study pages, `sitemap.xml` and `robots.txt`; validates the media manifest |
| `npm run lint` | Runs `node --check` on the three source scripts |
| `npm test` | Runs the build in `--check` mode to confirm generated output and media are current and intact |
| `npm run perf` | Runs the local Fast 4G startup and payload budget check in `tests/performance.py` |

## Editing content

- **Projects** live in `src/data/projects.json`. The build expects eight featured records with a `problem` field and valid `categories`. Each generates a page at `work/<slug>/`. Non-featured records appear in the archive unless `hidden` is true. Two of the 20 records are hidden. All committed data is public, including hidden records.
- **Page sections** live in `src/components/`; the home shell and metadata live in `src/pages/index.html`.
- **Appearance and behaviour** live in `src/styles/main.css` and `src/utils/main.js`.
- **Media** lives in `public/media/projects/<slug>/` and must be listed in `public/media/manifest.json`. The build verifies every referenced asset and its SHA-256 hash; update the manifest when media changes.
- After any source edit, run `npm run build`, `npm run lint` and `npm test`, then commit the generated `index.html`, `work/`, `sitemap.xml` and `robots.txt` together with the source.

## Browser and performance checks

The static build combines project JSON, partials and the page template. It checks media hashes and writes the nine pages. CSS and JavaScript URLs include a content hash. The browser loads a video source only on interaction. Use the range-capable server below to test seeking. The simple Python preview above may lack HTTP byte range support.

~~~sh
npm install --no-save --package-lock=false serve-handler@6.1.8 axe-core@4.14.1
python -m pip install playwright pillow
python -m playwright install firefox webkit
node tests/server.cjs
~~~

In a second terminal, with Chrome installed, run these commands from the repository root. Set AXE to the absolute path of node_modules/axe-core/axe.min.js to include axe checks. Set BASE_URL to test a different deployment with a trailing slash. The controls test copies the public email to the browser clipboard.

~~~sh
npm run perf
python tests/browser.py
python tests/controls.py
python tests/visual.py
npx --yes lighthouse@13.9.1 https://eswarsamanthula.dpdns.org/ --chrome-flags="--headless=new" --output-path=./brag-output/mobile.html
npx --yes lighthouse@13.9.1 https://eswarsamanthula.dpdns.org/ --preset=desktop --chrome-flags="--headless=new" --output-path=./brag-output/desktop.html
~~~

The browser suite checks layout at nine widths and enforces a 40 KB homepage HTML budget, videos below 2 MB and no initial video requests. Compare captures in brag-output against tests/baseline before accepting intentional visual changes. The reference images use Chrome on Windows. `tests/performance.py` starts its own local server and fails when HTML/CSS/JS bytes, request count, initial media requests or Fast 4G ready/LCP p75 timings exceed the budgets in the script.

Local Lighthouse after lazy video initialization scored 99 for mobile performance and 100 for accessibility, best practices and SEO (130 ms blocking time). A later production Lighthouse sample was much more variable: mobile performance scored 73, 100 and 76, and desktop 91; accessibility, best practices and SEO stayed at 100. Field INP was unavailable. See the [release report](PORTFOLIO_UPGRADE_FINAL_REPORT.md) for measured timings, production results, caveats and rollback steps.

## Adding a case study

Set a unique slug, status, tech, description and category. For featured entries include categories, problem, approach, result, limit, flow, note and two paragraphs. Add contribution only when attribution is supported. Adjust the eight-study guard in the generator intentionally when changing the featured count. Include thumbnail.webp, compact.webp and desktop.webp for new media sets. Register dimensions, byte counts, clearance, revision and hashes. Add both preview formats and recordingDate only for approved recordings. Update figure captions and project-specific exceptions in the build script.

## Deployment

GitHub Pages serves the repository root of `master` at **https://eswarsamanthula.dpdns.org/**. Keep `CNAME` in place. There are no deployment workflows: pushing to `master` publishes the committed generated files.

```sh
git checkout master
git pull --ff-only
npm run build && npm run lint && npm test
git status --short
# Stage only reviewed source and generated changes before committing.
git diff --cached --check
git commit -m "content: update portfolio"
git push origin master
```

## Accessibility and performance notes

- Generated static HTML with no blocking runtime dependencies; fonts are local WOFF2 files.
- Video previews load lazily: controls attach on first interaction and the video source is requested only when played. Autoplay never runs when `prefers-reduced-motion` is set, and playback pauses when scrolled out of view.
- Chromium and WebKit browsers try MP4 first. Other browsers try WebM first. Playback retries with the alternate format on error. If neither format can play, the preview hides the play button and shows a clear "Preview unavailable" state.
- Keyboard users can play previews with the focusable play button; the mobile menu closes on Escape and restores focus to its trigger.

## Credits

- Typefaces: [Manrope](https://github.com/sharanda/manrope) and [Newsreader](https://github.com/productiontype/Newsreader), under the SIL Open Font License (licence files in `public/fonts/`).
- All project screenshots, walkthroughs and diagrams were captured or produced for this portfolio. PaperLens media is a clearly labelled synthetic demonstration. Archive screenshots added on 29 December 2026 show each public demo as it appeared; gated apps show only their public sign-in or onboarding screen.

## Contact

- GitHub: [@eswarsamanthula](https://github.com/eswarsamanthula)
- LinkedIn: [Eswar Samanthula](https://www.linkedin.com/in/eswar-samanthula-4bb50a1a6/)
- Email: [eswarsamanthulas@gmail.com](mailto:eswarsamanthulas@gmail.com)
