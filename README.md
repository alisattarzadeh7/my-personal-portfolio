# Ali Sattarzadeh · Engineering portfolio

Static Astro site with React, strict TypeScript, Tailwind CSS and Motion. Node 22.23.4 and npm 10.9.9 were used locally.

## Local development

```sh
npm ci
npm run dev
```

Open http://localhost:4321. The repository root is the directory containing this file. The site has no runtime API keys, analytics or remote font requests.

## Production build

The default origin is https://my-personal-portfolio-theta-lime.vercel.app/. To use another domain, override `SITE_URL` before building.

```powershell
$env:SITE_URL = 'https://your-domain.example'
npm run build
npm run preview
```

Astro writes the static site to `dist/`. The origin controls canonical links, social metadata, structured data, robots.txt and sitemap-index.xml. Serve the directory at the root of a domain with directory index handling. Use long immutable caching for hashed assets under /_astro/ and revalidate HTML on updates.

## Content

- Update contact details, history, expertise, achievements and measurement data in `src/config/profile.ts`. Check the prose and PDF when dates or metrics change.
- Add a Markdown file in `src/content/work` with title, description, order, topic and tools. The filename becomes the route. An optional visual selects a custom interactive or diagram. The shared reader builds its contents list from second-level headings.
- Add a Markdown file in `src/content/writing` with title, description, topic and date. The index, reading time, syntax highlighting, metadata and article links are generated at build time.
- The schemas live in `src/content.config.ts`. Theme colors, typography and responsive rules live under `src/styles`.
- The public two-page résumé at `public/ali-sattarzadeh-cv.pdf` is Ali’s original PDF, including his email and phone number. Replace it at the same path when updating the résumé. The share image is `public/social.png`.

The generated studio portrait lives in `src/assets/ali-portrait.png`. Astro and Sharp produce responsive WebP variants at build time. The avatar and About portrait use a shared view transition in supporting browsers. The reference photos are not bundled.

## Rendering and animation

Astro generates each route as HTML. The homepage illustration renders six illustrative travel tiles in SVG at build time. CSS controls perspective and depth. The homepage ships no React or Motion runtime. Scrolling through the hero progressively compresses the stack. Scrolling back restores its spacing. Reduced motion leaves the layers under manual control. Fine pointers can tilt the stack, and tapping or pressing Enter or Space toggles its layers. The project cards animate once on entry and respond to hover and keyboard focus. The rollout example uses native radio buttons and CSS. The sales example uses a small local script and fictional orders. Only the metric switcher and dialog playground hydrate React and use motion/react. The performance comparison renders Apache ECharts SVG at build time. Native radio inputs switch line charts even without JavaScript. Motion animates the shared tab indicator once hydrated. The charts use two 28-day p75 snapshots from one landing page and omit unlabelled intermediate points. A shared observer in `src/lib/pageMotion.ts` staggers visible list rows and section entrances. All effects respect the visitor’s reduced-motion preference. Page navigation uses native view transitions where available. Reduced motion skips entrance effects and changes interactive states immediately.

## Quality checks

```sh
npm run check
npm run lint
npm test
npm run build
npm run test:e2e
```

Playwright starts or reuses the preview on port 4322 by default. Set PORTFOLIO_TEST_PORT to use another port if you have multiple copies running. Tests use installed Chrome. Set `PW_BROWSER=chromium` and install the matching Playwright Chromium browser if Chrome is unavailable. Desktop and mobile runs exercise keyboard interaction, navigation, persistence, the PDF, routes and WCAG checks via axe. The mobile project also tests reduced motion and scans in dark mode.

## Before publishing

- Review the first-person editorial copy, particularly the engineering reflections and article.
- Run another audit on the final host to account for network conditions and caching. Local lab measurements cannot establish visitor INP or real-user percentiles.
