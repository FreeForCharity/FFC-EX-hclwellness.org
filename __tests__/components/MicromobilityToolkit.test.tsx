import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import MicromobilityToolkit from '../../src/components/MicromobilityToolkit'
import ToolkitSectionPage from '../../src/components/MicromobilityToolkit/ToolkitSectionPage'
import {
  displayHost,
  isPdf,
  isSiteFile,
} from '../../src/components/MicromobilityToolkit/ToolkitResourceLink'
import { TOOLKIT_SECTIONS, type ToolkitSection } from '../../src/data/micromobility-toolkit'

expect.extend(toHaveNoViolations)

/** Renders each section's page, one after another. */
const renderPages = (sections: readonly ToolkitSection[]) =>
  render(
    <>
      {sections.map((section) => (
        <ToolkitSectionPage key={section.id} section={section} />
      ))}
    </>
  )

/** The page (article) whose h1 is `title`. */
const pageTitled = (title: string) =>
  screen.getByRole('heading', { level: 1, name: title }).closest('article') as HTMLElement

const SECTIONS: ToolkitSection[] = [
  {
    id: 'first-section',
    title: 'First Section',
    summary: 'What the first section covers.',
    button: { label: 'Test' },
    intro: ['An introductory paragraph.'],
    groups: [
      {
        title: 'Outside resources',
        resources: [
          {
            title: 'A state program',
            href: 'https://www.example.gov/program',
            description: 'What the program offers.',
            kind: 'external',
          },
          { title: 'A fact sheet', href: 'https://example.org/sheet.pdf', kind: 'external' },
        ],
      },
      {
        title: 'On this site',
        resources: [
          { title: 'A sample policy', href: '/documents/sample-policy/', kind: 'document' },
          { title: 'An article', href: '/hidden-dangers-of-e-bikes/', kind: 'internal' },
        ],
      },
    ],
  },
  {
    id: 'second-section',
    title: 'Second Section',
    summary: 'What the second section covers.',
    button: { label: 'Test' },
    groups: [
      {
        title: 'Guides',
        resources: [{ title: 'A guide', href: 'https://example.com/guide', kind: 'external' }],
      },
    ],
  },
]

describe('MicromobilityToolkit (homepage block)', () => {
  it('renders nothing until a section is registered', () => {
    const { container } = render(<MicromobilityToolkit sections={[]} cover={<p>Cover</p>} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('shows its heading and the cover, with no separate button per section', () => {
    render(<MicromobilityToolkit sections={SECTIONS} cover={<p>Cover</p>} />)
    const nav = screen.getByRole('navigation', { name: 'Toolkit sections' })
    expect(nav).toHaveAttribute('id', 'toolkit-sections')
    expect(within(nav).getByRole('heading', { level: 2 })).toHaveTextContent('Toolkit sections')
    expect(within(nav).getByText('Cover')).toBeInTheDocument()
    expect(within(nav).queryAllByRole('link')).toHaveLength(0)
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <h1>Home</h1>
        <MicromobilityToolkit sections={TOOLKIT_SECTIONS} cover={<p>Cover</p>} />
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('ToolkitSectionPage', () => {
  it('links the section’s Google Doc only when it has one', () => {
    renderPages([{ ...SECTIONS[0], googleDoc: 'https://docs.google.com/document/d/x/edit' }])
    expect(screen.getByRole('link', { name: 'Test (Google Doc)' })).toHaveAttribute(
      'href',
      'https://docs.google.com/document/d/x/edit'
    )
  })

  it('shows no Google Doc link for a section without one', () => {
    renderPages(SECTIONS.slice(1))
    expect(screen.queryByRole('link', { name: /Google Doc/ })).toBeNull()
  })

  it('gives the page an h1 and each group an h2', () => {
    renderPages(SECTIONS)
    const first = pageTitled('First Section')
    expect(within(first).getByText('An introductory paragraph.')).toBeInTheDocument()
    expect(
      within(first)
        .getAllByRole('heading', { level: 2 })
        .map((h) => h.textContent)
    ).toEqual(['Outside resources', 'On this site'])
    expect(pageTitled('Second Section')).toBeInTheDocument()
  })

  it('links back to the toolkit cover at the top and the end', () => {
    renderPages(SECTIONS.slice(0, 1))
    const backLinks = screen.getAllByRole('link', { name: /Back to toolkit sections/ })
    expect(backLinks).toHaveLength(2)
    for (const link of backLinks) expect(link).toHaveAttribute('href', '/#toolkit-sections')
  })

  it('names external links, PDFs and site links clearly', () => {
    renderPages(SECTIONS)
    const external = screen.getByRole('link', { name: 'A state program (external site)' })
    expect(external).toHaveAttribute('href', 'https://www.example.gov/program')
    expect(external).not.toHaveAttribute('target')
    expect(screen.getByText('example.gov')).toBeInTheDocument()
    expect(screen.getByText('What the program offers.')).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'A fact sheet (PDF) (external site)' })
    ).toBeInTheDocument()
    // next/link normalises the trailing slash; the static export adds it back.
    expect(screen.getByRole('link', { name: 'A sample policy' }).getAttribute('href')).toMatch(
      /^\/documents\/sample-policy\/?$/
    )
    expect(screen.getByRole('link', { name: 'An article' }).getAttribute('href')).toMatch(
      /^\/hidden-dangers-of-e-bikes\/?$/
    )
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <main>
        <ToolkitSectionPage section={SECTIONS[0]} />
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('guidance subsections', () => {
  const GUIDANCE: ToolkitSection[] = [
    {
      id: 'guidance',
      title: 'Guidance',
      summary: 'Guidance summary.',
      button: { label: 'Test' },
      intro: ['Opening paragraph.'],
      subsections: [
        {
          title: 'Early grades',
          blocks: [
            { type: 'paragraph', text: 'Students benefit from learning:' },
            { type: 'list', items: ['Pedestrian safety', 'Helmet use'] },
            {
              type: 'paragraph',
              text: [
                'See ',
                { text: 'PennDOT', href: 'https://www.pa.gov/agencies/penndot' },
                ', the ',
                { text: 'section list', href: '#toolkit-sections' },
                ' and ',
                { text: 'an article', href: '/hidden-dangers-of-e-bikes/' },
                '.',
              ],
            },
          ],
        },
        {
          title: 'More resources',
          blocks: [
            { type: 'paragraph', lead: 'Be ready', text: 'Plan ahead with local partners.' },
            { type: 'note', label: 'Coming soon', text: 'Courses will be added.' },
            {
              type: 'resources',
              resources: [
                { title: 'A guide', href: 'https://example.com/guide', kind: 'external' },
              ],
            },
            {
              type: 'table',
              table: {
                id: 'claims',
                caption: 'Claims',
                columns: ['Claim', 'Evidence'],
                rows: [{ header: 'A claim', cells: ['Its evidence'] }],
                notes: [],
              },
            },
          ],
        },
      ],
    },
  ]

  it('renders each subsection as an h2 with its blocks in order', () => {
    renderPages(GUIDANCE)
    const region = pageTitled('Guidance')
    expect(
      within(region)
        .getAllByRole('heading', { level: 2 })
        .map((h) => h.textContent)
    ).toEqual(['Early grades', 'More resources'])
    expect(within(region).getByText('Opening paragraph.')).toBeInTheDocument()
    const items = within(region)
      .getAllByRole('listitem')
      .map((li) => li.textContent)
    expect(items.slice(0, 2)).toEqual(['Pedestrian safety', 'Helmet use'])
    expect(within(region).getByRole('table', { name: 'Claims' })).toBeInTheDocument()
  })

  it('starts a paragraph with its bold lead-in', () => {
    renderPages(GUIDANCE)
    const paragraph = screen.getByText(/Plan ahead with local partners\./)
    expect(paragraph.tagName).toBe('P')
    expect(paragraph).toHaveTextContent('Be ready: Plan ahead with local partners.')
    expect(within(paragraph).getByText('Be ready:').tagName).toBe('STRONG')
  })

  it('labels notes in text, not only with color', () => {
    renderPages(GUIDANCE)
    const note = screen.getByText(/Courses will be added\./).closest('p')!
    expect(note).toHaveTextContent('Coming soon: Courses will be added.')
  })

  it('renders links inside text by kind', () => {
    renderPages(GUIDANCE)
    expect(screen.getByRole('link', { name: 'PennDOT (external site)' })).toHaveAttribute(
      'href',
      'https://www.pa.gov/agencies/penndot'
    )
    expect(screen.getByRole('link', { name: 'section list' })).toHaveAttribute(
      'href',
      '/#toolkit-sections'
    )
    expect(screen.getByRole('link', { name: 'an article' }).getAttribute('href')).toMatch(
      /^\/hidden-dangers-of-e-bikes\/?$/
    )
    expect(screen.getByRole('link', { name: 'A guide (external site)' })).toBeInTheDocument()
  })

  it('labels PDFs inside text, external or on this site', () => {
    const pdfs: ToolkitSection[] = [
      {
        id: 'pdfs',
        title: 'PDFs',
        summary: 'Inline PDF links.',
        button: { label: 'Test' },
        subsections: [
          {
            title: 'Manuals',
            blocks: [
              {
                type: 'paragraph',
                text: [
                  { text: 'State manual', href: 'https://www.pa.gov/manual.pdf' },
                  ' and ',
                  { text: 'local policy', href: '/wp-content/uploads/2026/10/policy.pdf#page=2' },
                ],
              },
            ],
          },
        ],
      },
    ]
    renderPages(pdfs)
    expect(
      screen.getByRole('link', { name: 'State manual (PDF) (external site)' })
    ).toHaveAttribute('href', 'https://www.pa.gov/manual.pdf')
    expect(screen.getByRole('link', { name: 'local policy (PDF)' })).toBeInTheDocument()
  })

  it('has no axe violations with guidance content', async () => {
    const { container } = render(
      <main>
        <ToolkitSectionPage section={GUIDANCE[0]} />
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each(TOOLKIT_SECTIONS.map((section) => [section.id, section] as const))(
    'renders the real %s page with no axe violations',
    async (_id, section) => {
      const { container } = render(
        <main>
          <ToolkitSectionPage section={section} />
        </main>
      )
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      expect(await axe(container)).toHaveNoViolations()
    }
  )

  it('renders the sustainability chart link on the Evidence page', () => {
    renderPages(TOOLKIT_SECTIONS.filter((section) => section.id === 'evidence-and-more'))
    expect(
      screen.getByRole('link', { name: 'View the original sustainability chart' })
    ).toHaveAttribute('href', '/wp-content/uploads/2026/05/image-1.png')
  })
})

describe('ToolkitResourceLink helpers', () => {
  it('detects PDFs by extension, ignoring query and hash', () => {
    expect(isPdf('/wp-content/uploads/a.pdf')).toBe(true)
    expect(isPdf('https://x.org/A.PDF?download=1')).toBe(true)
    expect(isPdf('https://x.org/pdf-guide')).toBe(false)
  })

  it('tells files on this site from pages and external links', () => {
    expect(isSiteFile('/wp-content/uploads/chart.png')).toBe(true)
    expect(isSiteFile('/wp-content/uploads/a.pdf#page=2')).toBe(true)
    expect(isSiteFile('/about-us/')).toBe(false)
    expect(isSiteFile('/about-us/?ref=a.png')).toBe(false)
    expect(isSiteFile('https://x.org/a.png')).toBe(false)
  })

  it('shows the bare domain of an external link', () => {
    expect(displayHost('https://www.pa.gov/agencies/penndot')).toBe('pa.gov')
    expect(displayHost('not a url')).toBe('')
  })
})
