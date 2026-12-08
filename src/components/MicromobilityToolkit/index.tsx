import React from 'react'
import { TOOLKIT_PAGE, type ToolkitSection } from '@/data/micromobility-toolkit'
import { TOOLKIT_NAV_ID, headingIdFor } from './ids'

/**
 * The toolkit on the homepage: its heading and the student's cover, whose six
 * panels each open a section's own page. Renders nothing until at least one
 * section is registered.
 */
export default function MicromobilityToolkit({
  sections,
  cover,
}: {
  sections: readonly ToolkitSection[]
  cover: React.ReactNode
}) {
  if (sections.length === 0) return null
  const headingId = headingIdFor(TOOLKIT_NAV_ID)

  return (
    // The site header scrolls away with the page, so the heading lands just
    // below the top of the screen and the whole cover fits beneath it.
    <nav id={TOOLKIT_NAV_ID} aria-labelledby={headingId} className="scroll-mt-4">
      <h2 id={headingId} className="text-3xl font-bold text-gray-900">
        {TOOLKIT_PAGE.sectionListHeading}
      </h2>
      <div className="mt-6">{cover}</div>
    </nav>
  )
}
