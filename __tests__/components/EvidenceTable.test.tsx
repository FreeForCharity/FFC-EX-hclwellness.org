import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import EvidenceTable from '../../src/components/MicromobilityToolkit/EvidenceTable'
import type { EvidenceTableData } from '../../src/data/micromobility-toolkit/evidence-table'

expect.extend(toHaveNoViolations)

const TABLE: EvidenceTableData = {
  id: 'sample-evidence',
  caption: 'Sample evidence',
  columns: ['Claim', 'Evidence', 'Sources'],
  rows: [
    {
      header: 'First claim',
      cells: [
        'What supports the first claim.',
        [
          { text: 'Agency A', cites: ['a'] },
          { text: 'Journal B', cites: ['b'] },
        ],
      ],
    },
    {
      header: 'Second claim',
      cells: ['What supports the second claim.', [{ text: 'Agency A', cites: ['a'] }]],
    },
  ],
  notes: [
    { key: 'a', citation: 'Agency A. (2025). Fact sheet.', href: 'https://example.gov/sheet.pdf' },
    { key: 'b', citation: 'Journal B. (2024). Study.' },
  ],
}

describe('EvidenceTable', () => {
  it('is a captioned table with column and row headers', () => {
    render(<EvidenceTable table={TABLE} />)
    const table = screen.getByRole('table', { name: 'Sample evidence' })
    const columns = within(table).getAllByRole('columnheader')
    expect(columns.map((c) => c.textContent)).toEqual(['Claim', 'Evidence', 'Sources'])
    for (const c of columns) expect(c).toHaveAttribute('scope', 'col')
    const rows = within(table).getAllByRole('rowheader')
    expect(rows.map((r) => r.textContent)).toEqual(['First claim', 'Second claim'])
    for (const r of rows) expect(r).toHaveAttribute('scope', 'row')
    expect(within(table).getAllByRole('cell')).toHaveLength(4)
  })

  it('links every citation to its footnote and back', () => {
    const { container } = render(<EvidenceTable table={TABLE} />)
    const links = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
    expect(links).toHaveLength(6)
    for (const link of links)
      expect(container.querySelector(link.getAttribute('href')!)).toBeInTheDocument()

    const [firstUse, secondUse] = screen.getAllByRole('link', {
      name: `Footnote 1, ${TABLE.caption}`,
    })
    expect(firstUse.getAttribute('href')).toBe(secondUse.getAttribute('href'))
    expect(
      screen.getByRole('link', {
        name: `Back to footnote 1, ${TABLE.caption}, use 2 of 2`,
      })
    ).toHaveAttribute('href', `#${secondUse.id}`)
    expect(
      screen.getByRole('link', { name: `Back to footnote 2, ${TABLE.caption}` })
    ).toBeInTheDocument()
  })

  it('renders no duplicate ids', () => {
    const { container } = render(<EvidenceTable table={TABLE} />)
    const ids = [...container.querySelectorAll('[id]')].map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('names footnote links by table, so two tables on a page stay distinct', () => {
    render(
      <>
        <EvidenceTable table={TABLE} />
        <EvidenceTable table={{ ...TABLE, id: 'second', caption: 'Second table' }} />
      </>
    )
    const hrefs = [TABLE.caption, 'Second table'].map((caption) =>
      screen.getAllByRole('link', { name: `Footnote 1, ${caption}` })[0].getAttribute('href')
    )
    expect(new Set(hrefs).size).toBe(2)
  })

  it('links a footnote to its source only when there is one', () => {
    render(<EvidenceTable table={TABLE} />)
    expect(
      screen.getByRole('link', { name: 'Agency A. (2025). Fact sheet. (PDF) (external site)' })
    ).toHaveAttribute('href', 'https://example.gov/sheet.pdf')
    expect(screen.getByText(/Journal B\. \(2024\)/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Journal B/ })).not.toBeInTheDocument()
  })

  it('refuses data that would render a broken table', () => {
    const quiet = jest.spyOn(console, 'error').mockImplementation(() => {})
    const broken = (change: Partial<EvidenceTableData>) => () =>
      render(<EvidenceTable table={{ ...TABLE, ...change }} />)
    expect(broken({ notes: TABLE.notes.slice(0, 1) })).toThrow('no footnote "b"')
    expect(broken({ notes: [TABLE.notes[0], TABLE.notes[0]] })).toThrow('share a key')
    expect(broken({ rows: [{ header: 'Short', cells: ['Only one'] }] })).toThrow('needs 2 cells')
    quiet.mockRestore()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <h1>Toolkit</h1>
        <EvidenceTable table={TABLE} />
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
