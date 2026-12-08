/**
 * The toolkit cover's six panels, in the cover's reading order: the label
 * printed on each, the section page it opens, and the student's original
 * Google Doc for it (linked from that section page since 5 Dec 2026). The URLs
 * are written out in full so the tests catch any change to them.
 */
export const TOOLKIT_COVER_LINKS = [
  {
    label: 'Micromobility Safety Guidance',
    page: '/micromobility-safety/',
    href: 'https://docs.google.com/document/d/18xd1CjaBoGZZq-_HSsgTvs4T0n9wh-1KdIbcz23igwM/edit?usp=sharing',
  },
  {
    label: 'PA School Regulations',
    page: '/pa-school-regulations/',
    href: 'https://docs.google.com/document/d/10dJa7EaJ45655b7_1NapkTPmIqQ25CWyZa3gqKmdk_U/edit?usp=sharing',
  },
  {
    label: 'Safety Education & Training',
    page: '/training-and-education/',
    href: 'https://docs.google.com/document/d/1Lzc40ZlQthN7qpZjCr2rAo7XUeTsEcXcNPEUAq5BOPs/edit?usp=sharing',
  },
  {
    label: 'Safe Routes (Schools/Communities)',
    page: '/safe-routes-to-school/',
    href: 'https://docs.google.com/document/d/1-_we0TgjF8SJTgBNZdwveGaeA98cQPQx09mG7EWnddQ/edit?usp=sharing',
  },
  {
    label: 'Getting Started (How Schools & Communities can get Involved)',
    page: '/getting-started/',
    href: 'https://docs.google.com/document/d/10B7_LoX3JBkoaNXFXIFdZ4chvxRsl5pxrACpI7Vk_CM/edit?usp=sharing',
  },
  {
    label: 'Evidence, Articles & More',
    page: '/evidence-and-more/',
    href: 'https://docs.google.com/document/d/1Tj7PuoZFdoLmJbTHsdw8tpf5L0etxwDhhvvlJxivQfg/edit?usp=sharing',
  },
] as const

/** The name of a section page's link to its Google Doc: the cover's old link name. */
export const googleDocLinkName = (label: string) => `${label} (Google Doc)`

/** The homepage's heading outline: h1, then each h2 in page order. */
export const HOME_H1 = 'Safe Routes to School & Micromobility Safety Toolkit'
export const HOME_H2_AFTER_TOOLKIT = [
  'Why This Project Matters',
  'We Need Your Feedback',
  'Acknowledgments',
  'Pennsylvania State Vegetable Contest & Community Innovation',
  'Ruby Bridges Walk to School Day StoryWalk®',
  'Join the Conversation',
] as const

export const CONTEST_FEATURE_H2 = 'Pennsylvania State Vegetable Contest & Community Innovation'
export const RUBY_H2 = 'Ruby Bridges Walk to School Day StoryWalk®'

/**
 * The toolkit sections in their data order (the order of the green buttons
 * the homepage showed until 5 Dec 2026): the student's cover label and each
 * section's page.
 */
export const TOOLKIT_SECTION_BUTTONS = [
  {
    name: 'Getting Started (How Schools & Communities can get Involved)',
    href: '/getting-started/',
  },
  { name: 'Safe Routes (Schools/Communities)', href: '/safe-routes-to-school/' },
  { name: 'Micromobility Safety Guidance', href: '/micromobility-safety/' },
  { name: 'PA School Regulations', href: '/pa-school-regulations/' },
  { name: 'Safety Education & Training', href: '/training-and-education/' },
  { name: 'Evidence, Articles & More', href: '/evidence-and-more/' },
] as const

/** The children's photo at the top of the current public homepage, shown whole across the page. */
export const TOP_PHOTO = { src: '/wp-content/uploads/2026/04/image.jpeg', width: 780, height: 351 }

/** HCL's words on the top photo, and the sentence right below it (5 Dec 2026). */
export const TOP_PHOTO_TAGLINE = 'Safe streets, healthy eating, and thriving communities.'
export const HCL_INTRO =
  'Healthy Community Lifespaces partners with students, schools, and communities to promote active transportation, healthy eating, gardens, and wellness initiatives that help people of all ages live healthier lives.'

export const FEEDBACK_HREF = 'mailto:healthycommunitylifespaces@gmail.com'
export const CONTEST_HREF = '/contest/'
export const TOOLKIT_HOME_HREF = '/#toolkit-sections'

/** Review notes that must never render on the page. */
export const INTERNAL_NOTE = /Preview ·|Not live|dedicated feedback form|Marianne/
