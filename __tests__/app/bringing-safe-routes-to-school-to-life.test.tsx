import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Page from '../../src/app/bringing-safe-routes-to-school-to-life/page'
import { safeRoutesToSchool } from '../../src/data/micromobility-toolkit/safe-routes'

expect.extend(toHaveNoViolations)

describe('Bringing Safe Routes to School to Life page', () => {
  it('has one h1 and h2 sections in order', () => {
    render(<Page />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Bringing Safe Routes to School to Life'
    )
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Safe Routes to School (SRTS) & Safety Support',
      'Ruby Bridges Walk to School Day StoryWalk®',
      'See Results of Partnership',
    ])
  })

  it('links back to the toolkit at the top and bottom', () => {
    render(<Page />)
    const back = screen.getAllByRole('link', { name: /Back to the Micromobility & Safety Toolkit/ })
    expect(back).toHaveLength(2)
    for (const link of back)
      // The toolkit lives on the homepage; the standalone page is retired.
      // next/link drops the trailing slash outside a Next build; the export keeps it.
      expect(link.getAttribute('href')?.replace(/\/$/, '')).toBe('/safe-routes-to-school')
  })

  it('shows bold lead-ins, the reservation contact and the partnership link', () => {
    render(<Page />)
    expect(screen.getByText('School Events:').tagName).toBe('STRONG')
    expect(
      screen
        .getByRole('link', { name: 'contact Healthy Community Lifespaces' })
        .getAttribute('href')
    ).toMatch(/^\/contact-us\/?$/)
    expect(
      screen.getByRole('link', { name: 'Pottstown School District (external site)' })
    ).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/www\.facebook\.com\/PottstownSchoolDistrict\//)
    )
  })

  it('uses no images until their permission is confirmed', () => {
    const { container } = render(<Page />)
    expect(container.querySelectorAll('img')).toHaveLength(0)
  })

  it('has no axe violations', async () => {
    const { container } = render(<Page />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('is linked from the toolkit, third under For Schools in PA', () => {
    const schools = safeRoutesToSchool.groups?.find((g) => g.title === 'For Schools in PA')
    expect(schools?.resources[2]).toMatchObject({
      title: 'Bringing Safe Routes to School to Life',
      href: '/bringing-safe-routes-to-school-to-life/',
      kind: 'internal',
    })
  })
})
