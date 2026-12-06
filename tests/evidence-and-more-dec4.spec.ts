import { expect, test, type Page } from '@playwright/test'
import { EVIDENCE_DEC4_LINKS as L } from './fixtures/evidence-dec4-links'
import { HCL_HELMET_CHART } from './fixtures/hcl-helmet-chart'

/** The link HCL was given on 4 Dec, and the page it now opens. */
const SHARED_URL = '/#evidence-and-more'
const PAGE_URL = '/evidence-and-more/'
const SECTION_URL = PAGE_URL
const VIEWPORTS = [
  { width: 1280, height: 900 },
  { width: 375, height: 812 },
  { width: 360, height: 780 },
]

/** Top of the section heading, and the bottom of the sticky header, once scrolling stops. */
async function headingPosition(page: Page) {
  let last = -1
  await expect
    .poll(
      async () => {
        const y = await page.evaluate(() => window.scrollY)
        const settled = y === last
        last = y
        return settled
      },
      { intervals: [200], timeout: 10_000 }
    )
    .toBe(true)
  return page.evaluate(() => ({
    top: document.querySelector('main h1')!.getBoundingClientRect().top,
    headerBottom: document.querySelector('header')!.getBoundingClientRect().bottom,
  }))
}

for (const viewport of VIEWPORTS) {
  test.describe(`Evidence and More at ${viewport.width} px`, () => {
    test.use({ viewport })

    test('the link HCL was given opens the Evidence and More page at its top', async ({ page }) => {
      const res = await page.goto(SHARED_URL)
      expect(res?.status()).toBe(200)
      await expect(page).toHaveURL(new RegExp(`${PAGE_URL}$`))
      await page.waitForLoadState('networkidle')
      await expect(page.locator('main h1')).toHaveText('Evidence and More')
      const first = await headingPosition(page)
      expect(first.top).toBeGreaterThanOrEqual(Math.floor(first.headerBottom))
      expect(first.top).toBeLessThan(viewport.height / 2)
      // images finishing loading must not push the heading away
      await page.waitForTimeout(1000)
      const later = await headingPosition(page)
      expect(Math.abs(later.top - first.top)).toBeLessThanOrEqual(2)
    })

    test('the three new links are there and point where the Doc points', async ({ page }) => {
      await page.goto(SECTION_URL)
      const section = page.locator('main article')
      for (const { title, href } of [L.pubmed, L.aans, L.youth]) {
        const link = section.getByRole('link', { name: title })
        await expect(link).toHaveCount(1)
        await expect(link).toHaveAttribute('href', href)
        await expect(link).toBeVisible()
      }
      // the site's own page opens
      await section.getByRole('link', { name: L.youth.title }).click()
      await expect(page).toHaveURL(new RegExp(`${L.youth.href}$`))
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Hidden Dangers of E-bikes'
      )
    })

    test('the chart is not linked, and its file is not published', async ({ page, request }) => {
      await page.goto(SECTION_URL)
      await expect(
        page.locator('main article').getByRole('link', { name: 'Open the chart image' })
      ).toHaveCount(0)
      const res = await request.get(HCL_HELMET_CHART.src)
      expect(res.status()).toBe(404)
    })
  })
}
