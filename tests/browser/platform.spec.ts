import { test, expect } from '@playwright/test'

test('server and browser assignments stay in sync during rollout without scripts', async ({
  browser,
  baseURL,
  isMobile,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: isMobile ? { width: 320, height: 800 } : { width: 1440, height: 900 },
  })
  try {
    await page.goto('/work/experimentation/')
    const demo = page.locator('.rollout')
    const before = await demo.evaluate((el) => el.clientHeight)
    const options = demo.getByRole('radio')
    await options.nth(1).focus()
    for (const [key, count] of [
      ['ArrowLeft', 1],
      ['ArrowRight', 2],
      ['ArrowRight', 3],
    ] as const) {
      await page.keyboard.press(key)
      await expect(options.nth(count - 1)).toBeChecked()
      const cells = demo.locator('td span:visible')
      const expected = Array.from({ length: 6 }, (_, i) => (i < count * 2 ? 'New' : 'Original'))
      await expect(cells).toHaveText(expected)
      expect(await demo.evaluate((el) => el.clientHeight)).toBe(before)
    }
  } finally {
    await page.close()
  }
})

test('sales order search, filters, empty state and reset preserve space', async ({ page }) => {
  await page.goto('/work/offline-sales/')
  const demo = page.locator('.sales')
  const search = demo.getByRole('searchbox')
  const count = demo.getByRole('status')
  await page.evaluate(() => document.fonts.ready)
  const height = await demo.evaluate((el) => el.clientHeight)
  await search.fill('shiraz')
  await expect(count).toHaveText('2 of 4 orders')
  await demo.getByRole('combobox').selectOption('Pending')
  await expect(count).toHaveText('1 of 4 orders')
  await expect(demo.locator('li:visible')).toContainText('4872')
  await search.fill('4871')
  await expect(demo.getByText(/No matching orders/)).toBeVisible()
  expect(await demo.evaluate((el) => el.clientHeight)).toBe(height)
  await demo.getByRole('button', { name: 'Clear all' }).click()
  await expect(search).toBeFocused()
  await expect(count).toHaveText('4 of 4 orders')
})

test('homepage delivers all six cases without hydration or third-party assets', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('astro-island')).toHaveCount(0)
  await expect(page.locator('.project')).toHaveCount(6)
  await expect(page.locator('.project .art > svg')).toHaveCount(6)
  await expect(page.locator('.project .retrieval .thread').first()).toBeVisible()
  await expect(page.locator('.project .sales .column').first()).toBeVisible()
  await expect(page.locator('.app-key')).toHaveCount(6)
  expect(
    await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((r) => new URL(r.name).origin !== location.origin)
        .map((r) => r.name),
    ),
  ).toEqual([])
})

test('recruiters can follow results, experience and the original CV', async ({
  page,
  isMobile,
}) => {
  await page.goto('/')
  const headline = 'Lead Frontend Engineer | Frontend Platform Engineering'
  await expect(page.locator('h1')).toHaveAccessibleName(headline)
  await expect(page).toHaveTitle('Ali Sattarzadeh — ' + headline)
  await expect(page.locator('.project').first()).toHaveAttribute(
    'href',
    '/work/microfrontend-architecture',
  )
  await page.getByRole('link', { name: 'Homepage conversion' }).click()
  await expect(page).toHaveURL(/experimentation\/#results$/)
  await expect(page.locator('#results')).toBeInViewport()
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation').getByText('Experience').click()
  await expect(page.locator('#experience h2')).toBeInViewport()
  await expect(page.locator('#experience')).toContainText('Sep 2018 – Mar 2022')
  await expect(page.locator('#experience')).toContainText('Apr 2022 – Apr 2023')
  await page.goto('/about/')
  await expect(page.locator('main')).toContainText('Bachelor of Science in Computer Science')
  await expect(page.locator('main')).toContainText('2016 – 2020')
  await expect(page.locator('.actions a[download]')).toHaveAttribute(
    'download',
    'Ali_Sattarzadeh_Frontend_Engineering_Lead.pdf',
  )
  await expect(page.locator('.actions a[aria-label=Email]')).toHaveAttribute(
    'href',
    'mailto:alisattarzadeh71@gmail.com',
  )
})
