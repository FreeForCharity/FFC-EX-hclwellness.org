import fs from 'fs'
import path from 'path'
import {
  TOOLKIT_DOCUMENT_SLUGS,
  TOOLKIT_SECTIONS,
  toolkitSectionHref,
} from '../../src/data/micromobility-toolkit'
import { BRINGING_SRTS_PAGE } from '../../src/data/micromobility-toolkit/bringing-srts-to-life'
import type {
  ToolkitResource,
  ToolkitResourceKind,
  ToolkitSection,
  ToolkitText,
} from '../../src/data/micromobility-toolkit'
import { getPages, getPosts } from '../../src/lib/content'
import { ALL_DOCUMENTS } from '../../src/data/documents'
import {
  TOOLKIT_FIXED_IDS,
  noteIdFor,
  sectionIds,
} from '../../src/components/MicromobilityToolkit/ids'

/**
 * Guardrails for the toolkit's section data. Whoever adds a resource later
 * gets a failing test instead of a broken or untidy link on the live site.
 */

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/
// Ids already used on the toolkit page.
// Ids on the toolkit page outside the toolkit itself: the layout's skip-link
// target and the "Documents on this page" panel.
const PAGE_IDS = ['main-content', 'documents-on-this-page']
const PRIVATE_HOSTS = /(^|\.)(docs|drive)\.google\.com$|(^|\.)googleusercontent\.com$/
// Only these six public viewers were checked signed out for the training page.
// Match both the resource and exact URL. Other files, edit links and redirects stay blocked.
const PUBLIC_TRAINING_VIEWERS = new Map([
  [
    'Safe Routes Philly bicycle safety activity book',
    'https://drive.google.com/file/d/1QMLVk_XqQM7z0v6omQVNsP5awk8zHXi3/view',
  ],
  [
    'Los Angeles traffic safety coloring pages',
    'https://drive.google.com/drive/folders/1hUWMPHxc1x8wkIojMWjZMs6QSdvM8DvR',
  ],
  [
    'Design Your Dream Bike Helmet',
    'https://drive.google.com/file/d/1b2tkarMmIn0Zl-Ls8Nn31H7e2-OaubTR/view?usp=drive_link',
  ],
  [
    'Balance bike coloring page (PNG)',
    'https://drive.google.com/file/d/12SgAMz5VQ6XTyAXEZYSts6_VMlx7yV1U/view?usp=drive_link',
  ],
  [
    'Draw your balance bike trip (Photoshop file)',
    'https://drive.google.com/file/d/1DDwim8LZNAV7lQ1d5crHQvlaSzSeuytf/view?usp=drive_link',
  ],
  [
    'Balance bike bingo',
    'https://drive.google.com/file/d/1_qU0-5OX2wga5rO2KqF44-VaTBcxeYPY/view?usp=drive_link',
  ],
])
const TRACKING_PARAM = /^(utm_|fbclid$|gclid$|mc_|cmp$|_hs)/i

const withSlash = (p: string) => (p.endsWith('/') ? p : `${p}/`)

/** Every page this static site builds, as `/path/`. */
function knownRoutes(): Set<string> {
  const routes = new Set<string>()
  for (const entry of [...getPages(), ...getPosts()]) routes.add(withSlash(entry.route))
  for (const doc of ALL_DOCUMENTS) routes.add(`/documents/${doc.slug}/`)
  const appDir = path.resolve(__dirname, '..', '..', 'src', 'app')
  const walk = (dir: string, prefix: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isFile() && e.name === 'page.tsx') routes.add(withSlash(prefix || '/'))
      if (e.isDirectory() && !/^[[_.]/.test(e.name))
        walk(path.join(dir, e.name), `${prefix}/${e.name}`)
    }
  }
  walk(appDir, '')
  // Old standalone toolkit URL: only a pointer to the homepage toolkit, so toolkit
  // data must link to the toolkit itself, not through it.
  routes.delete('/micromobility-information-and-resources/')
  return routes
}

/** Returns one message per problem; an empty list means the data is clean. */
export function findProblems(sections: readonly ToolkitSection[], routes: Set<string>): string[] {
  const problems: string[] = []
  // Every id the page renders, checked together, including generated heading ids.
  const ids = new Set<string>([...PAGE_IDS, ...TOOLKIT_FIXED_IDS])
  // In-page links may target any section or the section list.
  const anchors = new Set<string>([...sections.map((s) => s.id), ...TOOLKIT_FIXED_IDS])

  /** Checks one link, wherever it appears. */
  const checkLink = (
    at: string,
    href: string,
    kind: ToolkitResourceKind | 'inline',
    trainingResource?: string
  ) => {
    const external = kind === 'external' || (kind === 'inline' && /^https?:/.test(href))
    if (external) {
      let url: URL
      try {
        url = new URL(href)
      } catch {
        problems.push(`${at}: external link is not a full URL`)
        return
      }
      if (url.protocol !== 'https:') problems.push(`${at}: external link must use https`)
      const publicViewer =
        trainingResource !== undefined && PUBLIC_TRAINING_VIEWERS.get(trainingResource) === href
      if (PRIVATE_HOSTS.test(url.hostname) && !publicViewer)
        problems.push(`${at}: links to a private document host (${url.hostname})`)
      for (const key of url.searchParams.keys())
        if (TRACKING_PARAM.test(key)) problems.push(`${at}: remove tracking parameter "${key}"`)
      return
    }
    if (kind === 'inline' && href.startsWith('#')) {
      if (!anchors.has(href.slice(1))) problems.push(`${at}: no toolkit section has id ${href}`)
      return
    }
    if (!href.startsWith('/')) problems.push(`${at}: site links must start with "/"`)
    if (kind === 'document' && !href.startsWith('/documents/'))
      problems.push(`${at}: document links must point into /documents/`)
    // Check the path only: `/a.pdf#page=2` and `/page/?x=1` are valid links.
    const pathname = href.split(/[?#]/)[0]
    const isFile = /\.[a-z0-9]+$/i.test(pathname)
    if (isFile) {
      const file = path.resolve(__dirname, '..', '..', 'public', `.${pathname}`)
      if (!fs.existsSync(file)) problems.push(`${at}: file ${pathname} is not in public/`)
    } else if (!routes.has(withSlash(pathname))) {
      problems.push(`${at}: no page is built at ${pathname}`)
    }
  }

  const checkResources = (where: string, resources: ToolkitResource[], training = false) => {
    if (resources.length === 0) problems.push(`${where}: has no resources`)
    const titles = new Set<string>()
    for (const r of resources) {
      const at = `${where}, "${r.title}"`
      if (titles.has(r.title)) problems.push(`${at}: duplicate title in this group`)
      titles.add(r.title)
      checkLink(at, r.href, r.kind, training ? r.title : undefined)
    }
  }

  const checkText = (where: string, text: ToolkitText) => {
    const parts = typeof text === 'string' ? [text] : text
    if (!parts.some((p) => (typeof p === 'string' ? p : p.text).trim()))
      problems.push(`${where}: has no text`)
    for (const p of parts) {
      if (typeof p === 'string') continue
      if (!p.text.trim()) problems.push(`${where}: a link has no text`)
      checkLink(`${where}, link "${p.text}"`, p.href, 'inline')
    }
  }

  for (const s of sections) {
    const where = `section "${s.id}"`
    if (!KEBAB.test(s.id)) problems.push(`${where}: id must be kebab-case`)
    for (const id of sectionIds(s.id)) {
      if (ids.has(id)) problems.push(`${where}: renders id "${id}", which is already in use`)
      ids.add(id)
    }
    if (!s.title.trim() || !s.summary.trim()) problems.push(`${where}: needs a title and summary`)
    if (!s.button.label.trim()) problems.push(`${where}: needs a button label`)
    const subsections = s.subsections ?? []
    const groups = s.groups ?? []
    if (subsections.length === 0 && groups.length === 0)
      problems.push(`${where}: has no subsections or groups (no empty headings ship)`)

    const headings = new Set<string>()
    for (const sub of subsections) {
      const at = `${where}, subsection "${sub.title}"`
      if (!sub.title.trim()) problems.push(`${where}: a subsection has no title`)
      if (headings.has(sub.title)) problems.push(`${at}: duplicate heading in this section`)
      headings.add(sub.title)
      if (sub.blocks.length === 0) problems.push(`${at}: has no content`)
      sub.blocks.forEach((b, i) => {
        const blockAt = `${at}, block ${i + 1}`
        if (b.type === 'paragraph') {
          if (b.lead !== undefined && !b.lead.trim())
            problems.push(`${blockAt}: paragraph lead-in is empty`)
          checkText(blockAt, b.text)
        } else if (b.type === 'note') {
          if (!b.label.trim()) problems.push(`${blockAt}: note has no label`)
          checkText(blockAt, b.text)
        } else if (b.type === 'list') {
          const itemText = (item: (typeof b.items)[number]) =>
            typeof item === 'string' ? item : `${item.lead}${item.text}`
          if (
            b.items.length === 0 ||
            b.items.some(
              (item) =>
                !itemText(item).trim() ||
                (typeof item !== 'string' && (!item.lead.trim() || !item.text.trim()))
            )
          )
            problems.push(`${blockAt}: list is empty or has an empty item`)
        } else if (b.type === 'table') {
          const { id, caption, rows, notes } = b.table
          if (!KEBAB.test(id)) problems.push(`${blockAt}: table id must be kebab-case`)
          for (const rendered of [id, ...notes.map((_, n) => noteIdFor(id, n + 1))]) {
            if (ids.has(rendered))
              problems.push(`${blockAt}: renders id "${rendered}", which is already in use`)
            ids.add(rendered)
          }
          if (!caption.trim() || rows.length === 0)
            problems.push(`${blockAt}: table needs a caption and rows`)
          for (const note of notes)
            if (note.href) checkLink(`${blockAt}, footnote "${note.key}"`, note.href, 'external')
        } else if (b.type === 'image') {
          if (!b.alt.trim() || !b.caption.trim())
            problems.push(`${blockAt}: image needs alt text and a caption`)
          if (
            !Number.isInteger(b.width) ||
            !Number.isInteger(b.height) ||
            b.width <= 0 ||
            b.height <= 0
          )
            problems.push(`${blockAt}: image needs its pixel width and height`)
          if (!b.src.startsWith('/') || !fs.existsSync(path.join(process.cwd(), 'public', b.src)))
            problems.push(`${blockAt}: image file ${b.src} is not in public/`)
        } else
          checkResources(
            blockAt,
            b.resources,
            s.id === 'training-and-education' && sub.title === 'Additional Resources'
          )
      })
    }

    for (const g of groups) {
      const at = `${where}, group "${g.title}"`
      if (headings.has(g.title)) problems.push(`${at}: duplicate heading in this section`)
      headings.add(g.title)
      checkResources(at, g.resources)
    }
  }
  return problems
}

describe('micromobility toolkit data', () => {
  it('rejects private documents, changed viewer links and misplaced exceptions', () => {
    const [title, href] = [...PUBLIC_TRAINING_VIEWERS][0]
    const check = (id: string, name: string, url: string, subsection = 'Additional Resources') =>
      findProblems(
        [
          {
            id,
            title: 'Test',
            button: { label: 'Test' },
            summary: 'Test',
            subsections: [
              {
                title: subsection,
                blocks: [
                  { type: 'resources', resources: [{ title: name, href: url, kind: 'external' }] },
                ],
              },
            ],
          },
        ],
        new Set()
      )
    const training = 'training-and-education'
    for (const errors of [
      check(training, title, 'https://drive.google.com/file/d/unknown/view'),
      check(training, title, href.replace('/view', '/edit')),
      check(training, title, href + '?copy=1'),
      check(training, 'Different resource', href),
      check('another-section', title, href),
      check(training, title, href, 'Another subsection'),
      check(training, title, 'https://docs.google.com/document/d/unknown/edit'),
    ]) {
      expect(errors).toEqual([expect.stringContaining('private document host')])
    }
  })

  it('has clean section data', () => {
    expect(findProblems(TOOLKIT_SECTIONS, knownRoutes())).toEqual([])
  })

  it('has clean data on the Bringing Safe Routes to School to Life page', () => {
    // Check the page's content with the same rules, as if it were one section.
    const asSection: ToolkitSection = {
      id: 'bringing-safe-routes-to-school-to-life',
      title: BRINGING_SRTS_PAGE.title,
      summary: BRINGING_SRTS_PAGE.intro,
      button: { label: 'Test' },
      subsections: BRINGING_SRTS_PAGE.sections,
    }
    expect(findProblems([...TOOLKIT_SECTIONS, asSection], knownRoutes())).toEqual([])
    expect(knownRoutes()).toContain(BRINGING_SRTS_PAGE.backLink.href.split('#')[0])
  })

  it('knows the routes resources usually point at', () => {
    const routes = knownRoutes()
    expect(routes).toContain('/hidden-dangers-of-e-bikes/')
    expect(routes).toContain('/documents/wilson-school-district-policy-223/')
    expect(routes).toContain('/')
    expect(routes).not.toContain('/micromobility-information-and-resources/')
  })

  it('catches rendered ids that clash, including generated heading ids', () => {
    const group = {
      title: 'Group',
      resources: [
        { title: 'Article', href: '/hidden-dangers-of-e-bikes/', kind: 'internal' as const },
      ],
    }
    const clashing: ToolkitSection[] = [
      { id: 'safe-routes', title: 'A', summary: 'A.', button: { label: 'Test' }, groups: [group] },
      {
        id: 'safe-routes-heading',
        title: 'B',
        summary: 'B.',
        button: { label: 'Test' },
        groups: [group],
      },
      {
        id: 'toolkit-sections-heading',
        title: 'C',
        summary: 'C.',
        button: { label: 'Test' },
        groups: [group],
      },
    ]
    const problems = findProblems(clashing, knownRoutes()).join('\n')
    expect(problems).toContain('section "safe-routes-heading": renders id "safe-routes-heading"')
    expect(problems).toContain(
      'section "toolkit-sections-heading": renders id "toolkit-sections-heading"'
    )
  })

  it('accepts valid site links with a query or fragment', () => {
    const fine: ToolkitSection[] = [
      {
        id: 'links',
        title: 'Links',
        summary: 'Valid links.',
        button: { label: 'Test' },
        groups: [
          {
            title: 'Group',
            resources: [
              {
                title: 'Policy PDF, page 2',
                href: '/wp-content/uploads/2026/10/wilson-school-district-policy-223.pdf#page=2',
                kind: 'internal',
              },
              {
                title: 'Policy PDF download',
                href: '/wp-content/uploads/2026/10/wilson-school-district-policy-223.pdf?download=1',
                kind: 'internal',
              },
              {
                title: 'Policy page, top',
                href: '/documents/wilson-school-district-policy-223/#top',
                kind: 'document',
              },
            ],
          },
        ],
      },
    ]
    expect(findProblems(fine, knownRoutes())).toEqual([])
  })

  it('checks guidance subsections and links inside text', () => {
    const bad: ToolkitSection[] = [
      {
        id: 'guidance',
        title: 'Guidance',
        summary: 'Subsection checks.',
        button: { label: 'Test' },
        subsections: [
          {
            title: 'Repeated',
            blocks: [
              {
                type: 'paragraph',
                text: ['See ', { text: 'a missing section', href: '#no-such-section' }, '.'],
              },
              {
                type: 'note',
                label: ' ',
                text: [
                  'Tracked ',
                  { text: 'link', href: 'https://example.org/?utm_medium=x' },
                  ' and a ',
                  { text: 'private doc', href: 'https://docs.google.com/document/d/x' },
                ],
              },
              { type: 'list', items: ['Fine', ' ', { lead: 'Lead', text: ' ' }] },
              { type: 'resources', resources: [] },
              { type: 'paragraph', lead: ' ', text: 'Body text.' },
              {
                type: 'table',
                table: {
                  id: 'guidance',
                  caption: ' ',
                  columns: ['Claim'],
                  rows: [],
                  notes: [
                    { key: 'a', citation: 'A.', href: 'https://example.org/?utm_campaign=x' },
                  ],
                },
              },
            ],
          },
          { title: 'Repeated', blocks: [] },
        ],
      },
    ]
    const problems = findProblems(bad, knownRoutes()).join('\n')
    for (const expected of [
      'no toolkit section has id #no-such-section',
      'note has no label',
      'remove tracking parameter "utm_medium"',
      'private document host',
      'list is empty or has an empty item',
      'block 4: has no resources',
      'block 5: paragraph lead-in is empty',
      'block 6: renders id "guidance", which is already in use',
      'block 6: table needs a caption and rows',
      'remove tracking parameter "utm_campaign"',
      'duplicate heading in this section',
      'subsection "Repeated": has no content',
    ])
      expect(problems).toContain(expected)
  })

  it('accepts a guidance section with valid inline links', () => {
    const fine: ToolkitSection[] = [
      {
        id: 'guidance',
        title: 'Guidance',
        summary: 'Valid guidance.',
        button: { label: 'Test' },
        intro: ['Intro.'],
        subsections: [
          {
            title: 'Getting started',
            blocks: [
              {
                type: 'paragraph',
                text: [
                  'Read the ',
                  { text: 'section list', href: '#toolkit-sections' },
                  ', the ',
                  { text: 'article', href: '/hidden-dangers-of-e-bikes/' },
                  ' and ',
                  { text: 'PennDOT', href: 'https://www.pa.gov/agencies/penndot' },
                  '.',
                ],
              },
              { type: 'list', items: ['One', 'Two'] },
              { type: 'note', label: 'Coming soon', text: 'More to come.' },
            ],
          },
        ],
      },
    ]
    expect(findProblems(fine, knownRoutes())).toEqual([])
  })

  it('catches the problems it is meant to catch', () => {
    const bad: ToolkitSection[] = [
      {
        id: 'Bad_Id',
        title: 'Bad',
        summary: 'Bad data.',
        button: { label: 'Test' },
        groups: [
          {
            title: 'Group',
            resources: [
              { title: 'Doc', href: 'https://docs.google.com/document/d/x', kind: 'external' },
              {
                title: 'Tracked',
                href: 'https://example.org/?utm_source=copilot.com',
                kind: 'external',
              },
              { title: 'Insecure', href: 'http://example.org/', kind: 'external' },
              { title: 'Missing page', href: '/no-such-page/', kind: 'internal' },
              { title: 'Wrong kind', href: '/about-us/', kind: 'document' },
              { title: 'Missing page', href: '/team/', kind: 'internal' },
            ],
          },
          { title: 'Empty', resources: [] },
        ],
      },
      {
        id: 'toolkit-sections',
        title: 'Clash',
        summary: 'Clash.',
        button: { label: 'Test' },
        groups: [],
      },
    ]
    const problems = findProblems(bad, knownRoutes()).join('\n')
    for (const expected of [
      'kebab-case',
      'private document host',
      'tracking parameter "utm_source"',
      'must use https',
      'no page is built at /no-such-page/',
      'must point into /documents/',
      'duplicate title',
      'has no resources',
      'already in use',
      'has no subsections or groups',
    ])
      expect(problems).toContain(expected)
  })
})

describe('section pages', () => {
  it('each registered section has its own page, built from its data', () => {
    for (const section of TOOLKIT_SECTIONS) {
      const page = path.resolve(__dirname, '..', '..', 'src', 'app', section.id, 'page.tsx')
      expect(fs.existsSync(page)).toBe(true)
      expect(fs.readFileSync(page, 'utf8')).toMatch(/<ToolkitSectionPage section=\{SECTION\} \/>/)
      expect(toolkitSectionHref(section.id)).toBe(`/${section.id}/`)
    }
  })

  it('include PA School Regulations, between Micromobility Safety and the training section', () => {
    expect(TOOLKIT_SECTIONS.map((s) => s.id)).toEqual([
      'getting-started',
      'safe-routes-to-school',
      'micromobility-safety',
      'pa-school-regulations',
      'training-and-education',
      'evidence-and-more',
    ])
  })
})

describe('documents the toolkit links', () => {
  it('are exactly the three sample policies, each linking back to its section page', () => {
    expect([...TOOLKIT_DOCUMENT_SLUGS].sort()).toEqual([
      'draft-model-k12-micromobility-policy',
      'powered-personal-transportation-devices',
      'wilson-school-district-policy-223',
    ])
    for (const slug of TOOLKIT_DOCUMENT_SLUGS)
      expect(ALL_DOCUMENTS.find((doc) => doc.slug === slug)?.sourceRoute).toBe(
        toolkitSectionHref('micromobility-safety')
      )
  })
})
