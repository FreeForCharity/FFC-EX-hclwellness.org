import { expect, test, type Page } from '@playwright/test'
import { HEALTH_EQUITY } from './fixtures/health-equity-callout'

/** WCAG contrast ratio between two `rgb(...)` colours. */
function contrast(a: string, b: string) {
  const lum = (c: string) => {
    const [r, g, bl] = c
      .match(/\d+(\.\d+)?/g)!
      .slice(0, 3)
      .map((v) => {
        const s = Number(v) / 255
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
      })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

async function expectReadableCallout(page: Page) {
  await page.goto('/evidence-and-more/')
  const main = page.locator('main article')
  const heading = main.getByRole('heading', { level: 2, name: HEALTH_EQUITY.heading, exact: true })
  const box = heading.locator('xpath=..')
  await box.scrollIntoViewIfNeeded()
  await expect(box).toBeVisible()
  await expect(box).toHaveAttribute('data-callout', '')

  // Same heading, wording and link as before.
  const link = box.getByRole('link', { name: new RegExp(`^${HEALTH_EQUITY.linkText}`) })
  await expect(link).toHaveAttribute('href', HEALTH_EQUITY.href)
  await expect(box).toContainText(HEALTH_EQUITY.description)

  // Stands out: a tinted panel with a green left border.
  const style = await box.evaluate((el) => {
    const s = getComputedStyle(el)
    return { bg: s.backgroundColor, border: s.borderLeftColor, width: s.borderLeftWidth }
  })
  expect(style.bg).not.toBe('rgba(0, 0, 0, 0)')
  expect(parseFloat(style.width)).toBeGreaterThanOrEqual(4)

  // Readable: every text colour inside it meets 4.5:1 on the panel. Tailwind
  // gives oklch() colours, so the browser paints each one to read it as RGB.
  const { bg, colours } = await box.evaluate((el) => {
    const ctx = document.createElement('canvas').getContext('2d')!
    const rgb = (c: string) => {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = c
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
      return `rgb(${r}, ${g}, ${b})`
    }
    return {
      bg: rgb(getComputedStyle(el).backgroundColor),
      colours: [...el.querySelectorAll('h2, a, p, span')]
        .filter((n) => n.textContent!.trim() && (n as HTMLElement).offsetParent !== null)
        .map((n) => rgb(getComputedStyle(n).color)),
    }
  })
  expect(colours.length).toBeGreaterThan(0)
  for (const c of colours) expect(contrast(c, bg), c).toBeGreaterThanOrEqual(4.5)

  // Fits the page: no clipping, no sideways scroll.
  const b = (await box.boundingBox())!
  expect(b.x).toBeGreaterThanOrEqual(0)
  expect(b.x + b.width).toBeLessThanOrEqual(page.viewportSize()!.width)
  const linkBox = (await link.boundingBox())!
  expect(linkBox.x + linkBox.width).toBeLessThanOrEqual(b.x + b.width + 1)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  )
  expect(overflow).toBeLessThanOrEqual(0)

  // Still in place, between the helmet chart and E-scooter facts.
  const y = async (name: string) =>
    (await main.getByRole('heading', { level: 2, name }).first().boundingBox())!.y
  expect(await y(HEALTH_EQUITY.before)).toBeLessThan(b.y)
  expect(b.y).toBeLessThan(await y(HEALTH_EQUITY.after))
}

test('Health equity stands out and reads well on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await expectReadableCallout(page)
})

test.describe('on a 375 px phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })
  test('Health equity stands out and reads well', async ({ page }) => {
    await expectReadableCallout(page)
  })
})
