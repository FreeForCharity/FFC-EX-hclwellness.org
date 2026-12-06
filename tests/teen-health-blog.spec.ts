import { expect, test, type Locator } from '@playwright/test'

/**
 * The three youth-written posts HCL asked on 4 Dec 2026 to move to the Teen
 * Health Blog, because they were in the wrong blog. Each is listed once there,
 * not on the main blog, and keeps its own page and URL.
 */
const POSTS = [
  { href: '/infusing-cpr-into-our-daily-lives/', h1: /Infusing CPR/i },
  { href: '/the-role-of-diet-in-mental-health/', h1: /The Role of Diet in Mental Health/i },
  { href: '/17087-2/', h1: /Anxiety/i },
] as const

/** Distinct cards behind a set of links (a card may link both its title and image). */
const cardCount = (links: Locator) =>
  links.evaluateAll((as) => new Set(as.map((a) => a.closest('article, li') ?? a)).size)

test.describe('Teen Health Blog', () => {
  for (const { href, h1 } of POSTS) {
    test(`lists ${href} once and opens it at its own URL`, async ({ page }) => {
      await page.goto('/blog/teen-health/')
      const links = page.locator(`main a[href="${href}"]`)
      await expect(links.first()).toBeVisible()
      expect(await cardCount(links)).toBe(1)
      await links.first().click()
      await expect(page).toHaveURL(new RegExp(`${href}$`))
      await expect(page.locator('h1')).toHaveText(h1)
    })
  }
})

test.describe('main blog', () => {
  test('no longer lists the three posts moved to the Teen Health Blog', async ({ page }) => {
    const response = await page.goto('/blog/')
    expect(response?.status()).toBe(200)
    for (const { href } of POSTS) {
      await expect(page.locator(`main a[href="${href}"]`)).toHaveCount(0)
    }
    // Other articles stay, including the e-bikes letter, which HCL did not ask to move.
    expect(await cardCount(page.locator('main a[href="/hidden-dangers-of-e-bikes/"]'))).toBe(1)
    await expect(page.locator('main a[href^="/blog/teen-health"]')).toBeVisible()
  })
})

test.describe('moved posts keep their own pages', () => {
  for (const { href, h1 } of POSTS) {
    test(`${href} still answers at its original URL`, async ({ page }) => {
      const response = await page.goto(href)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('h1')).toHaveText(h1)
    })
  }
})
