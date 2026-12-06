import fs from 'node:fs'
import path from 'node:path'

/**
 * The images HCL supplied for the site live in public/hcl-images/. Every file
 * there is used by a page, and every page reference to the folder has its file,
 * so the build never ships a missing image or an unused one.
 */
const DIR = path.join(process.cwd(), 'public', 'hcl-images')
const SOURCES = [
  'src/data/content/content.json',
  'src/app/home-page/ToolkitCover.tsx',
  'src/app/home-page/index.tsx',
]

const referenced = new Set(
  SOURCES.flatMap((file) =>
    [
      ...fs
        .readFileSync(path.join(process.cwd(), file), 'utf8')
        .matchAll(/\/hcl-images\/([\w.-]+)/g),
    ].map((m) => m[1])
  )
)

describe('HCL-supplied images', () => {
  it('are the five files the pages use', () => {
    expect([...referenced].sort()).toEqual([
      'collaboration-eastern-washington-university.png',
      'collaboration-hearts-of-humanity.png',
      'collaboration-misericordia-university.png',
      'dion-marianne-alex.jpeg',
      'toolkit-cover.png',
    ])
  })

  it('are all on disk, with nothing unused beside them', () => {
    expect(fs.readdirSync(DIR).sort()).toEqual([...referenced].sort())
  })
})
