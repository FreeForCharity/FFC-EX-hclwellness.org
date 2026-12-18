import type { EvidenceTableData } from './evidence-table'

/**
 * Data shape for the Micromobility & Safety toolkit. Each section has its own
 * page; the homepage links to them.
 *
 * Each toolkit section lives in its own file in this folder and is listed, in
 * display order, in `index.ts`. To add, move or remove a resource, edit one
 * object in that section's file — no component changes are needed.
 */

/**
 * - `external`: another website (opens in the same tab; its domain is shown).
 * - `internal`: a page on this site, e.g. `/hidden-dangers-of-e-bikes/`.
 * - `document`: a page in the Documents Library, e.g. `/documents/<slug>/`.
 *
 * Any link ending in `.pdf` is labelled "(PDF)" automatically.
 */
export type ToolkitResourceKind = 'external' | 'internal' | 'document'

export type ToolkitResource = {
  title: string
  href: string
  description?: string
  kind: ToolkitResourceKind
}

export type ToolkitGroup = {
  title: string
  resources: ToolkitResource[]
}

/**
 * Text that may contain links. A plain string, or a list of parts where each
 * part is plain text or a link: `['See the ', { text: 'Safe Routes section', href: '#safe-routes-to-school' }, '.']`.
 * Link `href`s follow the resource rules: `https://…` (external), `/path/`
 * (this site) or `#section-id` (another toolkit section; links to its page).
 */
export type ToolkitText = string | Array<string | { text: string; href: string }>

/** One block of a subsection, rendered in the order given. */
export type ToolkitBlock =
  /** A paragraph. It may start with a bold lead-in, like a list item: `{ lead: 'Be Pro-active', text: 'Policies…' }`. */
  | { type: 'paragraph'; lead?: string; text: ToolkitText }
  /** Bulleted list. An item may start with a bold lead-in: `{ lead: 'School Events', text: 'Planning…' }`. */
  | { type: 'list'; items: Array<string | { lead: string; text: string }> }
  /** A highlighted note with a short label, e.g. "Coming soon". */
  | { type: 'note'; label: string; text: ToolkitText }
  | { type: 'resources'; title?: string; resources: ToolkitResource[] }
  /** An evidence table with optional footnotes; see `evidence-table.ts`. */
  | { type: 'table'; table: EvidenceTableData }
  /**
   * An image file shown whole, at its own aspect ratio, with a caption and a
   * link to the file itself. `width` and `height` are the file's pixel size.
   */
  | { type: 'image'; src: string; width: number; height: number; alt: string; caption: string }

/** Guidance under its own heading, for sections that are more than a list of links. */
export type ToolkitSubsection = {
  title: string
  blocks: ToolkitBlock[]
  /** Shown as a green callout so it stands out; heading and wording unchanged. */
  callout?: boolean
}

export type ToolkitSection = {
  /** Kebab-case page slug, e.g. `safe-routes-to-school` → `/safe-routes-to-school/`. */
  id: string
  title: string
  /**
   * The label printed on the student's toolkit cover for this topic, with any
   * smaller second line printed under it: the name of its cover panel.
   */
  button: { label: string; detail?: string }
  /**
   * The student's original Google Doc for this topic, linked from her cover
   * until 5 Dec 2026 and now from the top of the section's page.
   */
  googleDoc?: string
  /** One sentence describing the section (its page's meta description). */
  summary: string
  /** Optional paragraphs shown under the section heading. */
  intro?: string[]
  /** Guidance subsections (h2 on the section's page), shown before any link groups. */
  subsections?: ToolkitSubsection[]
  /** Link groups (h2 on the section's page). A section needs subsections, groups, or both. */
  groups?: ToolkitGroup[]
}
