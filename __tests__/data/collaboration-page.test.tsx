import React from 'react'
import { render, screen, within } from '@testing-library/react'
import SiteContent from '@/components/SiteContent'
import { getPageBySlug } from '@/lib/content'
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
} from '../../tests/fixtures/collaboration-page'

const page = getPageBySlug('training')
const html = page?.html ?? ''

/** Position of `needle` in the page HTML; fails the test if it is missing or repeated. */
const at = (needle: string) => {
  const first = html.indexOf(needle)
  expect(first).toBeGreaterThan(-1)
  expect(html.indexOf(needle, first + 1)).toBe(-1)
  return first
}

describe('Collaboration page', () => {
  it('gives the banner title the full banner width, centered', () => {
    const banner = html.slice(0, html.indexOf('</h2>'))
    expect(banner.match(/class="wp-block-column[ "]/g)).toHaveLength(1)
    expect(banner).toMatch(/<h2 class="[^"]*has-text-align-center[^"]*hcl-banner-title/)
  })

  it('keeps its URL and is titled Collaboration and Partnerships', () => {
    expect(page?.route).toBe(COLLABORATION_ROUTE)
    expect(page?.title).toBe(COLLABORATION_HEADING)
    render(<SiteContent html={html} />)
    expect(screen.getByRole('heading', { level: 2, name: COLLABORATION_HEADING })).toBeVisible()
    expect(html).not.toMatch(/&nbsp;Collaboration<\/h2>/)
  })

  it('puts the partners with the garden collaborators, after the health department entry: community, schools, universities, then contact', () => {
    const order = [
      at(`${COLLABORATION_HEADING}</h2>`),
      at(FIRST_EXISTING_HEADING.slice(0, 40)),
      at(HEALTH_DEPARTMENT_HEADING),
      at(`src="${SHIP_COVER_SRC}"`),
      at(PARTNER_IMAGES.heartsOfHumanity.src),
      at(`>${GARDENS_HEADING}</h3>`),
      ...GARDENS.map((g) => at(`href="${g.href}"`)),
      at(`>${SCHOOL_DISTRICTS_HEADING}</h3>`),
      at(`>${SCHOOLS_INTRO}</p>`),
      ...SCHOOLS.map((s) => at(`<li>${s}</li>`)),
      at(`>${UNIVERSITIES_LINE}</h3>`),
      at(PARTNER_IMAGES.easternWashington.src),
      at(PARTNER_IMAGES.misericordia.src),
      at('contact us to join in the collaboration'),
      at(`href="${CONTACT_LINK.href}"`),
    ]
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('shows community, school and university partners as three groups, each with a heading', () => {
    render(<SiteContent html={html} />)
    const groups = [...document.querySelectorAll('.hcl-partners .hcl-partner-group')].map(
      (g) => g as HTMLElement
    )
    expect(groups).toHaveLength(3)
    expect(
      groups.map((g) =>
        within(g)
          .getAllByRole('heading', { level: 3 })
          .map((h) => h.textContent)
      )
    ).toEqual([[GARDENS_HEADING], [SCHOOL_DISTRICTS_HEADING], [UNIVERSITIES_LINE]])
    // Community: Hearts Of Humanity first, then the three gardens.
    const community = within(groups[0]).getAllByRole('link')
    expect(community.map((a) => a.getAttribute('href'))).toEqual([
      PARTNER_IMAGES.heartsOfHumanity.href,
      ...GARDENS.map((g) => g.href),
    ])
    expect(community.slice(1).map((a) => a.textContent)).toEqual(GARDENS.map((g) => g.name))
    // Universities: the two logos, in HCL's order.
    expect(
      within(groups[2])
        .getAllByRole('img')
        .map((i) => i.getAttribute('src'))
    ).toEqual([PARTNER_IMAGES.easternWashington.src, PARTNER_IMAGES.misericordia.src])
    // The garden lead-in is said once, not once per garden.
    expect(html.split('HCL Collaborates to promote health at')).toHaveLength(2)
  })

  it('links the Hearts Of Humanity logo to their website, named by the logo', () => {
    render(<SiteContent html={html} />)
    const link = screen.getByRole('link', { name: PARTNER_IMAGES.heartsOfHumanity.alt })
    expect(link).toHaveAttribute('href', PARTNER_IMAGES.heartsOfHumanity.href)
    expect(html.split('hearts-of-humanity.org')).toHaveLength(2)
  })

  it('ends with one clear contact link under the contact heading', () => {
    render(<SiteContent html={html} />)
    const box = document.querySelector('.hcl-partner-contact') as HTMLElement
    expect(within(box).getByRole('heading', { level: 2 })).toHaveTextContent(CONTACT_HEADING)
    const links = within(box).getAllByRole('link')
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveAccessibleName(CONTACT_LINK.name)
    expect(links[0]).toHaveAttribute('href', CONTACT_LINK.href)
  })

  it('shows the schools as one list, word for word', () => {
    render(<SiteContent html={html} />)
    const heading = screen.getByRole('heading', { level: 3, name: SCHOOL_DISTRICTS_HEADING })
    expect(heading).toBeVisible()
    expect(screen.getByText(SCHOOLS_INTRO)).toBeVisible()
    const list = screen
      .getAllByRole('list')
      .find((ul) => within(ul).queryByText(SCHOOLS[0], { exact: true }))!
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((li) => li.textContent)
    ).toEqual([...SCHOOLS])
    expect(screen.getByText(UNIVERSITIES_LINE, { exact: true })).toBeVisible()
  })

  it('shows each partner image once, with its size and the names its artwork shows', () => {
    render(<SiteContent html={html} />)
    for (const image of Object.values(PARTNER_IMAGES)) {
      const img = screen.getByRole('img', { name: image.alt })
      expect(img).toHaveAttribute('src', image.src)
      expect(img).toHaveAttribute('width', String(image.width))
      expect(img).toHaveAttribute('height', String(image.height))
      expect(html.split(image.src)).toHaveLength(2)
    }
    expect(html.match(/Hearts Of Humanity/g)).toHaveLength(1)
  })

  it('keeps the health department entry, its links and its plan cover', () => {
    render(<SiteContent html={html} />)
    expect(screen.getByRole('heading', { name: HEALTH_DEPARTMENT_HEADING })).toBeVisible()
    expect(screen.getByRole('link', { name: SHIP_LINK.name })).toHaveAttribute(
      'href',
      SHIP_LINK.href
    )
    expect(screen.getByRole('link', { name: 'click here' })).toHaveAttribute('href', SHIP_PDF)
    expect(html).toContain(`src="${SHIP_COVER_SRC}"`)
  })

  it('keeps every other part of the page as it was', () => {
    for (const kept of [
      FIRST_EXISTING_HEADING.slice(0, 40),
      ...GARDENS.map((g) => g.name),
      ...GARDENS.map((g) => g.href),
      'contact us to join in the collaboration to promote health',
      'LINK to PA State Health Improvement Plan',
    ]) {
      expect(html).toContain(kept)
    }
  })
})
