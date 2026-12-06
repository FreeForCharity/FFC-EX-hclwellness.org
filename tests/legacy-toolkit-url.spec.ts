import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { TOOLKIT_PAGE, TOOLKIT_SLUG } from '@/data/micromobility-toolkit'
import { TOOLKIT_NAV_ID } from '@/components/MicromobilityToolkit/ids'
import { HOME_H1 } from './fixtures/toolkit-cover-links'

/**
 * The old standalone toolkit URL still answers, as a small page that links to
 * the toolkit on the homepage. Bookmarks and links from other sites keep
 * working, and the old page content does not come back.
 */

const OLD_URL = `/${TOOLKIT_SLUG}/`
const LINK_NAME = `Go to the ${TOOLKIT_PAGE.title}`

for (const { width, height } of [
  { width: 375, height: 812 },
  { width: 1280, height: 800 },
]) {
  test.describe(`old toolkit URL at ${width} px`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width, height })
    })

    test('returns 200 with one heading, a link to the toolkit and no old content', async ({
      page,
    }) => {
      const response = await page.goto(OLD_URL)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('h1')).toHaveText(TOOLKIT_PAGE.title)
      await expect(page.getByRole('link', { name: LINK_NAME, exact: true })).toHaveAttribute(
        'href',
        `/#${TOOLKIT_NAV_ID}`
      )
      await expect(page.locator('main')).not.toContainText('Scroll down for LINKS')
      // The page's own content; the shared footer's contrast baseline is on main
      // and is covered by the toolkit spec's page-level check.
      const axe = await new AxeBuilder({ page })
        .include('main article')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      expect(axe.violations).toEqual([])
    })

    test('its link opens the toolkit on the homepage, and Back returns', async ({ page }) => {
      await page.goto(OLD_URL)
      await page.getByRole('link', { name: LINK_NAME, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`/#${TOOLKIT_NAV_ID}$`))
      await expect(page.locator('h1')).toHaveText(HOME_H1)
      await expect(page.locator(`#${TOOLKIT_NAV_ID}`)).toBeInViewport()

      await page.goBack()
      await expect(page).toHaveURL(new RegExp(`${OLD_URL}$`))
      await expect(page.locator('h1')).toHaveText(TOOLKIT_PAGE.title)
    })

    test('the link works from the keyboard', async ({ page }) => {
      await page.goto(OLD_URL)
      await page.getByRole('link', { name: LINK_NAME, exact: true }).focus()
      await page.keyboard.press('Enter')
      await expect(page).toHaveURL(new RegExp(`/#${TOOLKIT_NAV_ID}$`))
      await expect(page.locator(`#${TOOLKIT_NAV_ID}`)).toBeInViewport()
    })
  })
}
