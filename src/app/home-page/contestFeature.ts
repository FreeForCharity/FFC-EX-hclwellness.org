import { getPageBySlug } from '@/lib/content'

/** Id of the feature's heading in the Contest page's content. */
export const CONTEST_FEATURE_HEADING_ID = 'community-innovation'

/**
 * The "Pennsylvania State Vegetable Contest & Community Innovation" block, shown
 * on the homepage as HCL asked on 4 Dec 2026. It is taken from the Contest
 * page's own content (from its heading up to the next `h2`), so both pages
 * always show the same words, photo and links.
 */
export const CONTEST_FEATURE_HTML: string = (() => {
  const html = getPageBySlug('contest')?.html ?? ''
  const start = html.indexOf(`<h2 class="wp-block-heading" id="${CONTEST_FEATURE_HEADING_ID}">`)
  if (start < 0) throw new Error('Contest page: Community Innovation heading not found')
  const end = html.indexOf('<h2', start + 1)
  return html.slice(start, end < 0 ? undefined : end).trim()
})()
