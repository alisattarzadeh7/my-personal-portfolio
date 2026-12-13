# Local production review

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
