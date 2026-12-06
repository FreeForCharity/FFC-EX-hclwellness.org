import React from 'react'
import { render, screen, within } from '@testing-library/react'
import EvidencePage from '../../src/app/evidence-and-more/page'
import { helmetEvidence } from '../../src/data/micromobility-toolkit/helmet-evidence'
import { escooterFacts } from '../../src/data/micromobility-toolkit/escooter-facts'
import { HCL_HELMET_CHART } from '../../tests/fixtures/hcl-helmet-chart'

const evidence = () => screen.getByRole('article')

describe("HCL's youth helmet chart (not published)", () => {
  it('is not shown on Evidence and More: no image, heading, caption or link to it', () => {
    render(<EvidencePage />)
    const page = evidence()
    expect(page.querySelector(`img[src="${HCL_HELMET_CHART.src}"]`)).toBeNull()
    expect(page.querySelector(`a[href="${HCL_HELMET_CHART.src}"]`)).toBeNull()
    expect(within(page).queryByRole('heading', { name: HCL_HELMET_CHART.heading })).toBeNull()
    expect(page).not.toHaveTextContent('Chart: Healthy Community Lifespaces.')
  })

  it('leaves the green helmet table, then Health equity, and the e-scooter table in place', () => {
    render(<EvidencePage />)
    const titles = within(evidence())
      .getAllByRole('heading', { level: 2 })
      .map((h) => h.textContent)
    expect(titles.indexOf('Health equity')).toBe(
      titles.indexOf('Youth helmet use and micromobility safety') + 1
    )
    const helmet = within(evidence()).getByRole('table', { name: helmetEvidence.caption })
    const facts = within(evidence()).getByRole('table', { name: escooterFacts.caption })
    expect(within(helmet).getAllByRole('row')).toHaveLength(helmetEvidence.rows.length + 1)
    expect(within(facts).getAllByRole('row')).toHaveLength(escooterFacts.rows.length + 1)
  })
})
