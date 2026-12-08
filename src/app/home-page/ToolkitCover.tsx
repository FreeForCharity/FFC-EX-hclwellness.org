import React from 'react'
import Link from 'next/link'
import { toolkitSectionHref, type ToolkitSection } from '@/data/micromobility-toolkit'
import { assetPath } from '@/lib/assetPath'

// PNG export of the student's Canva cover, as HCL supplied it.
const COVER_IMAGE = '/hcl-images/toolkit-cover.png'
const COVER_WIDTH = 2304
const COVER_HEIGHT = 1728
const COVER_ALT =
  'Student-designed cover: Micromobility Safety Toolkit. The Importance of Micromobility Safety and Education for All of Pennsylvania. Six illustrated panels, each a link below.'

// Panel edges as a percentage of the cover image: three columns, two rows.
const COLUMNS = [
  [6.8, 36.0],
  [36.0, 65.0],
  [65.0, 94.4],
] as const
const ROWS = [
  [26.5, 54.6],
  [57.6, 85.6],
] as const

/** Where each section's panel sits on the cover, in the cover's reading order. */
const PANELS = [
  { sectionId: 'micromobility-safety', col: 0, row: 0 },
  { sectionId: 'pa-school-regulations', col: 1, row: 0 },
  { sectionId: 'training-and-education', col: 2, row: 0 },
  { sectionId: 'safe-routes-to-school', col: 0, row: 1 },
  { sectionId: 'getting-started', col: 1, row: 1 },
  { sectionId: 'evidence-and-more', col: 2, row: 1 },
] as const

/** The words printed on a section's panel. */
const panelLabel = ({ button }: ToolkitSection) =>
  button.detail ? `${button.label} ${button.detail}` : button.label

/**
 * The student's toolkit cover with its six panels as links, each opening that
 * section's page (where its original Google Doc is linked). From 768 px each
 * link covers its panel, so the artwork stays as she made it; its accessible
 * name is the panel's printed label. On narrower screens the six links are
 * labeled buttons under the cover. Each link's list item carries its section id, so older `/#<section-id>` links
 * still land on it without JavaScript.
 */
export default function ToolkitCover({
  sections,
  className = '',
}: {
  sections: readonly ToolkitSection[]
  className?: string
}) {
  const panels = PANELS.flatMap((panel) => {
    const section = sections.find((s) => s.id === panel.sectionId)
    return section ? [{ ...panel, label: panelLabel(section) }] : []
  })

  // Narrow screens print the cover too small to read its labels, so there the
  // same six links sit under the cover, in its blue, as labeled buttons. From
  // 768 px each link covers its own panel instead, named by its printed label.
  return (
    <div className={`overflow-hidden rounded-lg bg-[#3c80cf] shadow-sm ${className}`}>
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, like the site's other images */}
        <img
          src={assetPath(COVER_IMAGE)}
          alt={COVER_ALT}
          width={COVER_WIDTH}
          height={COVER_HEIGHT}
          className="block h-auto w-full"
        />
        <ul aria-label="Toolkit sections" className="grid gap-2 px-3 pb-4 md:block md:p-0">
          {panels.map(({ sectionId, label, col, row }) => {
            const [left, right] = COLUMNS[col]
            const [top, bottom] = ROWS[row]
            return (
              <li key={sectionId} id={sectionId} className="scroll-mt-28">
                <Link
                  href={toolkitSectionHref(sectionId)}
                  className="flex min-h-12 items-center justify-center rounded-lg bg-white px-4 py-2 text-center text-base leading-snug font-bold text-blue-950 no-underline! outline-offset-2 hover:bg-blue-50 focus-visible:outline-4 focus-visible:outline-white md:absolute md:top-(--top) md:left-(--left) md:h-(--height) md:min-h-0 md:w-(--width) md:rounded-xl md:bg-transparent md:p-0 md:hover:bg-blue-700/10 md:hover:outline-2 md:hover:outline-blue-800 md:focus-visible:bg-blue-700/10 md:focus-visible:outline-blue-900"
                  style={
                    {
                      '--left': `${left}%`,
                      '--width': `${right - left}%`,
                      '--top': `${top}%`,
                      '--height': `${bottom - top}%`,
                    } as React.CSSProperties
                  }
                >
                  <span className="md:sr-only">{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
