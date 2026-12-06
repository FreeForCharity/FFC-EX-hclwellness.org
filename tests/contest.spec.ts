import { test, expect, type Page } from '@playwright/test'
import {
  GROUP_PHOTO_ALT,
  GROUP_PHOTO_SRC,
  LESSON_PLAN_HREF,
  LESSON_PLAN_NAME,
  LESSON_PLAN_NOTE,
  REMOVED_CAPTION,
} from './fixtures/contest-page'

/**
 * The Contest page's lesson-plan link in a real browser: it opens HCL's
 * exact OneDrive URL by mouse, keyboard and touch. Microsoft answers locally
 * here, so no test leaves the machine or depends on the file's sharing.
 */

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem(
      'cookie-consent',
      JSON.stringify({ necessary: true, functional: true, analytics: false, marketing: false })
    )
  })
  await page.route('https://onedrive.live.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<title>OneDrive</title>' })
  )
})

const lessonPlan = (page: Page) =>
  page.locator('main').getByRole('link', { name: LESSON_PLAN_NAME, exact: true })

test('shows the lesson plan link with its sign-in note', async ({ page }) => {
  await page.goto('/contest/')
  const link = lessonPlan(page)
  await expect(link).toHaveCount(1)
  await expect(link).toBeVisible()
  await expect(link).toHaveAttribute('href', LESSON_PLAN_HREF)
  await expect(link).toHaveAccessibleDescription(LESSON_PLAN_NOTE)
  await expect(page.locator('main').getByText(LESSON_PLAN_NOTE, { exact: true })).toBeVisible()
  await expect(page.locator('main')).not.toContainText('Lesson plan link not added')
})

test('the group photo shows with its alt text and no caption', async ({ page }) => {
  await page.goto('/contest/')
  await expect(page.locator('main')).not.toContainText(REMOVED_CAPTION)
  const photo = page.locator(`main img[src$="${GROUP_PHOTO_SRC}"]`)
  await expect(photo).toHaveAttribute('alt', GROUP_PHOTO_ALT)
  await photo.scrollIntoViewIfNeeded()
  await expect(photo).toBeVisible()
  expect(await photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(480)
  await expect(
    page.locator('main figure:has(img[src$="dion-marianne-alex.jpeg"]) figcaption')
  ).toHaveCount(0)
})

test('a mouse click opens the exact lesson plan URL', async ({ page }) => {
  await page.goto('/contest/')
  await lessonPlan(page).click()
  await expect(page).toHaveURL(LESSON_PLAN_HREF)
})

test('Tab reaches the link and Enter opens the exact URL', async ({ page }) => {
  await page.goto('/contest/')
  let reached = false
  for (let i = 0; i < 150 && !reached; i++) {
    await page.keyboard.press('Tab')
    reached = await page.evaluate(
      (href) => (document.activeElement as HTMLAnchorElement | null)?.href === href,
      LESSON_PLAN_HREF
    )
  }
  expect(reached, 'the link is reachable with Tab').toBe(true)
  await expect(lessonPlan(page)).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(LESSON_PLAN_HREF)
})

test.describe('on a 375 px phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })

  test('the link fits, can be tapped, and opens the exact URL', async ({ page }) => {
    await page.goto('/contest/')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
    const link = lessonPlan(page)
    await link.scrollIntoViewIfNeeded()
    await expect(link).toBeInViewport()
    await link.tap()
    await expect(page).toHaveURL(LESSON_PLAN_HREF)
  })
})
