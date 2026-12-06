import React from 'react'
import { render, screen } from '@testing-library/react'
import SiteContent from '@/components/SiteContent'
import { getPageBySlug } from '@/lib/content'
import {
  GROUP_PHOTO_ALT,
  GROUP_PHOTO_SRC,
  LESSON_PLAN_HREF,
  LESSON_PLAN_NAME,
  LESSON_PLAN_NOTE,
  REMOVED_CAPTION,
} from '../../tests/fixtures/contest-page'

describe('Contest page lesson plan link', () => {
  const html = getPageBySlug('contest')?.html ?? ''

  it('links to the exact lesson plan URL, once', () => {
    render(<SiteContent html={html} />)
    const link = screen.getByRole('link', { name: LESSON_PLAN_NAME })
    expect(link).toHaveAttribute('href', LESSON_PLAN_HREF)
    expect(
      screen.getAllByRole('link').filter((a) => a.getAttribute('href') === LESSON_PLAN_HREF)
    ).toHaveLength(1)
  })

  it('says sign-in may be required, and ties that note to the link', () => {
    render(<SiteContent html={html} />)
    expect(screen.getByRole('link', { name: LESSON_PLAN_NAME })).toHaveAccessibleDescription(
      LESSON_PLAN_NOTE
    )
  })

  it('no longer shows the preview placeholder', () => {
    expect(html).not.toContain('Lesson plan link not added')
  })
})

describe('Contest page group photo', () => {
  const html = getPageBySlug('contest')?.html ?? ''

  it('keeps the original photo and its alt text, with no caption', () => {
    const figure = html.match(
      /<figure\b[^>]*>(?:(?!<\/figure>)[\s\S])*?dion-marianne-alex\.jpeg[\s\S]*?<\/figure>/
    )?.[0]
    expect(figure).toBeDefined()
    const doc = new DOMParser().parseFromString(figure!, 'text/html')
    const img = doc.querySelector('img')
    expect(img?.getAttribute('src')).toBe(GROUP_PHOTO_SRC)
    expect(img?.getAttribute('alt')).toBe(GROUP_PHOTO_ALT)
    expect(doc.querySelector('figcaption')).toBeNull()
  })

  it('shows the names-only caption nowhere on the page', () => {
    expect(html).not.toContain(REMOVED_CAPTION)
  })
})
