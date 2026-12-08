import { test, expect, type Locator, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {
  TOOLKIT_DOCUMENT_SLUGS,
  TOOLKIT_PAGE,
  TOOLKIT_SECTIONS,
  toolkitSectionHref,
} from '@/data/micromobility-toolkit'
import { getDocBySlug } from '@/data/documents'
import {
  BRINGING_SRTS_PAGE,
  BRINGING_SRTS_SLUG,
} from '@/data/micromobility-toolkit/bringing-srts-to-life'
import { TOOLKIT_NAV_ID } from '@/components/MicromobilityToolkit/ids'
import { HOME_H1 } from './fixtures/toolkit-cover-links'

/**
 * The Micromobility & Safety toolkit and its companion page, in a real browser
 * against the static build: what a keyboard or phone visitor actually gets.
 * Titles and ids come from the toolkit's data, so the spec follows the content.
 */

/** The toolkit's section buttons are on the homepage; each section has its own
 * page. The old standalone URL only links to the homepage toolkit (#161). */
const TOOLKIT_URL = '/'
const COMPANION_URL = `/${BRINGING_SRTS_SLUG}/`
const SAFE_ROUTES_URL = toolkitSectionHref('safe-routes-to-school')

/** Page-level checks for both routes. `title` is what the browser tab shows;
 * `firstInContent` is what the first Tab after the skip link reaches. The
 * homepage's own content (cover links, buttons) has its own spec. */
const ROUTES = [
  {
    name: 'homepage',
    url: TOOLKIT_URL,
    h1: HOME_H1,
    title: 'Healthy Community Lifespaces',
    firstInContent: 'Open the Toolkit',
  },
  {
    name: 'companion page',
    url: COMPANION_URL,
    h1: BRINGING_SRTS_PAGE.title,
    title: BRINGING_SRTS_PAGE.title,
    firstInContent: BRINGING_SRTS_PAGE.backLink.text,
  },
  ...TOOLKIT_SECTIONS.map((section) => ({
    name: `${section.button.label} page`,
    url: toolkitSectionHref(section.id),
    h1: section.title,
    title: section.title,
    firstInContent: TOOLKIT_PAGE.backToSectionsLabel,
  })),
]

/** Content this project owns on each route; migrated WordPress markup
 * (`.wp-site-blocks`) is not held to these checks. */
const OWNED = 'main article'
const LEGACY = '.wp-site-blocks'

/** Link names that mean nothing when read out of context (WCAG 2.4.4). */
const VAGUE_LINK_NAME = /^(click here|here|read more|more|learn more|link|this page|details)$/i

/** The notes toolkit links add after their text ("(PDF)", "(external site)").
 * They say what kind of link it is, not where it goes, so the vague-name
 * check ignores them. */
const LINK_ANNOTATIONS = /(\s*\((?:PDF|external site)\))+$/i

/** Same allowlist as the homepage guardrail in axe.spec.ts: pre-existing
 * contrast findings in the shared header, footer and migrated content. */
const PAGE_BASELINE_ALLOWLIST = new Set<string>(['color-contrast'])
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

test.beforeEach(async ({ page }) => {
  // Start with cookies declined so the consent banner (covered by its own
  // spec) does not sit over the content under test.
  await page.addInitScript(() => {
    window.localStorage.setItem(
      'cookie-consent',
      JSON.stringify({ necessary: true, functional: true, analytics: false, marketing: false })
    )
  })
})

/** Activate a link from the keyboard. */
async function pressLink(page: Page, link: Locator) {
  await link.focus()
  // Focusing a link at the screen edge scrolls it into view (smoothly); a person
  // presses Enter once it is in view, not halfway through that scroll.
  await waitForScrollToSettle(page)
  await page.keyboard.press('Enter')
}

/** Scrolling is smooth: wait until the page has stopped moving, as a person would. */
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

/** The page has scrolled to the element: it sits in the top half of the
 * screen, not hidden under the sticky header. */
async function expectClearOfHeader(page: Page, target: Locator) {
  await waitForScrollToSettle(page)
  const headerBottom = await page
    .getByRole('banner')
    .evaluate((el) => el.getBoundingClientRect().bottom)
  const top = await target.evaluate((el) => el.getBoundingClientRect().top)
  const viewportHeight = page.viewportSize()?.height ?? 0
  expect(top).toBeGreaterThanOrEqual(Math.floor(headerBottom))
  expect(top).toBeLessThan(viewportHeight / 2)
}

/** True once keyboard focus is inside the element with this id. */
const focusIsInside = (page: Page, id: string) =>
  page.evaluate((id) => document.getElementById(id)?.contains(document.activeElement) ?? false, id)

const focusedName = (page: Page) =>
  page.evaluate(() => (document.activeElement as HTMLElement | null)?.innerText?.trim() ?? '')

for (const route of ROUTES) {
  test.describe(`${route.name} (${route.url})`, () => {
    test('loads with exactly one h1', async ({ page }) => {
      const response = await page.goto(route.url)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('h1')).toHaveText(route.h1)
      await expect(page).toHaveTitle(new RegExp(route.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    })

    test('heading outline starts at h1 and never skips a level', async ({ page }) => {
      await page.goto(route.url)
      const levels = await page.evaluate(
        ({ owned, legacy }) =>
          Array.from(document.querySelectorAll(`${owned} :is(h1, h2, h3, h4, h5, h6)`))
            .filter((h) => !h.closest(legacy))
            .map((h) => Number(h.tagName[1])),
        { owned: OWNED, legacy: LEGACY }
      )
      expect(levels[0]).toBe(1)
      for (let i = 1; i < levels.length; i++) {
        expect(levels[i], `heading ${i + 1} of ${levels.length}`).toBeLessThanOrEqual(
          levels[i - 1] + 1
        )
      }
    })

    test('links make sense out of context', async ({ page }) => {
      await page.goto(route.url)
      const links = await page.evaluate(
        ({ owned, legacy }) =>
          Array.from(document.querySelectorAll<HTMLAnchorElement>(`${owned} a[href]`))
            .filter((a) => !a.closest(legacy))
            .map((a) => {
              const href = a.getAttribute('href') ?? ''
              const target = href.startsWith('#') ? document.getElementById(href.slice(1)) : null
              const section = target?.closest('section[id]')
              const targetsSection =
                section &&
                (target === section || target?.id === section.getAttribute('aria-labelledby'))

              return {
                name: (a.getAttribute('aria-label') ?? a.textContent ?? '')
                  .replace(/\s+/g, ' ')
                  .trim(),
                href: targetsSection ? `#${section.id}` : href,
              }
            }),
        { owned: OWNED, legacy: LEGACY }
      )
      expect(links.length).toBeGreaterThan(0)
      const hrefByName = new Map<string, string>()
      for (const { name, href } of links) {
        expect(name, `link to ${href} has a name`).not.toBe('')
        expect(name.replace(LINK_ANNOTATIONS, ''), `link to ${href}`).not.toMatch(VAGUE_LINK_NAME)
        // The same name must always lead to the same place.
        expect(hrefByName.get(name) ?? href, `"${name}"`).toBe(href)
        hrefByName.set(name, href)
      }
    })

    test('tab order starts at the skip link and continues into the content', async ({ page }) => {
      await page.goto(route.url)
      await page.keyboard.press('Tab')
      await expect(page.locator(':focus')).toHaveAttribute('href', '#main-content')
      await page.keyboard.press('Enter')
      await page.keyboard.press('Tab')
      expect(await focusedName(page)).toContain(route.firstInContent)
    })

    test('has no axe violations in its own content and no new serious ones on the page', async ({
      page,
    }) => {
      await page.goto(route.url)
      await page.waitForLoadState('networkidle')

      const owned = await new AxeBuilder({ page })
        .include(OWNED)
        .exclude(LEGACY)
        .withTags(AXE_TAGS)
        .analyze()
      expect(owned.violations.map((v) => `${v.impact} ${v.id}: ${v.help}`)).toEqual([])

      const whole = await new AxeBuilder({ page }).include('body').withTags(AXE_TAGS).analyze()
      const blocking = whole.violations.filter(
        (v) =>
          (v.impact === 'serious' || v.impact === 'critical') && !PAGE_BASELINE_ALLOWLIST.has(v.id)
      )
      expect(blocking.map((v) => `${v.impact} ${v.id}: ${v.help}`)).toEqual([])
    })

    test.describe('on a 375 px phone', () => {
      test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })

      test('has no horizontal scroll', async ({ page }) => {
        await page.goto(route.url)
        await page.waitForLoadState('networkidle')
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        )
        expect(overflow).toBeLessThanOrEqual(0)
      })
    })
  })
}

test.describe('toolkit navigation', () => {
  for (const section of TOOLKIT_SECTIONS) {
    const url = toolkitSectionHref(section.id)

    test(`the "${section.button.label}" cover panel opens its page, and Back and Forward work`, async ({
      page,
    }) => {
      await page.goto(TOOLKIT_URL)
      await page.waitForLoadState('networkidle')
      const nav = page.locator(`#${TOOLKIT_NAV_ID}`)
      const name = [section.button.label, section.button.detail].filter(Boolean).join(' ')
      const button = nav.getByRole('link', { name, exact: true })
      await expect(button).toBeVisible()

      // Keyboard: the button opens the section's own page, at the top.
      await pressLink(page, button)
      await expect(page).toHaveURL(new RegExp(`${url}$`))
      await expect(page.locator('h1')).toHaveText(section.title)

      // Browser Back returns to the homepage; Forward goes back to the page.
      await page.goBack()
      await expect(page).toHaveURL(/\/$/)
      await expect(nav.getByRole('link', { name, exact: true })).toBeVisible()
      await page.goForward()
      await expect(page).toHaveURL(new RegExp(`${url}$`))
      await expect(page.locator('h1')).toHaveText(section.title)

      // "Back to toolkit sections" → the homepage's toolkit cover, clear of the header.
      await pressLink(
        page,
        page.getByRole('link', { name: TOOLKIT_PAGE.backToSectionsLabel }).last()
      )
      await expect(page).toHaveURL(new RegExp(`/#${TOOLKIT_NAV_ID}$`))
      await expectClearOfHeader(page, nav)
      await page.keyboard.press('Tab')
      expect(await focusIsInside(page, TOOLKIT_NAV_ID)).toBe(true)
    })

    test(`the older homepage link /#${section.id} opens the ${section.id} page`, async ({
      page,
    }) => {
      await page.goto('/contest/')
      await page.goto(`/#${section.id}`)
      await expect(page).toHaveURL(new RegExp(`${url}$`))
      await expect(page.locator('h1')).toHaveText(section.title)
      // The forward replaces the old address, so Back skips it.
      await page.goBack()
      await expect(page).toHaveURL(/\/contest\/$/)
    })
  }

  test('companion page round trip returns to the Safe Routes to School page', async ({ page }) => {
    await page.goto(SAFE_ROUTES_URL)
    await pressLink(
      page,
      page.locator('main').getByRole('link', { name: BRINGING_SRTS_PAGE.title, exact: true })
    )
    await expect(page).toHaveURL(new RegExp(`${COMPANION_URL}$`))
    await expect(page.locator('h1')).toHaveText(BRINGING_SRTS_PAGE.title)

    // Back links at the top and bottom, both to the section the visitor came from.
    const backLinks = page.getByRole('link', { name: BRINGING_SRTS_PAGE.backLink.text })
    await expect(backLinks).toHaveCount(2)
    for (const link of await backLinks.all()) {
      await expect(link).toHaveAttribute('href', BRINGING_SRTS_PAGE.backLink.href)
    }

    await pressLink(page, backLinks.last())
    await expect(page).toHaveURL(new RegExp(`${SAFE_ROUTES_URL}$`))
    await expect(page.locator('h1')).toHaveText('Safe Routes to School')
  })
})

test.describe('documents the toolkit links', () => {
  test('each linked document appears once, pointing at its Documents Library page', async ({
    page,
  }) => {
    await page.goto(toolkitSectionHref('micromobility-safety'))
    for (const slug of TOOLKIT_DOCUMENT_SLUGS) {
      const links = page.locator(`main a[href="/documents/${slug}/"]`)
      await expect(links, slug).toHaveCount(1)
      expect(getDocBySlug(slug), slug).toBeDefined()
    }
  })
})
