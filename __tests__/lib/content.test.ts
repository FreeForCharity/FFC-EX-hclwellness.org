import {
  getArticles,
  getBlogIndexArticles,
  getTeenArticles,
  MOVED_TO_TEEN_BLOG_SLUGS,
  TEEN_ARTICLE_SLUGS,
} from '@/lib/content'

/**
 * Guards the Teen Health Blog curation (issue #108): every slug in the curated
 * teen list must exist as a real article, or the teen blog silently loses
 * content.
 */
describe('teen articles', () => {
  it('every curated teen slug resolves to a published article', () => {
    const articleSlugs = new Set(getArticles().map((a) => a.slug))
    for (const slug of TEEN_ARTICLE_SLUGS) {
      expect(articleSlugs).toContain(slug)
    }
  })

  it('getTeenArticles returns exactly the curated articles, newest first', () => {
    const teen = getTeenArticles()
    expect(teen.length).toBe(TEEN_ARTICLE_SLUGS.size)
    const dates = teen.map((a) => a.date || '')
    expect([...dates].sort((a, b) => b.localeCompare(a))).toEqual(dates)
  })

  it('includes the teen anxiety article', () => {
    expect(getTeenArticles().some((a) => a.title.includes('Anxiety'))).toBe(true)
  })

  it('lists the three youth-written posts HCL asked for, each once, at its own URL', () => {
    const teen = getTeenArticles()
    for (const [slug, title] of [
      ['infusing-cpr-into-our-daily-lives', /Infusing CPR/i],
      ['the-role-of-diet-in-mental-health', /The Role of Diet in Mental Health/i],
      ['17087-2', /Anxiety/i],
    ] as const) {
      const matches = teen.filter((a) => a.slug === slug)
      expect(matches).toHaveLength(1)
      expect(matches[0].title).toMatch(title)
      expect(matches[0].route).toBe(`/${slug}/`)
      // Still a normal article, so its page and URL stay as they are.
      expect(getArticles().some((a) => a.slug === slug)).toBe(true)
    }
  })
})

describe('articles moved to the Teen Health Blog (HCL, 4 Dec 2026)', () => {
  const MOVED = [
    'infusing-cpr-into-our-daily-lives',
    'the-role-of-diet-in-mental-health',
    '17087-2',
  ]

  it('are exactly the three posts HCL named, all curated for the Teen Health Blog', () => {
    expect([...MOVED_TO_TEEN_BLOG_SLUGS].sort()).toEqual([...MOVED].sort())
    for (const slug of MOVED) expect(TEEN_ARTICLE_SLUGS).toContain(slug)
  })

  it('appear once on the Teen Health Blog and not on the main blog', () => {
    const blog = getBlogIndexArticles().map((a) => a.slug)
    const teen = getTeenArticles().map((a) => a.slug)
    for (const slug of MOVED) {
      expect(teen.filter((s) => s === slug)).toHaveLength(1)
      expect(blog).not.toContain(slug)
    }
  })

  it('leave every other article on the main blog, in the same order', () => {
    const expected = getArticles().filter((a) => !MOVED.includes(a.slug))
    expect(getBlogIndexArticles()).toEqual(expected)
    // The e-bikes letter was not part of the request and stays on both blogs.
    expect(getBlogIndexArticles().some((a) => a.slug === 'hidden-dangers-of-e-bikes')).toBe(true)
  })
})
