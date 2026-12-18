import { expect, test } from '@playwright/test'

const topics = [
  'Children’s cycling',
  'Safe Routes to School',
  'School planning',
  'Bike buses',
  'Walking school buses',
  'Libraries',
  'Bicycle education and curricula',
  'Activity sheets',
  'Bicycles, equipment and funding',
  'Pennsylvania laws',
]

for (const width of [375, 1280]) {
  test(`Additional Resources exposes all SHIP topics and keyboard links at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 850 })
    await page.addInitScript(() =>
      localStorage.setItem(
        'cookie-consent',
        JSON.stringify({
          necessary: true,
          functional: true,
          analytics: false,
          marketing: false,
        })
      )
    )
    await page.goto('/training-and-education/')
    const resources = page
      .getByRole('heading', { name: 'Additional Resources', exact: true })
      .locator('..')
    await expect(resources.getByRole('heading', { level: 3 })).toHaveText(topics)
    await expect(resources).toContainText('Pennsylvania State Health Improvement Plan (SHIP)')
    const links = resources.locator('a[href^="https://"]')
    await expect(links.first()).toContainText('Riding a Bike (PennDOT)')
    const urls = await links.evaluateAll((els) => els.map((a) => a.getAttribute('href')))
    // The original PennDOT link plus 47 SHIP resources, one of which has two parts.
    expect(urls).toHaveLength(49)
    expect(new Set(urls).size).toBe(urls.length)
    const recording = resources.getByRole('link', {
      name: /Active Travel to Schools webinar \(March 2024\)/,
    })
    await expect(recording).toHaveAttribute('href', /^https:\/\/vimeo\.com\/\d+\/[a-z0-9]+$/)
    await expect(resources.locator('iframe, video, embed, object')).toHaveCount(0)
    await expect(resources.getByRole('link', { name: /Renovate or Replace/ })).toHaveAttribute(
      'href',
      'https://www.saveourlandsaveourtowns.org/renovate.html'
    )
    await expect(
      resources.getByRole('link', { name: 'Safe Routes to School', exact: true })
    ).toHaveAttribute('href', '/safe-routes-to-school/')
    await expect(resources.locator('a[href^="https://drive.google.com/"]')).toHaveCount(6)
    const part1 = resources.getByRole('link', { name: /Bikeology, part 1/ })
    await expect(part1).toHaveAttribute('href', /Bikeology%20Curriculum%20part1.pdf$/)
    await part1.focus()
    await page.keyboard.press('Tab')
    await expect(resources.getByRole('link', { name: /Bikeology, part 2/ })).toBeFocused()
    await expect(
      resources.getByRole('link', { name: /Contact Healthy Community Lifespaces/ })
    ).toHaveAttribute('href', '/contact-us/')
    expect(await resources.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  })
}
