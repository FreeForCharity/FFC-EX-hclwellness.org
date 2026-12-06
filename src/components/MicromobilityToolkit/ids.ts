/**
 * Every element id the toolkit renders. Components and the data test both use
 * these, so the test checks exactly the ids that end up on the page.
 */

/** Anchor of the section list; every "Back to toolkit sections" link targets it. */
export const TOOLKIT_NAV_ID = 'toolkit-sections'

/** Id of the heading that labels an element with the given id. */
export const headingIdFor = (id: string): string => `${id}-heading`

/** Ids rendered for the toolkit as a whole, before any section. */
export const TOOLKIT_FIXED_IDS = [TOOLKIT_NAV_ID, headingIdFor(TOOLKIT_NAV_ID)]

/** Ids one section renders: the section itself and its heading. */
export const sectionIds = (sectionId: string): string[] => [sectionId, headingIdFor(sectionId)]

/** Id of a footnote in an evidence table (`note` counts from 1). */
export const noteIdFor = (tableId: string, note: number): string => `${tableId}-note-${note}`

/** Id of the nth place (from 1) in an evidence table that cites a footnote. */
export const noteRefIdFor = (tableId: string, note: number, nth: number): string =>
  `${tableId}-note-${note}-ref-${nth}`
