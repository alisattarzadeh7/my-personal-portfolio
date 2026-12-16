import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('portrait links to the larger responsive photo and 3D tilt respects motion preference', async ({
  page,
  isMobile,
}) => {
  await page.goto('/')
  const avatar = page.locator('.identity img')
  await expect
    .poll(() => avatar.evaluate((i: HTMLImageElement) => i.naturalWidth))
    .toBeGreaterThan(0)
  const scene = page.locator('.stack-scene')
  if (!isMobile) {
    await page.locator('.assembly').hover({ position: { x: 120, y: 150 } })
    await expect(scene).not.toHaveCSS('transform', 'none')
    await page.emulateMedia({ reducedMotion: 'reduce' })
  }
  await expect(scene).toHaveCSS('transform', 'none')
  await avatar.click()
  await expect(page).toHaveURL(/\/about\/?$/)
  const portrait = page.locator('.portrait-frame img')
  await expect
    .poll(() => portrait.evaluate((i: HTMLImageElement) => i.naturalWidth))
    .toBeGreaterThan(200)
})
test('list entry and interaction keep rows free of ripple overlays', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/contact/')
  const link = page.locator('.links a').first()
  await expect(link).toHaveClass(/in-view/)
  expect(await page.locator('.water-ripple').count()).toBe(0)
  await link.focus()
  await expect(link).toBeFocused()
  expect(await link.locator('.water-ripple').count()).toBe(0)
  await page.goto('/about/')
  const row = page.locator('.job').first()
  await row.scrollIntoViewIfNeeded()
  await expect(row).toHaveClass(/in-view/)
  if (isMobile) await row.tap()
  else await row.click()
  expect(await page.locator('.water-ripple').count()).toBe(0)
})
test('navigation and persistent contrast theme', async ({ page, isMobile }) => {
  await page.goto('/')
  await page.locator('#theme').click()
  if (isMobile) {
    const menu = page.getByRole('button', { name: 'Menu' })
    await menu.click()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await expect(page.getByRole('navigation')).toBeHidden()
    await menu.click()
  }
  await page.getByRole('navigation').getByText('Work').click()
  await expect(page).toHaveURL(/\/work\/?$/)
  await expect(page.locator('#theme')).toHaveAttribute('aria-pressed', 'true')
  await page.locator('.project[href="/work/web-performance"]').click()
  await expect(page.locator('.choices')).toBeVisible()
  await page.locator('.toc a').last().click()
  await expect(page.locator('#lessons-learned')).toBeInViewport()
})
test('scroll progressively compresses the stack and reverses without layout shifts', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const stack = page.locator('.assembly')
  const plate = stack.locator('[data-plate="2"]')
  const offset = () => plate.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42)
  const scroll = async (y: number) => {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  }
  const { top, height } = await stack.evaluate((el: HTMLButtonElement) => ({
    top: el.offsetTop,
    height: el.offsetHeight,
  }))
  const open = await offset()
  await scroll(top * 0.45)
  await expect.poll(offset).toBeGreaterThan(open)
  const partial = await offset()
  await scroll(top * 0.9)
  await expect.poll(offset).toBeGreaterThan(partial)
  await scroll(top + height * 0.35)
  await expect(plate).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 298)')
  await expect(stack).toHaveAccessibleName(/Expand/)
  await expect(stack.locator('.labels [data-guides]')).toHaveCSS('opacity', '0')
  expect(await stack.evaluate((el: HTMLButtonElement) => el.offsetHeight)).toBe(height)
  await scroll(top * 0.45)
  await expect.poll(offset).toBeCloseTo(partial)
  await scroll(0)
  await expect.poll(offset).toBe(open)
  await expect(stack).toHaveAccessibleName(/Collapse/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await scroll(top)
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  )
  expect(await offset()).toBe(open)
})
test('keyboard controls the hero and the CV is a PDF', async ({ page }) => {
  await page.goto('/')
  const button = page.locator('.assembly')
  await button.press('Enter')
  await expect(button).toHaveAccessibleName(/Expand/)
  const top = button.locator('[data-plate="2"]')
  await expect(top).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 298)')
  await button.press('Space')
  await expect(top).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 124)')
  await expect(button).toHaveAccessibleName(/Collapse/)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByText('Download CV').click(),
  ])
  expect(download.suggestedFilename()).toMatch(/\.pdf$/)
  const response = await page.request.get(download.url())
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
})
test('field charts switch by keyboard and plot one landing page to scale without JS', async ({
  browser,
  baseURL,
  isMobile,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: isMobile ? { width: 320, height: 800 } : { width: 1440, height: 960 },
    reducedMotion: isMobile ? 'reduce' : 'no-preference',
  })
  try {
    await page.goto('/work/web-performance/')
    await expect(page.getByRole('radio', { name: 'CLS' })).toBeChecked()
    await expect(page.locator('.vital-result:visible')).toHaveAttribute('data-metric', 'CLS')
    await page.getByRole('radio', { name: 'CLS' }).focus()
    for (const [name, values, max, good] of [
      ['LCP', ['4587', '1501'], 5000, 2500],
      ['INP', ['822', '180'], 1000, 200],
      ['CLS', ['0.33', '0.00'], 0.4, 0.1],
    ] as const) {
      await page.keyboard.press('ArrowRight')
      await expect(page.getByRole('radio', { name })).toBeChecked()
      // Both panels are visible during the crossfade. Wait for the selected one to settle.
      const chart = page.locator(`[data-metric="${name}"]`)
      await expect(chart).toHaveCSS('opacity', '1')
      await expect(page.locator('.vital-result:visible')).toHaveCount(1)
      await expect(chart.locator('.vital-values b')).toHaveText([...values])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      )
      if (isMobile) {
        expect(await chart.evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s')
      }
      const endpoints = await chart.locator('svg path[stroke]').evaluateAll((paths) =>
        paths.flatMap((path) => {
          const line = path as SVGPathElement
          const height = line.ownerSVGElement!.viewBox.baseVal.height
          return [0, line.getTotalLength()].map(
            (distance) => 1 - line.getPointAtLength(distance).y / height,
          )
        }),
      )
      expect(endpoints).toHaveLength(values.length)
      values.forEach((value, i) => expect(endpoints[i]).toBeCloseTo(Number(value) / max, 3))
      const line = await chart
        .locator('.good-line')
        .evaluate((el) => parseFloat(getComputedStyle(el).bottom) / el.parentElement!.clientHeight)
      expect(line).toBeCloseTo(good / max, 3)
    }
  } finally {
    await page.close()
  }
})
test('the tab indicator follows rapid metric changes without moving the article', async ({
  page,
}) => {
  await page.goto('/work/web-performance/')
  const tabs = page.locator('.choices')
  await tabs.scrollIntoViewIfNeeded()
  await expect(page.locator('astro-island:not([ssr]) .choices')).toBeVisible()
  await expect(tabs.getByRole('radio', { name: 'CLS' })).toBeChecked()
  await expect(tabs.locator('label:has(.choice-highlight)')).toHaveText('CLS')
  await expect(page.locator('[data-metric="CLS"]')).toHaveCSS('opacity', '1')
  const height = await page.locator('.vitals').evaluate((el) => el.clientHeight)
  await tabs.getByText('INP').click()
  await tabs.getByText('LCP').click()
  const selected = tabs.locator('label:has(:checked)')
  await expect(selected).toHaveText('LCP')
  await expect(selected.locator('.choice-highlight')).toBeVisible()
  await expect
    .poll(() =>
      selected.evaluate((el) => {
        const indicator = el.querySelector('.choice-highlight')!
        return Math.abs(el.getBoundingClientRect().left - indicator.getBoundingClientRect().left)
      }),
    )
    .toBeLessThan(1)
  await expect(page.locator('[data-metric="LCP"]')).toHaveCSS('opacity', '1')
  await expect(page.locator('.vital-result:visible')).toHaveCount(1)
  expect(await page.locator('.vitals').evaluate((el) => el.clientHeight)).toBe(height)
})
test('playground updates API and returns keyboard focus', async ({ page }) => {
  await page.goto('/work/design-system/')
  await page.waitForSelector('astro-island:not([ssr])')
  await page.getByLabel('Button style').selectOption('outline')
  await page.getByLabel('Preview theme').selectOption('dark')
  await expect(page.locator('.demo code')).toContainText('variant="outline"')
  const trigger = page.getByRole('button', { name: 'Open dialog' })
  await trigger.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
})
test('routes fit, have valid anchors, unique titles and accessible content', async ({
  page,
  isMobile,
}) => {
  test.setTimeout(90000)
  const routes = [
    '/',
    '/work',
    '/about',
    '/writing',
    '/contact',
    '/writing/react-filter',
    '/work/web-performance',
    '/work/microfrontend-architecture',
    '/work/experimentation',
    '/work/offline-sales',
    '/work/design-system',
    '/work/ai-developer-platform',
  ]
  const titles = new Set()
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(err.message))
  for (const route of routes) {
    const response = await page.goto(route)
    expect(response?.ok(), route).toBe(true)
    if (route === '/' && isMobile) await page.locator('#theme').click()
    await page.evaluate(() => document.fonts.ready)
    titles.add(await page.title())
    await expect(page.locator('h1')).toHaveCount(1)
    expect
      .soft(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
        route,
      )
      .toBe(0)
    expect
      .soft(
        await page
          .locator('a[href^="#"]')
          .evaluateAll(
            (links) =>
              links.filter((a) => !document.getElementById(a.getAttribute('href')!.slice(1)))
                .length,
          ),
        route,
      )
      .toBe(0)
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect
      .soft(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        route,
      )
      .toEqual([])
  }
  expect(titles.size).toBe(routes.length)
  expect(errors).toEqual([])
})
