import React from 'react'
import { render, screen, within } from '@testing-library/react'
import EvidencePage from '../../src/app/evidence-and-more/page'
import { TOOLKIT_SECTIONS } from '../../src/data/micromobility-toolkit'
import { HEALTH_EQUITY } from '../../tests/fixtures/health-equity-callout'

const evidence = () => screen.getByRole('article')

describe('Health equity on Evidence and More', () => {
  it('stands out as a green callout, with its heading, wording and link unchanged', () => {
    render(<EvidencePage />)
    const heading = within(evidence()).getByRole('heading', {
      level: 2,
      name: HEALTH_EQUITY.heading,
    })
    const box = heading.parentElement!
    expect(box).toHaveAttribute('data-callout')
    for (const style of ['border-l-4', 'border-green-700', 'bg-green-50']) {
      expect(box).toHaveClass(style)
    }
    const link = within(box).getByRole('link', { name: new RegExp(`^${HEALTH_EQUITY.linkText}`) })
    expect(link).toHaveAttribute('href', HEALTH_EQUITY.href)
    expect(box).toHaveTextContent(HEALTH_EQUITY.description)
    expect(within(box).getAllByRole('link')).toHaveLength(1)
  })

  it('is the only callout in the toolkit', () => {
    const callouts = TOOLKIT_SECTIONS.flatMap((s) => s.subsections ?? []).filter((s) => s.callout)
    expect(callouts.map((s) => s.title)).toEqual([HEALTH_EQUITY.heading])
  })
})
