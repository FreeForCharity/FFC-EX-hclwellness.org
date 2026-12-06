import { TOOLKIT_NAV_ID } from '@/components/MicromobilityToolkit/ids'
import type { ToolkitSection } from './types'
import { evidenceAndMore } from './evidence'
import { gettingStarted } from './getting-started'
import { paSchoolRegulations } from './pa-school-regulations'
import { safeRoutesToSchool } from './safe-routes'
import { micromobilitySafety } from './safety'
import { trainingAndEducation } from './training'

export type {
  ToolkitBlock,
  ToolkitGroup,
  ToolkitResource,
  ToolkitResourceKind,
  ToolkitSection,
  ToolkitSubsection,
  ToolkitText,
} from './types'

/**
 * Slug of the old standalone toolkit page. Its route
 * (`src/app/micromobility-information-and-resources/`) now only links to the
 * toolkit on the homepage, so old links keep working without the old content.
 */
export const TOOLKIT_SLUG = 'micromobility-information-and-resources'

/** The toolkit cover, on the homepage. */
export const TOOLKIT_HOME_HREF = `/#${TOOLKIT_NAV_ID}`

/** A toolkit section's own page. */
export const toolkitSectionHref = (sectionId: string): string => `/${sectionId}/`

/**
 * Every piece of toolkit copy outside the sections themselves: page heading,
 * introduction and the labels around the section list (draft wording, pending
 * HCL's review). Edit the words here; the components only lay them out.
 */
export const TOOLKIT_PAGE = {
  /** Small label above the page heading. */
  eyebrow: 'Healthy Community Lifespaces',
  title: 'Micromobility & Safety Toolkit',
  intro:
    'Practical guidance and trusted resources for Pennsylvania school administrators, wellness teams and community partners working on safe walking, biking and micromobility. Choose a section below to get started.',
  /** Heading of the toolkit cover on the homepage. */
  sectionListHeading: 'Toolkit sections',
  /** Link at the top and end of every section page, back to the toolkit cover. */
  backToSectionsLabel: 'Back to toolkit sections',
} as const

/**
 * Toolkit sections in button order. Each section is its own file in this
 * folder and has its own page at `/<id>/` (`src/app/<id>/page.tsx`); import it
 * here and add it to the list (and give it a panel in ToolkitCover).
 */
export const TOOLKIT_SECTIONS: readonly ToolkitSection[] = [
  gettingStarted,
  safeRoutesToSchool,
  micromobilitySafety,
  paSchoolRegulations,
  trainingAndEducation,
  evidenceAndMore,
]

/**
 * Homepage anchors from before each section had its own page (for example the
 * shared link /#evidence-and-more), mapped to that section's page. The homepage
 * sends a visitor who arrives with one of these to the page.
 */
export const LEGACY_TOOLKIT_ANCHORS: Readonly<Record<string, string>> = Object.fromEntries(
  TOOLKIT_SECTIONS.flatMap((section) => [
    [section.id, toolkitSectionHref(section.id)],
    [`${section.id}-heading`, toolkitSectionHref(section.id)],
  ])
)

/**
 * The section page for a homepage fragment (the part after `#`) that was one of
 * those anchors, or undefined for any other fragment. Only the map's own keys
 * count, so a fragment such as `constructor` matches nothing.
 */
export function legacyToolkitAnchorTarget(fragment: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(LEGACY_TOOLKIT_ANCHORS, fragment)
    ? LEGACY_TOOLKIT_ANCHORS[fragment]
    : undefined
}

/**
 * Documents Library slugs the toolkit links to (today, the three sample
 * policies under Micromobility Safety), so each appears once, in its section.
 */
export const TOOLKIT_DOCUMENT_SLUGS: readonly string[] = TOOLKIT_SECTIONS.flatMap((section) => [
  ...(section.subsections ?? []).flatMap((sub) =>
    sub.blocks.flatMap((block) => (block.type === 'resources' ? block.resources : []))
  ),
  ...(section.groups ?? []).flatMap((group) => group.resources),
])
  .filter((resource) => resource.kind === 'document')
  .map((resource) => resource.href.split(/[?#]/)[0].replace(/^\/documents\/|\/$/g, ''))
