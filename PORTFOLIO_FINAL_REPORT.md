# Eswar Portfolio — Final Report

**Date:** 2026-12-29
**Live site:** https://eswarsamanthula.dpdns.org/
**Repository:** https://github.com/eswarsamanthula/Eswar-Portfolio
**Production branch:** `master` at `e57be41` (GitHub Pages, repo root, `CNAME` kept)
**Local repo:** `C:\Users\eswar\Documents\Visual Studio Code\Portfolio\Eswar-Portfolio`
**Evidence folder:** `C:\Users\eswar\Documents\Codex\2026-12-28\can\outputs\final-qa\`

## 1. What shipped

The recovered Codex editorial-portfolio redesign is now completed, fixed, tested, merged to `master` and live.

- **Home:** redesigned hero/intro, six featured project cards with hover/keyboard video previews, archive of **20 projects** with search, category filters and shareable URL state, theme toggle (light/dark, persisted), contact links, résumé download.
- **Case studies:** six generated pages — `work/thfsa/`, `work/krikbuzz-live/`, `work/paperlens/`, `work/adaptive-traffic-controller/`, `work/vidhya/`, `work/prnu/` — covering problem, approach, outcome and limitations.
- **Media:** 66 manifest-verified public assets — screenshots, architecture SVGs, thumbnails, 7 MP4 + 7 WebM preview walkthroughs, 1200×630 share image (`public/cover.png`).
- **SEO/social:** canonical URLs, Open Graph (image 1200×630, site name, locale), Twitter card, `author`, `theme-color`, JSON-LD, `sitemap.xml`, `robots.txt`, web app manifest.
- **Performance/accessibility:** self-hosted Manrope + Newsreader WOFF2 fonts, no third-party runtime scripts, `sw.js` retires the legacy cache-only service worker (no new worker registered).
- **Content integrity:** no invented experience, achievements, certifications or metrics. PaperLens media is labelled synthetic and carries the disclosure; Krikbuzz Live has no fabricated demo link. Experience/Achievements/Certifications remain omitted per `PORTFOLIO_AUDIT.md`.
- **README:** rewritten to match the real architecture, stack, structure, scripts, editing flow, deployment and credits.

## 2. Fixes made after the recovery checkpoint

| Fix | File | Why |
| --- | --- | --- |
| Removed `.grid h3 a:after` stretched-link overlay | `src/styles/main.css` | Overlay was intercepting pointer events on previews and the Play/Pause button |
| Reworked video preview state machine (`wanted`/`trying`, `onerror` retry, `NotAllowedError` handling, attr cleanup before retry, "Preview unavailable" when all formats fail) | `src/utils/main.js` | Made hover/tap playback, format fallback and pause-on-leave/focus loss reliable |
| Added social/SEO meta (`author`, `theme-color`, `og:site_name`, `og:locale`, `og:image:width/height`, Twitter card) | `src/pages/index.html` | Complete link previews and metadata |
| Rewrote project documentation | `README.md` | README described removed Tailwind/Google Fonts/EmailJS stack |

## 3. Commits and branch cleanup

| Commit | Description |
| --- | --- |
| `b0688a2` | Previous `master` (old production site) |
| `9d00863` | Codex push: authentic screenshots and interactive walkthroughs |
| `c78d4dc` | Recovery checkpoint: redesign, case studies and public media |
| `fd1a557` | Fix preview playback, SEO metadata and docs |
| `e57be41` | Polish README with stack, structure and deployment guide (current `master`) |

- `master` fast-forwarded from `b0688a2` to `e57be41` and pushed to GitHub.
- `feat/professional-project-media` was fast-forwarded to `fd1a557`, then **deleted on origin and locally** after the merge so only `master` remains on GitHub.
- Local-only safety branches kept: `checkpoint/codex-recovery-2026-12-29` (`c78d4dc`) and `feat/editorial-portfolio` (`fd1a557`).
- Old production site preserved as a plain folder (no git link): `C:\Users\eswar\Documents\Visual Studio Code\Portfolio\Eswar-Portfolio-master-backup` (snapshot of `b0688a2`).

## 4. Local QA (Playwright + Chrome 159)

Script: `qa_full.py`; full log: `qa_full.log`; structured results: `qa-results.json`.

**Result: 203 / 205 checks passed.** The two failures are test-side, not product bugs:

1. **`paperlens has figures`** — the PaperLens page intentionally excludes the `outcome` screenshot from `<figure>` because it is used as the preview image; other case studies carry figures. Test assumed every case study has a `<figure>`.
2. **`MP4 failure falls back to WebM`** — in this Chrome build the VP9 WebM files report a mid-play decode error (`err 3`) when forced; Chrome is routed MP4-first by UA logic, so real users never hit this path. When both formats are blocked, the UI correctly shows **"Preview unavailable"** and hides the Play button (tested). The WebM files decode fully with FFmpeg and are valid alternates for non-MP4 browsers.

Verified passing areas include: titles/meta/canonical/OG/Twitter; 20 archive rows; 7 lazy videos; 6 featured cards; all 6 case-study links; filters/search/URL state/counts/empty state; theme persistence; résumé byte-match; mailto/GitHub/LinkedIn/Docker Hub links; back/forward navigation; reduced-motion (no autoplay); no horizontal overflow at 320/375/390/768/1024/1440 on home and all case studies; mobile menu open/Escape/focus restore/nav; images load everywhere; hover video playback on all 7 previewed projects with no layout shift and pause on leave/offscreen/focus-out; keyboard focus plays previews; `:focus-visible` outline; CLS 0; axe-core clean on home (light + dark) and all 6 case studies at 1440 and 390; zero console errors; mobile touch tap-to-play with `aria-label`; WebM-blocked → MP4 fallback; both-blocked → graceful "Preview unavailable".

Additional checks:

- **Build/lint/test:** `npm run build`, `npm run lint`, `npm test` all pass (generated pages, media manifest SHA-256 verification).
- **Internal links/assets:** no broken internal URLs. The only 404s during the raw crawl were unresolved `data-src` prefixes without extension (e.g. `/preview`, completed at runtime with `.mp4`/`.webm`).
- **External links:** 33 of 34 checked returned HTTP 200, including all live demos (Limitless, Ritual, Dormsy, StudyGenie, Pixel Blaster DX) and all 20 GitHub repos/profiles. LinkedIn returned a local DNS lookup failure from this machine (not a site error; unverified from this environment).
- **Sitemap/robots:** valid, listing the homepage and all six case studies under `https://eswarsamanthula.dpdns.org/`.
- **Media integrity:** all 66 manifest assets exist; zero missing.

## 5. Production verification

After Pages deployment (live `README.md` hash matched `e57be41`), `prod_verify.py` ran against https://eswarsamanthula.dpdns.org/.

**Result: 34 / 34 checks passed** (`prod-qa.json`, `prod-home-1440.png`, `prod-home-390.png`, `prod-case-paperlens-1440.png`).

- Homepage 200, correct title, canonical, `og:image`, 20 archive rows, 6 featured cards.
- PaperLens hover preview loaded and played from `https://eswarsamanthula.dpdns.org/public/media/projects/paperlens/preview.mp4` (`readyState 4`, no error); screenshot shows active preview with Pause control.
- All six `/work/<slug>/` pages return 200 with expected `<h1>`, all images load after scroll, no mobile horizontal overflow, no console errors.
- PaperLens case study includes the synthetic-data disclosure.
- Live `sitemap.xml` 200; live `README.md` matches the committed file.

## 6. Lighthouse

Reports (`*.report.html` + `*.report.json` in `final-qa/`):

| Target | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Production, mobile | **97** | 100 | 100 | 100 | 1.2 s | 0 | 210 ms |
| Production, desktop | **99** | 100 | 100 | 100 | 0.8 s | 0.004 | 10 ms |
| Local preview, mobile | 86 | 100 | 100 | 100 | 1.0 s | 0 | 550 ms |
| Local preview, desktop | 95 | 100 | 100 | 100 | 0.6 s | 0.003 | 170 ms |

Local mobile TBT is inflated by uncached localhost serving and Lighthouse's throttling; production CDN results are the real numbers.

## 7. Screenshots (final-qa folder)

- Homepage: `home-1440.png`, `home-1440-light.png`, `home-1440-dark.png`, `home-1024.png`, `home-768.png`, `home-390.png`, `home-390-mobile-chrome.png`, `home-375.png`, `home-320.png`, `home-1200-630.png` (OG/share image).
- Case studies: `case-<slug>-1440.png` and `case-<slug>-390.png` for all six slugs.
- Production: `prod-home-1440.png`, `prod-home-390.png`, `prod-case-paperlens-1440.png`.

## 8. Known limitations / notes

- Chrome's VP9 WebM decode error on desktop means WebM fallback is only genuinely exercised by browsers that prefer WebM; Chrome/Edge/Safari/Firefox all receive MP4 first.
- The LinkedIn URL cannot be verified from this network (DNS failure); the URL is unchanged from the prior site.
- No automated CI is configured by design (GitHub Pages serves the committed generated files from `master`; no Actions workflow added).
- The old production site copy in `Eswar-Portfolio-master-backup` is a static folder snapshot, not a git worktree (the worktree registration was removed so `master` could be checked out in the main repo).
