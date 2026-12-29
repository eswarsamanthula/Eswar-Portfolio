# Eswar Portfolio

[Live website](https://eswarsamanthula.dpdns.org/) · [Repository](https://github.com/eswarsamanthula/Eswar-Portfolio)

A static portfolio for Eswar Samanthula built with plain HTML, CSS and JavaScript. A small Node.js build generates the homepage and six case-study pages from `src/`. No third-party runtime scripts are loaded.

## Local preview

Run these commands from the repository root with Node.js and Python 3 installed.

```sh
npm run build
npm run lint
npm test
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and try the project search, category filter, video previews, case-study navigation and résumé download.

## Editing and publishing

- Edit the page shell in `src/pages/index.html`, sections in `src/components/` and project copy in `src/data/projects.json`. Projects with a `problem` field become featured case studies.
- Edit `src/styles/main.css` and `src/utils/main.js` for appearance and interactions.
- Public media lives in `public/media/projects/` and is verified against `public/media/manifest.json` on every build. Fonts are in `public/fonts/`, the favicon in `public/icons/` and the résumé in `resume.pdf` (mirrored at `public/resume.pdf`).
- Run the build after edits and commit the generated root `index.html`, `work/`, `sitemap.xml` and `robots.txt` along with the source.
- GitHub Pages publishes the root of `master`. Keep `CNAME` in place. `sw.js` retires the legacy cache-only service worker; the site itself does not register a new worker.

## Features

- Light/dark theme with persisted preference
- Featured project cards with hover and keyboard video previews, tap-to-play controls, WebM/MP4 fallback, reduced-motion and off-screen pause
- Searchable, filterable archive of 20 projects with URL state
- Six case studies with regular page navigation, figures and limitations
- Contact links, résumé download, sitemap, robots.txt and social metadata
- Responsive layouts from 320px upward, skip link, visible focus styles and semantic landmarks
