import { test, expect } from '@playwright/test'

const route = '/pennsylvania-health-resources/'
const title = 'Pennsylvania Health Resources'
const originalRoute = '/evidenced-based-resources/'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'cookie-consent',
      JSON.stringify({ necessary: true, functional: true, analytics: false, marketing: false })
    )
  })
  await page.route('https://**', (request) => request.abort())
})

test('the four topics point to the five resources supplied by HCL', async ({ page }) => {
  expect((await page.goto(route))?.status()).toBe(200)
  const main = page.getByRole('main')
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(title)
  await expect(main.getByRole('heading', { level: 2 })).toHaveText([
    'Pre-K–12 schools',
    'Caregiving',
    'General health',
    'Nutrition education',
  ])
  const links = await main
    .getByRole('link')
    .evaluateAll((items) => items.map((a) => a.getAttribute('href')))
  expect(links).toEqual([
    '/',
    'https://caregiverdentalhub.org/',
    'https://www.jeffersonhealth.org/your-health/classes-and-events/community-health-collaborative',
    '/contest/',
    '/documents/',
  ])
})

test('keyboard users can reach the new page alongside the original resources', async ({ page }) => {
  await page.goto('/documents/')
  const nav = page.getByRole('navigation', { name: 'Primary' })
  const button = nav.getByRole('button', { name: 'Resources', exact: true })
  const group = button.locator('..')
  await button.focus()
  const links = group.getByRole('link')
  await expect(group.locator('a[href="' + originalRoute + '"]')).toBeVisible()
  const entry = group.getByRole('link', { name: title })
  await expect(entry).toHaveAttribute('href', route)
  for (let i = 0; i < (await links.count()); i++) {
    await page.keyboard.press('Tab')
    if (await entry.evaluate((a) => a === document.activeElement)) break
  }
  await expect(entry).toBeFocused()
  await expect(entry).toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(route)
  await expect(page.getByRole('heading', { name: title })).toBeVisible()
})

test('moving the pointer over Blog does not cover keyboard focus in Resources', async ({
  page,
}) => {
  await page.goto('/documents/')
  const nav = page.getByRole('navigation', { name: 'Primary' })
  await nav.getByRole('button', { name: 'Resources', exact: true }).focus()
  await page.keyboard.press('Tab')
  const link = nav.getByRole('link', { name: 'Documents Library' })
  await expect(link).toBeFocused()
  await nav.getByRole('button', { name: 'Blog', exact: true }).hover()
  await expect(nav.getByRole('link', { name: 'Blog Articles' })).toBeVisible()
  await expect(link).toBeFocused()
  // A visible element can still be covered by the adjacent dropdown.
  expect(
    await link.evaluate((item) => {
      const { x, y, width, height } = item.getBoundingClientRect()
      return item.contains(document.elementFromPoint(x + width / 2, y + height / 2))
    })
  ).toBe(true)
})

test('the Resources links remain reachable on a short phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto(originalRoute)
  await page.getByRole('button', { name: 'Open menu' }).click()
  const nav = page.getByRole('navigation', { name: 'Mobile' })
  const group = nav.getByText('Resources', { exact: true }).locator('..')
  await expect(group.locator('a[href="' + originalRoute + '"]')).toHaveCount(1)
  const entry = group.getByRole('link', { name: title })
  await entry.scrollIntoViewIfNeeded()
  await expect(entry).toBeInViewport()
  await entry.click()
  await expect(page).toHaveURL(route)
  await expect(nav).toHaveCount(0)
  expect(
    await page.evaluate(() => document.body.scrollWidth <= document.documentElement.clientWidth)
  ).toBe(true)
})
