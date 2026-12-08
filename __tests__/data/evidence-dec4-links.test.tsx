import React from 'react'
import { render, screen, within } from '@testing-library/react'
import EvidencePage from '../../src/app/evidence-and-more/page'
import { EVIDENCE_DEC4_LINKS as L } from '../../tests/fixtures/evidence-dec4-links'

const evidence = () => screen.getByRole('article')
const linkStartingWith = (root: HTMLElement, text: string) =>
  within(root).getByRole('link', { name: (name) => name.startsWith(text) })

describe('Evidence and More: links new in the 4 Dec Doc', () => {
  beforeEach(() => render(<EvidencePage />))

  it('lists the PubMed survey and the AANS statement in the Doc order, after Consumer Reports', () => {
    const links = within(evidence())
      .getAllByRole('link')
      .map((a) => a.getAttribute('href'))
    const cr = links.indexOf(
      'https://advocacy.consumerreports.org/our-work/?the_keywords=e-scooters'
    )
    expect(links.slice(cr + 1, cr + 4)).toEqual([
      L.pubmed.href,
      L.aans.href,
      'https://www.nhtsa.gov/book/countermeasures-that-work/bicycle-safety',
    ])
    expect(linkStartingWith(evidence(), L.pubmed.title)).toHaveAttribute('href', L.pubmed.href)
    expect(linkStartingWith(evidence(), L.aans.title)).toHaveAttribute('href', L.aans.href)
  })

  it('adds "Youth Perspective on E-Bike Safety" before the helmet evidence', () => {
    const titles = within(evidence())
      .getAllByRole('heading', { level: 2 })
      .map((h) => h.textContent)
    const i = titles.indexOf(L.youth.heading)
    expect(titles[i - 1]).toBe('National experts on e-scooters, e-bikes and children')
    expect(titles[i + 1]).toBe('Youth helmet use and micromobility safety')
    const heading = within(evidence()).getByRole('heading', { level: 2, name: L.youth.heading })
    // next/link drops the trailing slash under Jest; the e2e spec checks the built href
    const href = linkStartingWith(heading.parentElement!, L.youth.title).getAttribute('href')
    expect(href?.replace(/\/$/, '')).toBe(L.youth.href.replace(/\/$/, ''))
  })
})
