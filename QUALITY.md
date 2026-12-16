# Local production review

## Recruiter profile and orange theme · 16 December 2026

Lighthouse 13.8.0 simulated mobile navigations against the production build on port 4386. All pages scored 100 for accessibility, best practices and SEO. Each case study had one run.

| Route | Performance | LCP | CLS | Total blocking time | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| / (first run) | 86 | 0.8 s | 0 | 530 ms | 71 KiB |
| / (three repeat runs) | 100 each | 0.8 s | 0 | 0 ms | 71 KiB |
| /work/microfrontend-architecture/ | 100 | 0.9 s | 0 | 0 ms | 65 KiB |
| /work/experimentation/ | 100 | 0.9 s | 0 | 0 ms | 65 KiB |
| /work/web-performance/ | 100 | 0.9 s | 0 | 0 ms | 179 KiB |

Lighthouse could not attribute the two longest tasks in the first homepage run to page code. Three consecutive reruns of the same build showed no blocking time. Check again on the deployed host. The performance demo still loads React and Motion, with an estimated 68 KiB of JavaScript unused during initial navigation.

In a separate mobile Chrome interaction check with 4× CPU slowdown, the longest recorded durations were 104 ms for homepage controls, 48 ms for rollout changes and 40 ms for order search and reset. These are individual lab interactions. Real-user INP and field percentiles remain unmeasured.

All 26 Playwright tests, 3 unit tests, Astro check and ESLint passed. The homepage had no horizontal overflow at 16 widths from 320 to 1920 px. The built résumé matches the supplied PDF byte for byte. The profile README links to the new case study routes, so deploy the site before publishing those links.

## Profile and six-app illustration · 16 December 2026

One Lighthouse 13.8.0 simulated mobile navigation per route against the local production preview on port 4386. Each page scored 100 for Performance, Accessibility, Best Practices and SEO.

| Route | FCP | LCP | CLS | Total blocking time | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| / | 0.8 s | 0.8 s | 0 | 0 ms | 71 KiB |
| /work/experimentation/ | 0.9 s | 0.9 s | 0 | 0 ms | 65 KiB |
| /work/offline-sales/ | 0.9 s | 0.9 s | 0 | 0 ms | 65 KiB |
| /work/web-performance/ | 0.9 s | 0.9 s | 0 | 0 ms | 179 KiB |
| /work/design-system/ | 0.9 s | 0.9 s | 0 | 0 ms | 177 KiB |

Chrome identified the homepage heading as the LCP element. Initial stack sizing now runs in ResizeObserver. The final trace no longer flagged the forced layout found in the first pass. All homepage assets came from the same origin. The two React demos still have an estimated 62–68 KiB of JavaScript unused on initial load. Those bundles are confined to their case studies.

A separate headless Chrome check used a 390 × 844 touch viewport and 4× CPU slowdown. The maximum observed Event Timing duration per interaction was 80 ms on the homepage (stack, navigation and theme), 48 ms for rollout changes and 40 ms for sales search and reset. The observer used a 16 ms reporting threshold. These are controlled samples. Deployed visitor INP and p75 vitals remain unknown.

Astro produced twelve content pages and a custom 404. Astro check, ESLint, three unit tests and all 24 Playwright tests passed. The browser suite includes keyboard input, reduced motion, both themes, sample data filtering, rollout changes without JavaScript, an axe scan of all content routes and a check for third-party homepage resources.

## Portrait and animation update · 14 December 2026

One Lighthouse 13.8.0 simulated mobile navigation per page on the local production preview, port 4332. Both pages scored 100 each for Performance, Accessibility, Best Practices and SEO.

| Page | FCP | LCP | CLS | Total blocking time | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| / | 0.8 s | 0.8 s | 0 | 20 ms | 72 KiB |
| /about/ | 0.9 s | 1.2 s | 0 | 0 ms | 87 KiB |

The build generated eight WebP assets. The three compact variants range from 938 to 3,910 bytes. Astro check, ESLint, 3 unit tests and 12 Playwright tests passed, including image loading, portrait navigation and changing the motion preference during pointer tilt. The build reported two Rollup warnings about comments in Zod. These are local lab results. Field INP is unavailable.

## Original baseline

Measured on 13 December 2026 using Lighthouse 13.8.0 with its default simulated mobile settings, headless Chrome and Astro preview on loopback. One final navigation per route. Each score is out of 100.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | CLS | Total blocking time | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 100 | 100 | 100 | 100 | 0.8 s | 0.8 s | 0 | 40 ms | 68 KiB |
| /work/web-performance/ | 100 | 100 | 100 | 100 | 0.9 s | 0.9 s | 0 | 0 ms | 176 KiB |

The figures describe the portfolio itself. They are separate from the historical production data discussed in the case study. Real visitor INP and p75 values for this site are unavailable. Total blocking time is a lab diagnostic. Hosting, browser, network and device changes can affect these results.

## Findings and changes

- Chrome identified the homepage heading as the largest content element. The initial local trace recorded no layout shifts. The final homepage request list contains only local resources and no React runtime.
- The initial Lighthouse transfer was 179 KiB. Rendering the hero at build time and using Motion mini for its interaction reduced transfer by 111 KiB, about 62%. The initial unused JavaScript estimate was 66 KiB. Lighthouse no longer reported unused JavaScript on the homepage.
- The interactive comparison route loads React and Motion. Lighthouse estimated 68 KiB unused during initial navigation. The comparison needs these libraries for interaction, and other static routes do not pay that cost. Reassess if the client bundle grows.
- Fixed contrast during entrances, code comment contrast, keyboard scrolling for the playground snippet and the accessible name of the stack control. Verified the physical layer positions under keyboard input and reduced motion.
- Original high-level illustrations are inline SVG. No third-party analytics, private screenshots or remote image dependencies are included.

## Verification

- Static build succeeded with ten content pages, a custom 404, sitemap and robots.txt.
- Astro check reported zero errors, warnings and hints. ESLint passed. The npm clean install dry run passed.
- Three Vitest tests passed for changes, units, precision and invalid inputs.
- Ten Playwright tests passed in installed Chrome, covering 1440 × 950 desktop and 360 × 800 mobile emulation. The route scan checked both themes across the two projects with axe WCAG 2.0 and 2.1 A/AA tags. No violations were reported in those scans. These automated checks provide partial coverage of accessibility.
- Additional visual reviews covered the homepage, work listing, diagrams, case study, dark theme and mobile layout. Narrow layouts were also checked at 320 pixels. The CV rendered as one page and PDF download succeeded.

## Reproduce the mobile audit

Build and preview on port 4322, then run the following command separately for each path.

```sh
npx lighthouse@13.8.0 http://127.0.0.1:4322/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless --disable-extensions"
```
