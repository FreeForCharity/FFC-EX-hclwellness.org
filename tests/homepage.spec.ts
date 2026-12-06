import { test, expect, type Page } from '@playwright/test'
import {
  BRINGING_SRTS_PAGE,
  BRINGING_SRTS_SLUG,
} from '@/data/micromobility-toolkit/bringing-srts-to-life'
import { TOOLKIT_NAV_ID } from '@/components/MicromobilityToolkit/ids'
import { LESSON_PLAN_HREF, LESSON_PLAN_NAME, LESSON_PLAN_NOTE } from './fixtures/contest-page'
import {
  CONTEST_FEATURE_H2,
  CONTEST_HREF,
  FEEDBACK_HREF,
  HOME_H1,
  HOME_H2_AFTER_TOOLKIT,
  INTERNAL_NOTE,
  RUBY_H2,
  TOOLKIT_COVER_LINKS,
  TOOLKIT_HOME_HREF,
  HCL_INTRO,
  TOP_PHOTO,
  TOP_PHOTO_TAGLINE,
  googleDocLinkName,
} from './fixtures/toolkit-cover-links'

/**
 * The homepage in a real browser against the static build: the student's
 * cover with six links over its panels (labeled buttons under it on phones).
 * They are the toolkit's only route to its six section pages, and each section
 * page links the student's original Google Doc.
 */

const COVER_IMAGE = 'img[src$="/hcl-images/toolkit-cover.png"]'

test.beforeEach(async ({ page }) => {
  // Cookies declined, so the consent banner does not sit over the content.
  await page.addInitScript(() => {
    window.localStorage.setItem(
      'cookie-consent',
      JSON.stringify({ necessary: true, functional: true, analytics: false, marketing: false })
    )
  })
  // Section pages link Google Docs; answer them locally so no test leaves the machine.
  await page.route('https://docs.google.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Google Doc</title>' })
  )
})

const coverList = (page: Page) => page.getByRole('list', { name: 'Toolkit sections' })
const coverLinks = (page: Page) => coverList(page).getByRole('link')
const coverLink = (page: Page, label: string) =>
  coverList(page).getByRole('link', { name: label, exact: true })

const hasCoverArt = async (page: Page) => (await page.locator(COVER_IMAGE).count()) > 0

/** Scrolling is smooth: wait until the page has stopped moving. */
async function waitForScrollToSettle(page: Page) {
  let last = Number.NaN
  await expect
    .poll(
      async () => {
        const y = await page.evaluate(() => window.scrollY)
        const settled = y === last
        last = y
        return settled
      },
      { intervals: [150], timeout: 10_000 }
    )
    .toBe(true)
}

test('headings run h1, the toolkit, then the page sections in order', async ({ page }) => {
  await page.goto('/')
  const headings = await page
    .locator('main article :is(h1, h2)')
    .evaluateAll((hs) => hs.map((h) => `${h.tagName.toLowerCase()} ${h.textContent?.trim()}`))
  expect(headings).toEqual([
    `h1 ${HOME_H1}`,
    'h2 Toolkit sections',
    ...HOME_H2_AFTER_TOOLKIT.map((t) => `h2 ${t}`),
  ])
  // Contest feature after Acknowledgments, Ruby Bridges after it (HCL, 4 Dec).
  const i = HOME_H2_AFTER_TOOLKIT.indexOf(CONTEST_FEATURE_H2)
  expect(HOME_H2_AFTER_TOOLKIT[i - 1]).toBe('Acknowledgments')
  expect(HOME_H2_AFTER_TOOLKIT[i + 1]).toBe(RUBY_H2)
})

test('the children photo is first, whole and loaded, above the h1', async ({ page }) => {
  await page.goto('/')
  const photo = page.locator('main img').first()
  await expect(photo).toHaveAttribute('src', TOP_PHOTO.src)
  await expect(photo).toBeVisible()
  await expect
    .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
    .toBe(TOP_PHOTO.width)
  const shown = await photo.evaluate((img: HTMLImageElement) => ({
    naturalHeight: img.naturalHeight,
    width: img.clientWidth,
    height: img.clientHeight,
    fit: getComputedStyle(img).objectFit,
  }))
  expect(shown.naturalHeight).toBe(TOP_PHOTO.height)
  // Shown at its own aspect ratio (nothing cropped).
  expect(Math.abs(shown.width / shown.height - TOP_PHOTO.width / TOP_PHOTO.height)).toBeLessThan(
    0.02
  )
  expect(shown.fit).not.toBe('cover')
  const photoBox = await photo.boundingBox()
  const h1Box = await page.locator('h1').boundingBox()
  expect(photoBox!.y).toBeLessThan(h1Box!.y)
})

/**
 * The photo and its dark tagline band run the full page width, edge to edge;
 * the band is along the photo's lower edge, below the children's faces (the
 * faces end about 40% of the way down the photo), with nothing clipped or
 * scrolling.
 */
async function expectPhotoSpansPage(page: Page) {
  await page.goto('/')
  const photo = page.locator('main img').first()
  const tagline = page.locator('main').getByText(TOP_PHOTO_TAGLINE, { exact: true })
  await expect(tagline).toBeVisible()
  const p = (await photo.boundingBox())!
  const t = (await tagline.boundingBox())!
  const pageWidth = await page.evaluate(() => document.documentElement.clientWidth)
  expect(Math.abs(p.x)).toBeLessThanOrEqual(1)
  expect(Math.abs(p.width - pageWidth)).toBeLessThanOrEqual(1)
  expect(Math.abs(t.x - p.x)).toBeLessThanOrEqual(1)
  expect(Math.abs(t.width - p.width)).toBeLessThanOrEqual(1)
  expect(t.y - p.y).toBeGreaterThanOrEqual(p.height * 0.5)
  const words = await tagline.evaluate((el) => {
    const range = document.createRange()
    const text = el.firstChild!
    const broken: string[] = []
    for (const m of text.textContent!.matchAll(/\S+/g)) {
      range.setStart(text, m.index!)
      range.setEnd(text, m.index! + m[0].length)
      if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1)
        broken.push(m[0])
    }
    return broken
  })
  expect(words).toEqual([])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
  ).toBeLessThanOrEqual(0)
}

for (const width of [1280, 1920]) {
  test(`the photo and its tagline band span the full page width at ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await expectPhotoSpansPage(page)
  })
}

/**
 * HCL's tagline is real text laid over the photo's lower edge, readable (white
 * on a dark band, no wrapping out of its box), and their introduction sits right
 * below the photo, above the toolkit title.
 */
async function expectTaglineOnPhoto(page: Page) {
  await page.goto('/')
  const photo = page.locator('main img').first()
  await expect(photo).toHaveAttribute('src', TOP_PHOTO.src)
  const tagline = page.locator('main').getByText(TOP_PHOTO_TAGLINE, { exact: true })
  await expect(tagline).toHaveCount(1)
  await expect(tagline).toBeVisible()
  const p = (await photo.boundingBox())!
  const t = (await tagline.boundingBox())!
  // On the photo, along its lower edge.
  expect(t.x).toBeGreaterThanOrEqual(p.x - 1)
  expect(t.x + t.width).toBeLessThanOrEqual(p.x + p.width + 1)
  expect(t.y).toBeGreaterThan(p.y)
  expect(Math.abs(t.y + t.height - (p.y + p.height))).toBeLessThanOrEqual(1)
  // Covers no more than the lower half of the photo.
  expect(t.height).toBeLessThanOrEqual(p.height / 2)
  // The photo is still shown whole, at its own aspect ratio.
  expect(Math.abs(p.width / p.height - TOP_PHOTO.width / TOP_PHOTO.height)).toBeLessThan(0.02)
  const style = await tagline.evaluate((el) => {
    const s = getComputedStyle(el)
    return {
      color: s.color,
      background: s.backgroundColor,
      fontSize: parseFloat(s.fontSize),
      clipped: el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight,
    }
  })
  expect(style.color).toBe('rgb(255, 255, 255)')
  // A black band at 70% or more keeps white text above 4.5:1 on any part of the photo.
  const alpha = Number(style.background.match(/[\d.]+(?=\)$)/)?.[0] ?? 1)
  expect(style.background).toMatch(/^(rgba?\(0, 0, 0|oklab\(0 0 0)/)
  expect(alpha).toBeGreaterThanOrEqual(0.7)
  expect(style.fontSize).toBeGreaterThanOrEqual(16)
  expect(style.clipped).toBe(false)
  const intro = page.locator('main').getByText(HCL_INTRO, { exact: true })
  await expect(intro).toBeVisible()
  const i = (await intro.boundingBox())!
  const h1 = (await page.locator('h1').boundingBox())!
  expect(i.y).toBeGreaterThanOrEqual(p.y + p.height)
  expect(i.y - (p.y + p.height)).toBeLessThan(40)
  expect(i.y).toBeLessThan(h1.y)
}

test('the tagline is on the photo as text, with the introduction right below', async ({ page }) => {
  await expectTaglineOnPhoto(page)
})

test('the cover is the toolkit’s one route: six panels, no separate section buttons', async ({
  page,
}) => {
  await page.goto('/')
  const nav = page.locator(`#${TOOLKIT_NAV_ID}`)
  await expect(nav.getByRole('link')).toHaveCount(TOOLKIT_COVER_LINKS.length)
  await expect(coverLinks(page)).toHaveCount(TOOLKIT_COVER_LINKS.length)
  await expect(page.locator('main a[href^="https://docs.google.com/"]')).toHaveCount(0)
})

test('a mouse click on each cover panel opens its section page', async ({ page }) => {
  for (const { label, page: href } of TOOLKIT_COVER_LINKS) {
    await page.goto('/')
    await coverLink(page, label).click()
    await expect(page, label).toHaveURL(new RegExp(`${href}$`))
    await expect(page.locator('h1'), label).toHaveCount(1)
  }
})

test('each section page links the student’s original Google Doc', async ({ page }) => {
  for (const { label, page: href, href: doc } of TOOLKIT_COVER_LINKS) {
    await page.goto(href)
    const link = page.locator('main header').getByRole('link', {
      name: googleDocLinkName(label),
      exact: true,
    })
    await expect(link, label).toHaveAttribute('href', doc)
    await expect(link, label).toBeVisible()
    await link.click()
    await expect(page, label).toHaveURL(doc)
  }
})

test('the contest feature has her copy, exact links and a button to the Contest page', async ({
  page,
}) => {
  await page.goto('/')
  const feature = page.locator('section[aria-labelledby="community-innovation"]')
  await expect(feature.getByRole('heading', { level: 2 })).toHaveText(CONTEST_FEATURE_H2)
  await expect(feature.getByRole('link', { name: LESSON_PLAN_NAME, exact: true })).toHaveAttribute(
    'href',
    LESSON_PLAN_HREF
  )
  await expect(feature).toContainText(LESSON_PLAN_NOTE)
  await expect(feature).toContainText('What small idea could make a difference?')
  await expect(feature.locator('figcaption')).toHaveCount(0)
  await feature.getByRole('link', { name: 'Learn More About the Contest', exact: true }).click()
  await expect(page).toHaveURL(new RegExp(`${CONTEST_HREF}$`))
})

test('the six cover links are visible, labeled and go to their section pages in order', async ({
  page,
}) => {
  await page.goto('/')
  const links = coverLinks(page)
  await expect(links).toHaveCount(TOOLKIT_COVER_LINKS.length)
  const art = await hasCoverArt(page)
  const artBox = art ? await page.locator(COVER_IMAGE).boundingBox() : null

  for (const [i, { label, page: href }] of TOOLKIT_COVER_LINKS.entries()) {
    const link = links.nth(i)
    await expect(link, label).toHaveAttribute('href', href)
    await expect(link, label).toHaveAccessibleName(label)
    await expect(link, label).toBeVisible()
    if (art) {
      // Over the cover, each link is a panel-sized area inside the image.
      const box = await link.boundingBox()
      expect(box && artBox, label).toBeTruthy()
      expect(box!.width * box!.height, label).toBeGreaterThan(1000)
      expect(box!.x).toBeGreaterThanOrEqual(artBox!.x)
      expect(box!.x + box!.width).toBeLessThanOrEqual(artBox!.x + artBox!.width + 1)
    } else {
      // Without the cover, the label is the link's visible text.
      await expect(link.getByText(label, { exact: true }), label).toBeVisible()
    }
  }
})

test('Tab goes from the hero buttons straight through the six cover panels', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Open the Toolkit' }).first().focus()
  await page.keyboard.press('Tab')
  await expect(page.locator(':focus')).toHaveAttribute('href', FEEDBACK_HREF)
  for (const { label, page: href } of TOOLKIT_COVER_LINKS) {
    await page.keyboard.press('Tab')
    await expect(page.locator(':focus'), label).toHaveAttribute('href', href)
    // Focus is visible on every stop.
    const outline = await page.locator(':focus').evaluate((el) => getComputedStyle(el).outlineStyle)
    expect(outline, label).not.toBe('none')
  }
})

test('Enter on a cover panel opens its section page', async ({ page }) => {
  await page.goto('/')
  const { label, page: href } = TOOLKIT_COVER_LINKS[0]
  await coverLink(page, label).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(new RegExp(`${href}$`))
})

test('both Provide Feedback buttons email HCL', async ({ page }) => {
  await page.goto('/')
  const feedback = page.getByRole('link', { name: 'Provide Feedback', exact: true })
  await expect(feedback).toHaveCount(2)
  for (const link of await feedback.all()) await expect(link).toHaveAttribute('href', FEEDBACK_HREF)
})

test('Open the Toolkit takes the reader to the toolkit sections', async ({ page }) => {
  await page.goto('/')
  const open = page.getByRole('link', { name: 'Open the Toolkit', exact: true })
  await expect(open).toHaveCount(2)
  for (const link of await open.all()) await expect(link).toHaveAttribute('href', TOOLKIT_HOME_HREF)
  await open.first().click()
  await expect(page).toHaveURL(/\/#toolkit-sections$/)
  await waitForScrollToSettle(page)
  await expect(page.locator(`#${TOOLKIT_NAV_ID}`)).toBeInViewport()
})

// Where the page stops: the "Toolkit sections" heading just below the top of
// the screen (the header scrolls away), then the cover below it, so the button
// does not stop short of the toolkit: the whole cover image is on screen.
const toolkitLanding = (page: Page) =>
  page.evaluate((id) => {
    const nav = document.getElementById(id)!
    const heading = nav.querySelector('h2')!.getBoundingClientRect()
    const cover = nav.querySelector('img')!.getBoundingClientRect()
    return {
      headingTop: heading.top,
      coverTop: cover.top,
      coverBottom: cover.bottom,
      vh: innerHeight,
    }
  }, TOOLKIT_NAV_ID)

for (const { width, height } of [
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 375, height: 812 },
  { width: 320, height: 640 },
]) {
  test(`Open the Toolkit brings the heading to the top and the cover into view at ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const open = page.getByRole('link', { name: 'Open the Toolkit', exact: true })
    for (const which of [0, 1]) {
      // The second button is pressed with the address already ending in
      // #toolkit-sections: it must still scroll.
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await open.nth(which).scrollIntoViewIfNeeded()
      await open.nth(which).click()
      await waitForScrollToSettle(page)
      const at = await toolkitLanding(page)
      expect(at.headingTop, `button ${which + 1}: heading top`).toBeGreaterThanOrEqual(0)
      expect(at.headingTop, `button ${which + 1}: heading top`).toBeLessThanOrEqual(32)
      expect(at.coverTop, `button ${which + 1}: cover top`).toBeLessThan(at.vh)
      expect(at.coverBottom, `button ${which + 1}: whole cover on screen`).toBeLessThanOrEqual(
        at.vh
      )
    }
  })
}

test('State Vegetable Contest opens the contest page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'State Vegetable Contest', exact: true }).click()
  await expect(page).toHaveURL(new RegExp(`${CONTEST_HREF}$`))
  await expect(page.locator('main')).toContainText('State Fungi and Vegetable Contest')
})

test('the Ruby Bridges button opens Bringing Safe Routes to School to Life', async ({ page }) => {
  await page.goto('/')
  const ruby = page.locator('section[aria-labelledby="ruby-bridges"]')
  await ruby.getByRole('link', { name: BRINGING_SRTS_PAGE.title }).click()
  await expect(page).toHaveURL(new RegExp(`/${BRINGING_SRTS_SLUG}/$`))
  await expect(page.locator('h1')).toHaveText(BRINGING_SRTS_PAGE.title)
})

test('the Ruby Bridges item keeps its text without the district’s screenshot', async ({ page }) => {
  await page.goto('/')
  const ruby = page.locator('section[aria-labelledby="ruby-bridges"]')
  await expect(ruby.getByRole('heading', { level: 2 })).toHaveText(RUBY_H2)
  await expect(ruby.locator('p').first()).not.toBeEmpty()
  await expect(ruby.locator('img')).toHaveCount(0)
})

test('shows no internal review notes', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('main')).not.toContainText(INTERNAL_NOTE)
})

test('every image on the page loads', async ({ page }) => {
  await page.goto('/')
  const sources = await page
    .locator('main img')
    .evaluateAll((imgs) =>
      imgs.map((img) => (img as HTMLImageElement).currentSrc || img.getAttribute('src') || '')
    )
  for (const src of sources) {
    const response = await page.request.get(src)
    expect(response.status(), src).toBe(200)
  }
})

test.describe('on a 375 px phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })

  test('no horizontal scroll; each cover panel taps through to its page', async ({ page }) => {
    await page.goto('/')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
    await expect(page.locator(`#${TOOLKIT_NAV_ID}`).getByRole('link')).toHaveCount(
      TOOLKIT_COVER_LINKS.length
    )
    for (const { label, page: href } of TOOLKIT_COVER_LINKS) {
      await page.goto('/')
      const link = coverLink(page, label)
      await link.scrollIntoViewIfNeeded()
      await link.tap()
      await expect(page, label).toHaveURL(new RegExp(`${href}$`))
      const pageOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      )
      expect(pageOverflow, `${href} horizontal scroll`).toBeLessThanOrEqual(0)
    }
  })

  test('the photo and its tagline band run edge to edge', async ({ page }) => {
    await expectPhotoSpansPage(page)
  })

  test('at 320 px too, with the tagline readable and whole', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 })
    await expectPhotoSpansPage(page)
    await expectTaglineOnPhoto(page)
  })

  test('the tagline stays on the photo and readable, with the introduction below', async ({
    page,
  }) => {
    await expectTaglineOnPhoto(page)
  })

  test('the six cover links can be reached and tapped', async ({ page }) => {
    await page.goto('/')
    const links = coverLinks(page)
    await expect(links).toHaveCount(TOOLKIT_COVER_LINKS.length)
    for (const [i, { label }] of TOOLKIT_COVER_LINKS.entries()) {
      const link = links.nth(i)
      await link.scrollIntoViewIfNeeded()
      await expect(link, label).toBeInViewport()
      const box = await link.boundingBox()
      // Large enough to tap (WCAG 2.5.8: at least 24 by 24 CSS px).
      expect(box!.width, label).toBeGreaterThanOrEqual(24)
      expect(box!.height, label).toBeGreaterThanOrEqual(24)
      if (await hasCoverArt(page)) {
        // On a phone the cover prints its labels too small to read, so each
        // link shows its label as readable text, under the cover.
        await expect(link.getByText(label, { exact: true }), label).toBeVisible()
        expect(
          await link.evaluate((a) => parseFloat(getComputedStyle(a).fontSize)),
          label
        ).toBeGreaterThanOrEqual(16)
        expect(box!.height, label).toBeGreaterThanOrEqual(44)
        const art = (await page.locator(COVER_IMAGE).boundingBox())!
        expect(box!.y, label).toBeGreaterThanOrEqual(art.y + art.height - 1)
      }
    }
    const { label, page: href } = TOOLKIT_COVER_LINKS[TOOLKIT_COVER_LINKS.length - 1]
    await links.last().tap()
    await expect(page, label).toHaveURL(new RegExp(`${href}$`))
  })
})
