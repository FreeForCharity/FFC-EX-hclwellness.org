import { test, expect, type Page } from '@playwright/test'
import { TOOLKIT_SECTIONS, toolkitSectionHref } from '@/data/micromobility-toolkit'
import {
  BRINGING_SRTS_PAGE,
  BRINGING_SRTS_SLUG,
} from '@/data/micromobility-toolkit/bringing-srts-to-life'
import { TOOLKIT_NAV_ID } from '@/components/MicromobilityToolkit/ids'
import { HOME_H1 } from './fixtures/toolkit-cover-links'

/**
 * Browser Back through the toolkit: homepage → "Open the
 * Toolkit" → Safe Routes to School → its companion page, then Back one step at
 * a time. Each Back must change both the address and what is on screen. The
 * "Open the Toolkit" jump is a plain # link, the kind of history entry the
 * Next.js router did not write; Back then changed the address but left the
 * previous page on screen.
 */

const SAFE_ROUTES = TOOLKIT_SECTIONS.find((s) => s.id === 'safe-routes-to-school')!
const SAFE_ROUTES_URL = toolkitSectionHref(SAFE_ROUTES.id)
const COMPANION_URL = `/${BRINGING_SRTS_SLUG}/`
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

async function expectOnly(page: Page, url: RegExp, h1: string) {
  await expect(page).toHaveURL(url)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('h1')).toHaveText(h1)
}

for (const { width, height } of [
  { width: 375, height: 812 },
  { width: 1280, height: 800 },
]) {
  test(`Back from the companion page steps back through Safe Routes and the toolkit (${width} px)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await expectOnly(page, /\/$/, HOME_H1)

    await page.getByRole('link', { name: 'Open the Toolkit', exact: true }).first().click()
    await expect(page).toHaveURL(new RegExp(`/#${TOOLKIT_NAV_ID}$`))

    const nav = page.locator(`#${TOOLKIT_NAV_ID}`)
    const name = [SAFE_ROUTES.button.label, SAFE_ROUTES.button.detail].filter(Boolean).join(' ')
    await nav.getByRole('link', { name, exact: true }).click()
    await expectOnly(page, new RegExp(`${escape(SAFE_ROUTES_URL)}$`), SAFE_ROUTES.title)

    await page
      .locator('main')
      .getByRole('link', { name: BRINGING_SRTS_PAGE.title, exact: true })
      .click()
    await expectOnly(page, new RegExp(`${escape(COMPANION_URL)}$`), BRINGING_SRTS_PAGE.title)

    await page.goBack()
    await expectOnly(page, new RegExp(`${escape(SAFE_ROUTES_URL)}$`), SAFE_ROUTES.title)
    await expect(
      page.locator('main').getByRole('link', { name: BRINGING_SRTS_PAGE.title, exact: true })
    ).toBeVisible()

    await page.goBack()
    await expectOnly(page, new RegExp(`/#${TOOLKIT_NAV_ID}$`), HOME_H1)
    await expect(nav.getByRole('link', { name, exact: true })).toBeVisible()

    await page.goBack()
    await expectOnly(page, /\/$/, HOME_H1)
  })
}
