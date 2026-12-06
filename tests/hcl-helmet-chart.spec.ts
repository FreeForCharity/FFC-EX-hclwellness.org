import { expect, test } from '@playwright/test'
import { HCL_HELMET_CHART } from './fixtures/hcl-helmet-chart'

/**
 * HCL said on 5 Dec that their blue 17-row helmet chart is extra next to the
 * green helmet table. It is not shown, and its file is not published.
 */
test.describe("HCL's youth helmet chart on the Evidence and More page", () => {
  for (const viewport of [
    { width: 1280, height: 900 },
    { width: 375, height: 812 },
    { width: 360, height: 780 },
  ]) {
    test(`is not shown at ${viewport.width} px, with no gap where it was`, async ({
      page,
      request,
    }) => {
      await page.setViewportSize(viewport)
      await page.goto('/evidence-and-more/')
      const section = page.locator('main article')
      await expect(section.locator(`img[src="${HCL_HELMET_CHART.src}"]`)).toHaveCount(0)
      await expect(section.locator(`a[href="${HCL_HELMET_CHART.src}"]`)).toHaveCount(0)
      await expect(section.getByRole('heading', { name: HCL_HELMET_CHART.heading })).toHaveCount(0)

      // The green table is whole and visible, and Health equity follows it
      // directly, with the page's normal section spacing and nothing between.
      const table = section.getByRole('table', { name: 'Youth helmet evidence' })
      await table.scrollIntoViewIfNeeded()
      await expect(table).toBeVisible()
      await expect(section.getByRole('table', { name: 'E-scooter evidence' })).toHaveCount(1)
      const equity = section.getByRole('heading', { level: 2, name: 'Health equity', exact: true })
      const gap = await table.evaluate(
        (t, h) => {
          // The bottom of everything in the table's section (table + its source notes).
          const block = t.closest('div.mt-6')!
          return (
            h!.parentElement!.getBoundingClientRect().top - block.getBoundingClientRect().bottom
          )
        },
        await equity.elementHandle()
      )
      expect(gap).toBeGreaterThanOrEqual(0)
      expect(gap).toBeLessThanOrEqual(48)

      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        )
      ).toBe(0)

      // The file itself is not published.
      const res = await request.get(HCL_HELMET_CHART.src)
      expect(res.status()).toBe(404)
    })
  }
})
