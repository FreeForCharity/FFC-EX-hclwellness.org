import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import HomePage from '@/app/home-page'
import { LEGACY_TOOLKIT_ANCHORS, legacyToolkitAnchorTarget } from '@/data/micromobility-toolkit'
import {
  BRINGING_SRTS_PAGE,
  BRINGING_SRTS_SLUG,
} from '@/data/micromobility-toolkit/bringing-srts-to-life'
import {
  GROUP_PHOTO_SRC,
  LESSON_PLAN_HREF,
  LESSON_PLAN_NAME,
  LESSON_PLAN_NOTE,
} from '../../tests/fixtures/contest-page'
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
  TOOLKIT_SECTION_BUTTONS,
  HCL_INTRO,
  TOP_PHOTO,
  TOP_PHOTO_TAGLINE,
  googleDocLinkName,
} from '../../tests/fixtures/toolkit-cover-links'
import ToolkitSectionPage from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { TOOLKIT_SECTIONS } from '@/data/micromobility-toolkit'

expect.extend(toHaveNoViolations)

const coverLinks = () =>
  within(screen.getByRole('list', { name: 'Toolkit sections' })).getAllByRole('link')
// next/link drops the trailing slash outside a Next build; the export keeps it.
const path = (a: HTMLElement) => a.getAttribute('href')?.replace(/\/$/, '')

describe('Homepage', () => {
  it('has one h1 and its h2 sections in order', () => {
    render(<HomePage />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual([
      HOME_H1,
    ])
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Toolkit sections',
      ...HOME_H2_AFTER_TOOLKIT,
    ])
  })

  it('starts with the children photo, whole, above the h1', () => {
    const { container } = render(<HomePage />)
    const first = container.querySelector('img') as HTMLImageElement
    expect(first.getAttribute('src')).toBe(TOP_PHOTO.src)
    expect(first).toHaveAttribute('width', String(TOP_PHOTO.width))
    expect(first).toHaveAttribute('height', String(TOP_PHOTO.height))
    expect(first.className).not.toMatch(/object-cover|aspect-/)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(first.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('puts the tagline on the photo as text, and the introduction right below it', () => {
    const { container } = render(<HomePage />)
    const photo = container.querySelector('img') as HTMLImageElement
    const tagline = screen.getByText(TOP_PHOTO_TAGLINE, { exact: true })
    expect(tagline.tagName).toBe('P')
    // Laid over the photo: same box, pinned to its lower edge.
    expect(tagline.parentElement).toBe(photo.parentElement)
    expect(tagline.parentElement!.className).toMatch(/\brelative\b/)
    expect(tagline.className).toMatch(/\babsolute\b.*\bbottom-0\b|\bbottom-0\b.*\babsolute\b/)
    // Full width: the photo box is not held in a narrow centered block.
    expect(photo.parentElement!.className).toMatch(/\bw-full\b/)
    expect(photo.parentElement!.className).not.toMatch(/max-w-/)
    expect(photo.parentElement!.parentElement!.tagName).toBe('SECTION')
    const intro = screen.getByText(HCL_INTRO, { exact: true })
    // Directly beneath the full-width photo: first in the column that follows it.
    expect(intro.previousElementSibling).toBeNull()
    expect(intro.parentElement!.previousElementSibling).toBe(photo.parentElement)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(intro.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('shows a short toolkit: the cover is the only route, one link per section page', () => {
    render(<HomePage />)
    const nav = screen.getByRole('navigation', { name: 'Toolkit sections' })
    // No separate green button grid: the cover's six links are all there is.
    const links = within(nav).getAllByRole('link')
    expect(links).toEqual(coverLinks())
    expect(links.map(path)).toEqual(TOOLKIT_COVER_LINKS.map((l) => l.page.replace(/\/$/, '')))
    expect(new Set(links.map(path)).size).toBe(TOOLKIT_SECTION_BUTTONS.length)
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.queryByText(/Countermeasures That Work/)).toBeNull()
  })

  it('shows the contest feature with its exact links and a button to the Contest page', () => {
    render(<HomePage />)
    const feature = screen
      .getByRole('heading', { level: 2, name: CONTEST_FEATURE_H2 })
      .closest('section') as HTMLElement
    expect(
      within(feature).getByRole('heading', { level: 3, name: 'Learning from Community Innovators' })
    ).toBeInTheDocument()
    expect(within(feature).getByRole('link', { name: LESSON_PLAN_NAME })).toHaveAttribute(
      'href',
      LESSON_PLAN_HREF
    )
    expect(feature).toHaveTextContent(LESSON_PLAN_NOTE)
    expect(
      within(feature).getByRole('link', { name: 'Community Grocer-West Phila' })
    ).toHaveAttribute(
      'href',
      'https://whyy.org/articles/community-grocer-west-philly-food-security/'
    )
    expect(
      within(feature).getByRole('link', { name: 'Dion Dawson -Chicago Drean- CNN Heroes' })
    ).toHaveAttribute(
      'href',
      'https://www.cnn.com/2026/10/16/us/dion-dawson-dions-chicago-dream-cnnheroes'
    )
    expect(
      within(feature)
        .getByRole('link', { name: 'Learn More About the Contest' })
        .getAttribute('href')
        ?.replace(/\/$/, '')
    ).toBe(CONTEST_HREF.replace(/\/$/, ''))
    expect(feature.querySelector('figcaption')).toBeNull()
    expect(feature.querySelector(`img[src="${GROUP_PHOTO_SRC}"]`)).not.toBeNull()
  })

  it('names each cover panel by its printed label and keeps its old /#<section> anchor', () => {
    render(<HomePage />)
    coverLinks().forEach((link, i) => {
      const { label, page } = TOOLKIT_COVER_LINKS[i]
      expect(link).toHaveAccessibleName(label)
      // Older /#<section-id> links still land on the panel without JavaScript.
      expect(link.closest('li')).toHaveAttribute('id', page.replace(/\//g, ''))
    })
  })

  it('wires the toolkit, feedback and contest buttons', () => {
    render(<HomePage />)
    const toolkit = screen.getAllByRole('link', { name: 'Open the Toolkit' })
    expect(toolkit.map((a) => a.getAttribute('href'))).toEqual([
      TOOLKIT_HOME_HREF,
      TOOLKIT_HOME_HREF,
    ])
    const feedback = screen.getAllByRole('link', { name: 'Provide Feedback' })
    expect(feedback.map((a) => a.getAttribute('href'))).toEqual([FEEDBACK_HREF, FEEDBACK_HREF])
    // next/link drops the trailing slash outside a Next build; the export keeps it.
    const path = (name: string) =>
      screen.getByRole('link', { name }).getAttribute('href')?.replace(/\/$/, '')
    expect(path('State Vegetable Contest')).toBe(CONTEST_HREF.replace(/\/$/, ''))
    const ruby = screen
      .getByRole('heading', { level: 2, name: RUBY_H2 })
      .closest('section') as HTMLElement
    expect(
      within(ruby)
        .getByRole('link', { name: BRINGING_SRTS_PAGE.title })
        .getAttribute('href')
        ?.replace(/\/$/, '')
    ).toBe(`/${BRINGING_SRTS_SLUG}`)
  })

  it('renders no internal review notes', () => {
    const { container } = render(<HomePage />)
    expect(container.textContent).not.toMatch(INTERNAL_NOTE)
  })

  it('has no axe violations', async () => {
    const { container } = render(<HomePage />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Older homepage toolkit links', () => {
  it('forward each section anchor, such as the shared /#evidence-and-more, to its page', () => {
    for (const { href } of TOOLKIT_SECTION_BUTTONS) {
      const id = href.replace(/\//g, '')
      expect(LEGACY_TOOLKIT_ANCHORS[id]).toBe(href)
      expect(LEGACY_TOOLKIT_ANCHORS[`${id}-heading`]).toBe(href)
    }
    expect(LEGACY_TOOLKIT_ANCHORS['toolkit-sections']).toBeUndefined()
  })

  it('leave every other fragment alone, including malformed and inherited names', () => {
    expect(legacyToolkitAnchorTarget('evidence-and-more')).toBe('/evidence-and-more/')
    for (const fragment of [
      '',
      'toolkit-sections',
      'why',
      '50%',
      'constructor',
      'toString',
      '__proto__',
    ]) {
      expect(legacyToolkitAnchorTarget(fragment)).toBeUndefined()
    }
  })
})

describe('Homepage images', () => {
  it('shows the student’s cover', () => {
    const { container } = render(<HomePage />)
    expect(container.querySelector('img[src="/hcl-images/toolkit-cover.png"]')).not.toBeNull()
  })

  it('keeps the Ruby Bridges item without the district’s Facebook screenshot', () => {
    const { container } = render(<HomePage />)
    const ruby = container.querySelector('section[aria-labelledby="ruby-bridges"]')!
    expect(ruby).not.toBeNull()
    expect(within(ruby as HTMLElement).getByRole('heading', { level: 2 })).toHaveTextContent(
      RUBY_H2
    )
    expect(ruby.querySelector('p')!.textContent!.length).toBeGreaterThan(0)
    expect(ruby.querySelector('img')).toBeNull()
  })
})

describe('The student’s original Google Docs', () => {
  it('are each linked from the top of their section’s page, not lost with the cover links', () => {
    for (const { label, page, href } of TOOLKIT_COVER_LINKS) {
      const section = TOOLKIT_SECTIONS.find((s) => `/${s.id}/` === page)!
      const { unmount } = render(<ToolkitSectionPage section={section} />)
      const link = screen.getByRole('link', { name: googleDocLinkName(label) })
      expect(link).toHaveAttribute('href', href)
      // In the page header, before any of the section's own content.
      expect(link.closest('header')).not.toBeNull()
      unmount()
    }
  })

  it('appear nowhere on the homepage', () => {
    const { container } = render(<HomePage />)
    expect(container.querySelector('a[href^="https://docs.google.com/"]')).toBeNull()
  })
})
