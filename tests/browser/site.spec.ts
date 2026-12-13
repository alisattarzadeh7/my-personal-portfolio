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
  await page.locator('.project').first().click()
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
test('changing metric updates labels and normalized bar including zero', async ({ page }) => {
  await page.goto('/work/web-performance/')
  await page.waitForSelector('astro-island:not([ssr])')
  const chart = page.locator('[aria-live=polite]')
  for (const [name, value, portion] of [
    ['INP', '180ms', 180 / 822],
    ['CLS', '0.00', 0],
    ['LCP', '1.5s', 1.5 / 4.6],
  ] as const) {
    const pick = page.getByRole('button', { name: new RegExp(name) })
    await pick.press('Enter')
    await expect(pick).toHaveAttribute('aria-pressed', 'true')
    await expect(chart.locator('.measure b').last()).toHaveText(value)
    await expect
      .poll(() =>
        chart
          .locator('.measure > div')
          .last()
          .evaluate(
            (el) =>
              el.firstElementChild!.getBoundingClientRect().width /
              el.getBoundingClientRect().width,
          ),
      )
      .toBeCloseTo(portion, 2)
  }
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
