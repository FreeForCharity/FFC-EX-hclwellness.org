import fs from 'fs'
import path from 'path'
import { generateStaticParams as slugPages } from '../../src/app/[slug]/page'
import { generateStaticParams as documentPages } from '../../src/app/documents/[slug]/page'
import { DOCUMENT_GROUPS } from '../../src/data/documents'

/**
 * Every URL that was reachable from the Micromobility page before it became
 * the toolkit (FreeForCharity/FFC-EX-hclwellness.org#161) must keep working:
 * schools, other sites and bookmarks may link to any of them.
 *
 * The lists below are a fixed snapshot taken from the migrated page (content
 * entry 17563) on 2 December 2026. They are deliberately NOT read from that
 * entry at test time, so removing the old page content cannot shrink them.
 * Only remove a URL here with the maintainer's agreement, and add a redirect.
 */

const ROOT = path.resolve(__dirname, '..', '..')

/**
 * The old toolkit page's own URL. The toolkit now lives on the homepage, so this
 * URL is a small page that links there. It must keep returning a page, and the
 * old WordPress content (entry 17563) must not come back on it.
 */
const OLD_TOOLKIT_PAGE = '/micromobility-information-and-resources/'
const TOOLKIT_LINK = 'href="/#toolkit-sections"'
const OLD_CONTENT_MARKER = 'Scroll down for LINKS to National experts'

/** Pages: the Documents Library, its six micromobility documents and the two articles. */
const PAGES = [
  '/documents/',
  '/documents/low-speed-vehicle-fact-sheet/',
  '/documents/draft-model-k12-micromobility-policy/',
  '/documents/safe-kids-helmet-fit-test/',
  '/documents/ride-smart-stay-safe/',
  '/documents/powered-personal-transportation-devices/',
  '/documents/wilson-school-district-policy-223/',
  '/17671-2/',
  '/hidden-dangers-of-e-bikes/',
]

/** Files linked or embedded on the old page: the six PDFs and every image size it served. */
const FILES = [
  '/wp-content/uploads/2026/04/low_speed_fact_sheet_2021_final.pdf',
  '/wp-content/uploads/2026/05/MIcromobility-School-district-draft-policy.pdf',
  '/wp-content/uploads/2026/04/Safe-Kids-Helmet-Fit-Test-English_Spanish-2024-2.pdf',
  '/wp-content/uploads/2026/04/Ride-Smart-Stay-Safe-Your-Choices-Matter.pdf',
  '/wp-content/uploads/2026/04/Powered-Personal-Transportation-Devices-as-of-June-2024-2.pdf',
  '/wp-content/uploads/2026/10/wilson-school-district-policy-223.pdf',
  '/wp-content/uploads/2026/04/image-2.jpeg',
  '/wp-content/uploads/2026/04/image-2-400x267.jpeg',
  '/wp-content/uploads/2026/04/image-2-768x512.jpeg',
  '/wp-content/uploads/2026/05/helmet-chart-1.jpg',
  '/wp-content/uploads/2026/05/helmet-chart-1-259x300.jpeg',
  '/wp-content/uploads/2026/05/image-1.png',
  '/wp-content/uploads/2026/05/image-1-400x266.png',
  '/wp-content/uploads/2026/05/image-1-767x510.png',
]

/** The Documents Library's micromobility group, slug → PDF. */
const MICROMOBILITY_DOCUMENTS: Record<string, string> = {
  'low-speed-vehicle-fact-sheet': FILES[0],
  'draft-model-k12-micromobility-policy': FILES[1],
  'safe-kids-helmet-fit-test': FILES[2],
  'ride-smart-stay-safe': FILES[3],
  'powered-personal-transportation-devices': FILES[4],
  'wilson-school-district-policy-223': FILES[5],
}

/** Every route the static export will generate, as `/path/`. */
function generatedRoutes(): Set<string> {
  const routes = new Set<string>()
  for (const { slug } of slugPages()) routes.add(`/${slug}/`)
  for (const { slug } of documentPages()) routes.add(`/documents/${slug}/`)
  const walk = (dir: string, prefix: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isFile() && e.name === 'page.tsx') routes.add(`${prefix}/`)
      if (e.isDirectory() && !/^[[_.]/.test(e.name))
        walk(path.join(dir, e.name), `${prefix}/${e.name}`)
    }
  }
  walk(path.join(ROOT, 'src', 'app'), '')
  return routes
}

describe('legacy micromobility URLs', () => {
  const routes = generatedRoutes()

  it.each(PAGES)('%s is still generated', (page) => {
    expect(routes).toContain(page)
  })

  it(`${OLD_TOOLKIT_PAGE} is still generated`, () => {
    expect(routes).toContain(OLD_TOOLKIT_PAGE)
  })

  it.each(FILES)('%s is still in public/', (file) => {
    expect(fs.existsSync(path.join(ROOT, 'public', file))).toBe(true)
  })

  it('keeps all six micromobility documents in the Documents Library, with their PDFs', () => {
    const group = DOCUMENT_GROUPS.find((g) => g.title === 'Micromobility & Road Safety')
    expect(group).toBeDefined()
    const listed = Object.fromEntries((group?.docs ?? []).map((d) => [d.slug, d.file]))
    expect(listed).toEqual(MICROMOBILITY_DOCUMENTS)
  })
})

/**
 * The same URLs checked in the static export itself. `out/` exists only after
 * `pnpm run build`, so CI (which runs Jest before the build) skips this block;
 * run `pnpm run build && pnpm test` to include it.
 */
const OUT = path.join(ROOT, 'out')
const describeBuilt = fs.existsSync(path.join(OUT, 'index.html')) ? describe : describe.skip

describeBuilt('legacy micromobility URLs in the built site (out/)', () => {
  it.each(PAGES)('%s is exported', (page) => {
    expect(fs.existsSync(path.join(OUT, page, 'index.html'))).toBe(true)
  })

  it(`${OLD_TOOLKIT_PAGE} is exported, links to the toolkit and leaves out the old content`, () => {
    const html = fs.readFileSync(path.join(OUT, OLD_TOOLKIT_PAGE, 'index.html'), 'utf8')
    expect(html).toContain(TOOLKIT_LINK)
    expect(html).not.toContain(OLD_CONTENT_MARKER)
  })

  it.each(FILES)('%s is exported', (file) => {
    expect(fs.existsSync(path.join(OUT, file))).toBe(true)
  })

  it('lists every micromobility document on /documents/', () => {
    const html = fs.readFileSync(path.join(OUT, 'documents', 'index.html'), 'utf8')
    for (const slug of Object.keys(MICROMOBILITY_DOCUMENTS)) {
      expect(html).toContain(`/documents/${slug}`)
    }
  })
})
