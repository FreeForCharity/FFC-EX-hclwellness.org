import React from 'react'
import type { Metadata } from 'next'
import {
  TOOLKIT_HOME_HREF,
  TOOLKIT_PAGE,
  toolkitSectionHref,
  type ToolkitSection,
} from '@/data/micromobility-toolkit'
import ToolkitBackLink from './ToolkitBackLink'
import ToolkitResourceLink from './ToolkitResourceLink'
import ToolkitSubsection from './ToolkitSubsection'

/** The name the student's cover gave its link to this section's Google Doc. */
const GOOGLE_DOC_LABEL = ({ button }: ToolkitSection) =>
  `${button.detail ? `${button.label} ${button.detail}` : button.label} (Google Doc)`

/** Title, description and canonical URL for a toolkit section's page. */
export function toolkitSectionMetadata(section: ToolkitSection): Metadata {
  return {
    title: section.title,
    description: section.summary,
    alternates: { canonical: toolkitSectionHref(section.id).replace(/\/$/, '') },
    openGraph: { title: section.title },
  }
}

/**
 * A toolkit section on its own page: the section title as the `h1`, its intro,
 * link to the student's original Google Doc, guidance subsections and link
 * groups (each an `h2`), with a link back to the homepage's toolkit cover at
 * the top and the end.
 */
export default function ToolkitSectionPage({ section }: { section: ToolkitSection }) {
  const back = <ToolkitBackLink text={TOOLKIT_PAGE.backToSectionsLabel} href={TOOLKIT_HOME_HREF} />

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-10">
      <p>{back}</p>
      <header className="mb-8 mt-4 border-b-4 border-green-600 pb-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-800">
          {TOOLKIT_PAGE.title}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900 sm:text-4xl">{section.title}</h1>
        {section.intro?.map((paragraph) => (
          <p key={paragraph} className="mt-3 max-w-3xl text-lg text-gray-700">
            {paragraph}
          </p>
        ))}
        {section.googleDoc && (
          // The student's original Google Doc, which her cover panel opened before.
          <p className="mt-4">
            <a
              href={section.googleDoc}
              className="font-semibold text-green-800 underline hover:text-green-900 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              {GOOGLE_DOC_LABEL(section)}
            </a>
          </p>
        )}
      </header>

      {section.subsections?.map((subsection) => (
        <ToolkitSubsection key={subsection.title} subsection={subsection} headingLevel={2} />
      ))}

      {section.groups?.map((group) => (
        <div key={group.title} className="mt-6">
          <h2 className="text-xl font-semibold text-gray-900">{group.title}</h2>
          <ul className="mt-2 divide-y divide-gray-100">
            {group.resources.map((resource) => (
              <ToolkitResourceLink key={resource.href + resource.title} resource={resource} />
            ))}
          </ul>
        </div>
      ))}

      <p className="mt-10 border-t border-gray-200 pt-6">{back}</p>
    </article>
  )
}
