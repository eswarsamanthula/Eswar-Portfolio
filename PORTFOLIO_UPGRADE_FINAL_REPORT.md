# Portfolio upgrade · 29 December 2026

[Live portfolio](https://eswarsamanthula.dpdns.org/) · [Implementation](https://github.com/eswarsamanthula/Eswar-Portfolio/commit/db85b63) · [Regression tests](https://github.com/eswarsamanthula/Eswar-Portfolio/commit/9c21594)

Eight case studies and ten archive entries remain visible. The original typography, graphic, palette, URLs and page structure remain in place. Ten projects have silent previews. No paid service was added.

## Roadmap

CSS denotes src/styles/main.css, JS denotes src/utils/main.js, Build denotes src/utils/build.mjs and src/components, Data denotes src/data/projects.json, Media denotes public/media and Tests denotes tests/. Apple means apple-design, Frontend means frontend-design, Flash means huashu-flash and Huashu means huashu-design.

|#|Item|Status|Skill and files|Check and limitation|
|---|---|---|---|---|
|1|Skill repair|Restored requested files|All six|Backups outside Git. Anidoodle docs check passed. See provenance below.|
|2|Touch targets|Improved|Apple CSS|Hero and footer links, preview tools and filters target 44 px. Inline links vary.|
|3|Current section|Implemented|Apple JS|Scroll to Work and browser history passed in Chrome.|
|4|Fullscreen images|Implemented|Frontend JS|All eight routes in three engines passed enlargement, keyboard close and focus return.|
|5|Research figures|Improved|Huashu Build|Pan, zoom and figure descriptions. Original resolution limits raster zoom.|
|6|Contributions|Partial|Antialgorithm Data|Public history and local commits support scoped statements. No individual PaperLens or PRNU algorithm ownership asserted.|
|7|Status labels|Implemented|Frontend Data|All 18 listed records have a project type or availability label.|
|8|Mobile hero|Implemented|Frontend CSS|390 px comparison brings the THFSA cover into view.|
|9|New demos|Partial|Anidoodle Media|Ten previews in total. See project notes for restrictions.|
|10|LinkedIn|Unverified|Frontend|Signed-out Chrome and HTTP lookup failed DNS resolution. Kept the original URL.|
|11|Theme|Implemented|Apple CSS|Light and dark snapshots plus persistence check.|
|12|Pressed states|Implemented|Apple CSS|Small press scale with reduced motion exemption. No physical device test.|
|13|Filtering|Implemented|Apple JS CSS|Category and archive tests passed. Enter animation on revealed cards.|
|14|Framing|Improved|Frontend CSS|Contain fitting preserves interfaces. Reviewed phone and desktop layouts.|
|15|Archive images|Partial|Huashu Media|Compact variants for approved originals. No unapproved promotional covers.|
|16|Technology labels|Implemented|Frontend Build|Cards and rows derive short stacks from project data.|
|17|Email copy|Implemented|Apple JS|Chrome clipboard round trip verified. Visible mailto retained.|
|18|Architecture motion|Implemented|Anidoodle Build JS|Eight opt-in ordered traces. Reduced motion shows static steps. No simulated product UI.|
|19|Descriptions|Implemented|Antialgorithm Data|Checked all ten archive entries. Weather conversion caveat retained.|
|20|Playback|Implemented|Apple JS|Play, pause, seek, replay tested. Fullscreen tested in Chrome. Alternate source and unavailable feedback tested.|
|21|Technical writing|Implemented|Antialgorithm Data|Eight linked engineering notes at #writing, including two shorter role notes.|
|22|Engineering decisions|Improved|Huashu Data|Notes cover state retention, data boundaries, exclusions and failure cases.|
|23|Methodology|Improved|Huashu Data|Rechecked both RGB CSVs at b21ccd2. Development evaluation only.|
|24|Browser automation|Implemented|Frontend Tests|Nine widths in Chrome, Firefox and Playwright WebKit.|
|25|Performance monitoring|Partial|Flash Tests|Repeatable lab commands, HTML and video size assertions. No production analytics, no field INP. Paired regression below.|
|26|Responsive media|Improved|Flash Build Media|Twelve compact WebP candidates, declared dimensions, detail priority. No initial video sources.|
|27|Browser playback|Partial|Frontend Tests|Ten clips in three engines locally. Native Safari unavailable.|
|28|Visual regression|Implemented|Huashu Tests|Second Chrome capture matched five reviewed references at the configured pixel threshold.|

## Skill installations

Backed up the original six directories before adding files. Preserved entry instructions and working configurations. Backups and upstream checkouts are outside the site. This verifies selected workflows, not every optional exporter or dependency.

- frontend-design received the license from Anthropic's skills repository. apple-design retained its instructions and license.
- antialgorithm retained its visual guidance and Python tools. The project context supplied the writing direction.
- huashu-flash resources came from alchaincyf/huashu-flash d4de38a. The benchmark used a working copy selecting installed Chrome. Ratchet initialization ran against the original baseline.
- huashu-design came from alchaincyf/huashu-design 186aea4. The removed animation-pitfalls guide was recovered from upstream b5f7f16. Review and verification material is present.
- anidoodle came from alexgreensh/anidoodle 4c782c8. Its documentation checker passed for 32 styles. Production diagrams use lightweight HTML, CSS and JS. Playwright and FFmpeg recorded the real applications.

## Evidence by project

|Project|Evidence and limits|
|---|---|
|THFSA|New synthetic stripe input through the local RGB classifier. Captions distinguish its forced ranking from biometric verification. Both result files matched the current Git blobs. Identification 88%, development verification ROC AUC 0.98644 across 19,900 pairs. No physical scanner claim.|
|Krikbuzz|New local PostgreSQL simulation and hosted scorecard, prediction and commentary images. The hosted readiness endpoint returned OK. Completed real records were empty. No prediction submission claimed.|
|VIDHYA|New question and retrieval walkthrough expands the matching explanation for the fictional handbook.|
|PaperLens|Approved synthetic import and comparison settings only. No new comparison report or private links published.|
|Traffic|New local Mosquitto, Node-RED, Python controller and simulated actuator run using the testing lab. The Docker daemon was offline. No field testing.|
|Portal|New synthetic student view confirms receipt of the admin notice in a disposable organization.|
|PRNU|Existing upload UI, aggregate figures and explanatory trace. No cleared phone fixtures for a fresh verification.|
|Dormsy|Public navigation only. No isolated configured Supabase workspace or payment credentials used.|

No new source access was granted to private repositories. Existing portfolio data and previously public media remain public. No raw sessions, credentials, device samples or manuscript files were staged.

## Visual evidence

|Viewport|Before|After|Dark|
|---|---|---|---|
|390|![Before phone](tests/baseline/before-390.webp)|![Phone](tests/baseline/light-390.webp)|![Dark phone](tests/baseline/dark-390.webp)|
|1440|![Before desktop](tests/baseline/before-1440.webp)|![Desktop](tests/baseline/light-1440.webp)|![Dark desktop](tests/baseline/dark-1440.webp)|

[THFSA full page](tests/baseline/case.webp). Visual comparison uses a 1.5% maximum changed area with luminance difference at least 32. All five repeated images had 0% pixels over that threshold.

## Verification

Build, syntax checks, generated output and media integrity passed. Chrome axe-core 4.14.1 checks returned no violations on the homepage and eight case studies. Browser coverage used 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Playwright WebKit is an engine test. Native Safari and physical devices were unavailable. A separate forced MP4 failure exercised WebM selection. A dual failure showed the unavailable message. This does not guarantee WebM decoding on every OS.

## Performance

Two local Python servers, alternating cold loads on Fast 4G at 1440 × 900, ten runs per version. Usable means the theme toggle has an attached handler. These lab results measure the final code, excluding a discarded resource-priority experiment.

|Version|p50 ms|p75 ms|p95 ms|LCP p75 ms|Requests p75|Bytes p75|
|---|---:|---:|---:|---:|---:|---:|
|4a64de5|286.5|319.7|349.8|360|13|229172|
|Upgrade|331.1|395.2|467.3|429|13|245229|

The richer site took 75.5 ms longer at p75. Request count stayed constant. A priority change worsened the paired comparison and was discarded. The first unpaired baseline had a much higher p75 of 908.7 ms. Only the interleaved comparison supports a difference. PageSpeed API returned quota error 429. No field INP or CrUX percentile was established.


## Production release

GitHub Pages [deployment 52506087038](https://github.com/eswarsamanthula/Eswar-Portfolio/actions/runs/52506087038) succeeded after the fast-forward merge from feat/final-upgrade to master. The homepage and all eight study pages served e3129fc7bc instead of 4575f831b2. Pages returned max-age=600. Chrome at 1440 and touch emulation at 390 played all ten homepage videos and passed archive, theme, reduced-motion, résumé and mail link checks. With a delayed MP4 response, loading feedback appeared and cleared. Starting a second video left one playing. The original link scan returned 52 successes and one unresolved LinkedIn destination. The new Krikbuzz demo also loaded in Chrome.

Lighthouse 13.9.1 measured the live domain. Accessibility, best practices and SEO each scored 100 in every run.

|Profile|Performance|LCP|CLS|Blocking time|
|---|---:|---:|---:|---:|
|Mobile 1|96|1.3 s|0|210 ms|
|Mobile 2|97|1.1 s|0|200 ms|
|Mobile 3|85|0.9 s|0|580 ms|
|Desktop|100|0.3 s|0.008|0 ms|

The mobile median was 96 against a target of 97. Variability in blocking time warrants further profiling. Before implementation the local Lighthouse runs scored 80 mobile and 84 desktop. These local runs cannot be compared directly with production. For the controlled performance comparison use the paired table above.

## Remaining work and rollback

A new PaperLens comparison capture requires separate clearance. Dormsy needs an isolated backend. Real device fixtures are excluded from PRNU. Synthetic stripes in THFSA demonstrate application behavior only. No personal phone, biometric record or new unpublished research was used. Validate native Safari and the LinkedIn URL independently when available. Screenshots are browser emulations.

The pre-release rollback point is 4a64de5 and local branch checkpoint/before-final-upgrade. For an application rollback on a clean branch based on current master, revert 9c21594 then db85b63, rebuild, run lint and tests, review the diff, merge and verify Pages. Retain CNAME, avoid force pushes and update documentation to match the rolled-back site.
