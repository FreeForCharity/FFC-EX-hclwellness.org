import { expect, test } from '@playwright/test'
import { HOME_H1 } from './fixtures/toolkit-cover-links'

/**
 * The homepage forwards old toolkit anchors such as /#evidence-and-more to
 * their section pages. Any other fragment, including a malformed one or a
 * built-in property name, leaves the visitor on the homepage without errors.
 */
for (const fragment of ['50%', 'constructor', 'toString', 'why']) {
  test(`/#${fragment} stays on the homepage without a script error`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto(`/#${fragment}`)
    await expect(page.locator('h1')).toHaveText(HOME_H1)
    // Give the forwarding effect time to run before checking nothing happened.
    await page.waitForTimeout(500)
    expect(new URL(page.url()).pathname).toBe('/')
    await expect(page.locator('h1')).toHaveText(HOME_H1)
    expect(errors).toEqual([])
  })
}

test('/#evidence-and-more still opens its section page', async ({ page }) => {
  await page.goto('/#evidence-and-more')
  await expect(page).toHaveURL(/\/evidence-and-more\/$/)
})
