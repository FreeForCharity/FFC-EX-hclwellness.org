import React from 'react'
import type { ToolkitSubsection as ToolkitSubsectionData } from '@/data/micromobility-toolkit'
import EvidenceTable from './EvidenceTable'
import ToolkitResourceLink from './ToolkitResourceLink'
import ToolkitText from './ToolkitText'
import { assetPath } from '@/lib/assetPath'

/**
 * A guidance subsection: a heading (`h3` in a toolkit section, `h2` on a page)
 * followed by its blocks in order. Paragraphs (optionally with a bold lead-in),
 * bulleted lists, labelled notes (e.g. "Coming soon"), resource lists and
 * evidence tables.
 */
export default function ToolkitSubsection({
  subsection,
  headingLevel = 3,
}: {
  subsection: ToolkitSubsectionData
  /** 3 inside a toolkit section (default); 2 when used directly on a page. */
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const ResourceHeading = headingLevel === 2 ? 'h3' : 'h4'
  // A callout uses the site's existing green tints, like the amber note below.
  const box = subsection.callout
    ? 'mt-6 max-w-3xl rounded-r-lg border-l-4 border-green-700 bg-green-50 p-4 sm:p-6'
    : 'mt-6'
  return (
    <div className={box} data-callout={subsection.callout ? '' : undefined}>
      <Heading className="text-xl font-semibold text-gray-900">{subsection.title}</Heading>
      {subsection.blocks.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={i} className="mt-3 max-w-3xl text-gray-700">
                {block.lead !== undefined && (
                  <>
                    <strong className="font-bold text-gray-900">{block.lead}:</strong>{' '}
                  </>
                )}
                <ToolkitText text={block.text} />
              </p>
            )
          case 'list':
            return (
              <ul key={i} className="mt-2 max-w-3xl list-disc space-y-1 pl-6 text-gray-700">
                {block.items.map((item) =>
                  typeof item === 'string' ? (
                    <li key={item}>{item}</li>
                  ) : (
                    <li key={item.lead}>
                      <strong className="font-bold text-gray-900">{item.lead}:</strong> {item.text}
                    </li>
                  )
                )}
              </ul>
            )
          case 'note':
            return (
              <p
                key={i}
                className="mt-4 max-w-3xl rounded-r-lg border-l-4 border-amber-600 bg-amber-50 p-4 text-gray-800"
              >
                <strong className="font-bold text-gray-900">{block.label}:</strong>{' '}
                <ToolkitText text={block.text} />
              </p>
            )
          case 'resources':
            return (
              <React.Fragment key={i}>
                {block.title && (
                  <ResourceHeading className="mt-6 text-lg font-semibold text-gray-900">
                    {block.title}
                  </ResourceHeading>
                )}
                <ul className="mt-2 divide-y divide-gray-100">
                  {block.resources.map((resource) => (
                    <ToolkitResourceLink key={resource.href + resource.title} resource={resource} />
                  ))}
                </ul>
              </React.Fragment>
            )
          case 'table':
            return <EvidenceTable key={i} table={block.table} />
          case 'image':
            return (
              <figure key={i} className="mt-4 max-w-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, like the site's other images */}
                <img
                  src={assetPath(block.src)}
                  width={block.width}
                  height={block.height}
                  alt={block.alt}
                  loading="lazy"
                  className="h-auto max-w-full border border-gray-200"
                />
                <figcaption className="mt-2 text-sm text-gray-600">
                  {block.caption}{' '}
                  <a
                    href={assetPath(block.src)}
                    className="font-semibold text-blue-700 underline hover:text-blue-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-800"
                  >
                    Open the chart image
                  </a>
                </figcaption>
              </figure>
            )
        }
      })}
    </div>
  )
}
