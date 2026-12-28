# Eswar Portfolio

[Live website](https://eswarsamanthula.dpdns.org/) · [Repository](https://github.com/eswarsamanthula/Eswar-Portfolio)

The site uses HTML, CSS and JavaScript with Tailwind CSS, Google Fonts and EmailJS loaded in the browser. The build uses only Node.js built-ins.

## Local preview

Run these commands from the repository root with Node.js and Python 3 installed.

~~~sh
npm run build
npm run lint
npm test
python -m http.server 8000 --bind 127.0.0.1
~~~

Open http://127.0.0.1:8000/ and check the project filters and detail dialogs.

## Editing and publishing

- Edit the page in `src/pages/` and sections in `src/components/`.
- Update `src/data/projects.json` to edit project details. Entries with an image use the numbered layout.
- Edit `src/styles/main.css` and `src/utils/main.js` for appearance and interactions.
- Keep artwork in `public/images/` and `public/projects/`, the favicon in `public/icons/` and the resume in `public/resume.pdf`.
- Run the build after edits. Commit the generated root `index.html` and `resume.pdf` along with the source. The root PDF preserves existing download links.
- GitHub Pages publishes the root of `master`. Keep `CNAME` and the root service worker in place. Update the cache version in `sw.js` when changing cached assets.

## Features


- Light/dark theme with persisted preference
- Responsive alternating showcases and working category filters
- Project details dialog and native detail disclosure
- Transhumans SVG illustrations
- Academic timeline, current studies, grouped skills, and contact form
- EmailJS integration with browser-side validation and feedback
- Keyboard navigation, reduced-motion support, and reveal fallback without JavaScript
- Reading progress, command palette, keyboard shortcuts, preloader, and scroll-to-top
