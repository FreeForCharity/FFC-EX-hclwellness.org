import { test, expect, type Locator, type Page } from '@playwright/test'
import {
  CONTACT_HEADING,
  CONTACT_LINK,
  GARDENS,
  GARDENS_HEADING,
  COLLABORATION_HEADING,
  COLLABORATION_ROUTE,
  FIRST_EXISTING_HEADING,
  HEALTH_DEPARTMENT_HEADING,
  PARTNER_IMAGES,
  SCHOOLS,
  SCHOOLS_INTRO,
  SCHOOL_DISTRICTS_HEADING,
  SHIP_COVER_SRC,
  SHIP_LINK,
  SHIP_PDF,
  UNIVERSITIES_LINE,
} from './fixtures/collaboration-page'

/**
 * The Collaboration page in a real browser, at desktop and phone widths: same
 * URL, new heading, the partners in HCL's order down with the garden
 * collaborators, the contact path easy to find, and the health department
 * entry still there, with the three partner images HCL supplied.
 */

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem(
      'cookie-consent',
      JSON.stringify({ necessary: true, functional: true, analytics: false, marketing: false })
    )
  })
})

const main = (page: Page) => page.locator('main')
/** Distance from the top of the page (not the viewport), so scrolling does not matter. */
const pageY = (locator: Locator) =>
  locator.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
const top = async (page: Page, text: string) =>
  pageY(main(page).getByText(text, { exact: true }).first())

async function expectPartnersInOrder(page: Page) {
  const response = await page.goto(COLLABORATION_ROUTE)
  expect(response?.status()).toBe(200)
  await expect(page).toHaveURL(new RegExp(`${COLLABORATION_ROUTE}$`))
  await expect(page).toHaveTitle(new RegExp(`^${COLLABORATION_HEADING} \\|`))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(COLLABORATION_HEADING)
  const coverHeading = main(page).getByRole('heading', { level: 2, name: COLLABORATION_HEADING })
  await expect(coverHeading).toBeVisible()

  const schools = main(page).getByRole('heading', { level: 3, name: SCHOOL_DISTRICTS_HEADING })
  await expect(schools).toBeVisible()
  await expect(main(page).getByText(SCHOOLS_INTRO, { exact: true })).toBeVisible()
  const list = main(page).getByRole('list').filter({ hasText: SCHOOLS[0] })
  await expect(list.getByRole('listitem')).toHaveText([...SCHOOLS])
  await expect(main(page).getByRole('heading', { level: 3, name: UNIVERSITIES_LINE })).toBeVisible()

  const gardens = main(page).getByRole('heading', { level: 3, name: GARDENS_HEADING })
  await expect(gardens).toBeVisible()
  // Banner, the page's existing content and health department entry, then the
  // partner area; inside the schools group, its heading, intro and list in order.
  const ys = [
    await pageY(coverHeading),
    await top(page, FIRST_EXISTING_HEADING),
    await pageY(main(page).getByRole('heading', { name: HEALTH_DEPARTMENT_HEADING })),
    await pageY(main(page).locator('.hcl-partners')),
  ]
  expect([...ys].sort((a, b) => a - b)).toEqual(ys)
  const schoolYs = [
    await pageY(schools),
    await top(page, SCHOOLS_INTRO),
    ...(await Promise.all(SCHOOLS.map((s) => top(page, s)))),
  ]
  expect([...schoolYs].sort((a, b) => a - b)).toEqual(schoolYs)
  // Three groups: side by side on a wide screen; on a phone, community first.
  const width = page.viewportSize()!.width
  const gy = (await gardens.boundingBox())!
  const sy = (await schools.boundingBox())!
  const uy = (await main(page)
    .getByRole('heading', { level: 3, name: UNIVERSITIES_LINE })
    .boundingBox())!
  if (width >= 1024) {
    expect(sy.x).toBeGreaterThan(gy.x + gy.width)
    expect(uy.x).toBeGreaterThan(sy.x + sy.width)
  } else if (width < 768) {
    expect(sy.y).toBeGreaterThan(gy.y)
    expect(uy.y).toBeGreaterThan(sy.y)
  }
  // The garden lead-in no longer repeats, and no line in the area is oversized.
  const area = main(page).locator('.hcl-partners')
  await expect(area.getByText('HCL Collaborates to promote health at')).toHaveCount(1)
  const biggest = await area.evaluate((el) =>
    Math.max(
      ...[...el.querySelectorAll('h2, h3, li, p, a')].map((n) =>
        parseFloat(getComputedStyle(n).fontSize)
      )
    )
  )
  expect(biggest).toBeLessThanOrEqual(32)

  const images = Object.values(PARTNER_IMAGES)
  const shown = main(page).locator('img[src*="/hcl-images/collaboration-"]')
  await expect(shown).toHaveCount(images.length)
  const imageYs: number[] = []
  for (const image of images) {
    const img = main(page).getByRole('img', { name: image.alt, exact: true })
    await expect(img).toHaveAttribute('src', new RegExp(`${image.src}$`))
    await img.scrollIntoViewIfNeeded()
    await expect(img).toBeVisible()
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
      .toBe(image.width)
    const box = (await img.boundingBox())!
    const y = await pageY(img)
    // Shown whole, at its own aspect ratio.
    expect(Math.abs(box.width / box.height - image.width / image.height), image.src).toBeLessThan(
      0.03
    )
    imageYs.push(y)
  }
  // Hearts of Humanity at the top of the community group, above the gardens; the
  // two university logos after HCL's universities line, in HCL's order.
  expect(imageYs[0]).toBeLessThan(await pageY(gardens))
  // The logo is a visible, keyboard-reachable link to their website.
  const hearts = main(page).getByRole('link', {
    name: PARTNER_IMAGES.heartsOfHumanity.alt,
    exact: true,
  })
  await expect(hearts).toHaveAttribute('href', PARTNER_IMAGES.heartsOfHumanity.href)
  await expect(hearts).toBeVisible()
  await hearts.focus()
  await expect(hearts).toBeFocused()
  expect(await hearts.evaluate((a) => getComputedStyle(a).outlineStyle)).not.toBe('none')
  expect(imageYs[0]).toBeGreaterThan(await top(page, FIRST_EXISTING_HEADING))
  const universities = await top(page, UNIVERSITIES_LINE)
  expect(imageYs[1]).toBeGreaterThan(universities)
  expect(imageYs[2]).toBeGreaterThan(imageYs[1])
}

async function expectContactPathClear(page: Page) {
  await page.goto(COLLABORATION_ROUTE)
  const heading = main(page).getByRole('heading', { level: 2, name: CONTACT_HEADING })
  await heading.scrollIntoViewIfNeeded()
  await expect(heading).toBeVisible()
  const link = main(page).getByRole('link', { name: CONTACT_LINK.name, exact: true })
  await expect(link).toHaveCount(1)
  await expect(link).toHaveAttribute('href', CONTACT_LINK.href)
  await expect(link).toBeVisible()
  const look = await link.evaluate((a) => {
    const s = getComputedStyle(a)
    const r = a.getBoundingClientRect()
    return { bg: s.backgroundColor, color: s.color, h: r.height, w: r.width }
  })
  // A filled button, not a plain text link: white on the site green, easy to tap.
  expect(look.color).toBe('rgb(255, 255, 255)')
  expect(look.bg).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/)
  expect(look.h).toBeGreaterThanOrEqual(44)
  // After every partner group, in the box under the contact heading.
  const groupsBottom = await main(page)
    .locator('.hcl-partner-groups')
    .evaluate((g) => g.getBoundingClientRect().bottom)
  expect((await heading.boundingBox())!.y).toBeGreaterThan(groupsBottom)
  for (const { name, href } of GARDENS) {
    await expect(main(page).getByRole('link', { name: name.trim(), exact: true })).toHaveAttribute(
      'href',
      href
    )
  }
  const res = await page.request.get(CONTACT_LINK.href)
  expect(res.status()).toBe(200)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
  ).toBeLessThanOrEqual(0)
}

async function expectHealthDepartmentKept(page: Page) {
  await page.goto(COLLABORATION_ROUTE)
  await expect(main(page).getByRole('heading', { name: HEALTH_DEPARTMENT_HEADING })).toBeVisible()
  await expect(main(page).getByRole('link', { name: SHIP_LINK.name })).toHaveAttribute(
    'href',
    SHIP_LINK.href
  )
  await expect(main(page).getByRole('link', { name: 'click here' })).toHaveAttribute(
    'href',
    SHIP_PDF
  )
  const cover = main(page).locator(`img[src$="${SHIP_COVER_SRC}"]`)
  await cover.scrollIntoViewIfNeeded()
  await expect(cover).toBeVisible()
  const pdf = await page.request.get(SHIP_PDF)
  expect(pdf.status()).toBe(200)
}

test('keeps its URL, with the new heading and the partners in HCL’s order', async ({ page }) => {
  await expectPartnersInOrder(page)
})

test('keeps the health department entry', async ({ page }) => {
  await expectHealthDepartmentKept(page)
})

test('the contact path is easy to spot after the partners', async ({ page }) => {
  await expectContactPathClear(page)
})

test('the menu still opens the Collaboration page', async ({ page }) => {
  await page.goto('/')
  const link = page.locator(`header a[href$="/training"], header a[href$="/training/"]`).first()
  await expect(link).toHaveCount(1)
  const href = await link.getAttribute('href')
  const response = await page.request.get(href!.endsWith('/') ? href! : `${href}/`)
  expect(response.status()).toBe(200)
})

// The banner heading broke "Collaboratio / n" at 1536 px and wider, and at 320 px.
for (const width of [320, 360, 375, 414, 640, 768, 900, 1024, 1280, 1536, 1600, 1920, 2560]) {
  test(`banner heading wraps only at spaces and is not clipped at ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(COLLABORATION_ROUTE)
    await page.evaluate(() => document.fonts.ready)
    const heading = main(page).getByRole('heading', { level: 2, name: COLLABORATION_HEADING })
    await expect(heading).toBeVisible()
    await expect(heading).toHaveText(` ${COLLABORATION_HEADING}`)
    // Centered across the banner, which gives it its full width.
    const centre = await heading.evaluate((h) => {
      const range = document.createRange()
      range.selectNodeContents(h)
      const text = range.getBoundingClientRect()
      const cover = h.closest('.wp-block-cover')!.getBoundingClientRect()
      return {
        offset: Math.abs(text.left + text.width / 2 - (cover.left + cover.width / 2)),
        share: h.getBoundingClientRect().width / cover.width,
        columns: h.closest('.wp-block-columns')!.querySelectorAll(':scope > .wp-block-column')
          .length,
        align: getComputedStyle(h).textAlign,
      }
    })
    expect(centre.align).toBe('center')
    expect(centre.offset).toBeLessThanOrEqual(24)
    expect(centre.columns).toBe(1)
    expect(centre.share).toBeGreaterThan(0.5)
    const r = await heading.evaluate((h) => {
      const range = document.createRange()
      const broken: string[] = []
      const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT)
      for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        for (const m of t.textContent!.matchAll(/\S+/g)) {
          range.setStart(t, m.index!)
          range.setEnd(t, m.index! + m[0].length)
          const lines = new Set([...range.getClientRects()].map((x) => Math.round(x.top)))
          if (lines.size > 1) broken.push(m[0])
        }
      }
      range.selectNodeContents(h)
      const text = range.getBoundingClientRect()
      const box = h.getBoundingClientRect()
      const cover = h.closest('.wp-block-cover')!.getBoundingClientRect()
      return {
        broken,
        textRight: text.right,
        boxRight: box.right,
        scrollFits: h.scrollWidth <= h.clientWidth,
        insideCover:
          text.left >= cover.left && text.right <= cover.right && text.bottom <= cover.bottom,
        fontSize: parseFloat(getComputedStyle(h).fontSize),
      }
    })
    expect(r.broken, 'words split across lines').toEqual([])
    expect(r.scrollFits, 'heading overflows its box').toBe(true)
    expect(r.textRight).toBeLessThanOrEqual(r.boxRight + 1)
    expect(r.insideCover, 'heading clipped by the banner').toBe(true)
    expect(r.fontSize).toBeGreaterThanOrEqual(20)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test.describe('on a 375 px phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })

  test('same order, no horizontal scroll', async ({ page }) => {
    await expectPartnersInOrder(page)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('keeps the health department entry', async ({ page }) => {
    await expectHealthDepartmentKept(page)
  })
})
