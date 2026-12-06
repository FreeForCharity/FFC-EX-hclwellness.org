import React from 'react'
import type { Metadata } from 'next'
import ToolkitBackLink from '@/components/MicromobilityToolkit/ToolkitBackLink'
import ToolkitSubsection from '@/components/MicromobilityToolkit/ToolkitSubsection'
import { TOOLKIT_PAGE } from '@/data/micromobility-toolkit'
import {
  BRINGING_SRTS_PAGE as PAGE,
  BRINGING_SRTS_SLUG,
} from '@/data/micromobility-toolkit/bringing-srts-to-life'

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.intro,
  alternates: { canonical: `/${BRINGING_SRTS_SLUG}` },
  openGraph: { title: PAGE.title },
}

/**
 * Healthy Community Lifespaces' Safe Routes to School programs, the companion
 * page to the toolkit's Safe Routes to School section
 * (FreeForCharity/FFC-EX-hclwellness.org#161). Content lives in
 * `src/data/micromobility-toolkit/bringing-srts-to-life.ts`.
 */
export default function BringingSafeRoutesToSchoolToLifePage() {
  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-10">
      <p>
        <ToolkitBackLink text={PAGE.backLink.text} href={PAGE.backLink.href} />
      </p>
      <header className="mb-8 mt-4 border-b-4 border-green-600 pb-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-800">
          {TOOLKIT_PAGE.title}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900 sm:text-4xl">{PAGE.title}</h1>
        <p className="mt-3 max-w-3xl text-lg text-gray-700">{PAGE.intro}</p>
      </header>

      {PAGE.sections.map((section) => (
        <ToolkitSubsection key={section.title} subsection={section} headingLevel={2} />
      ))}

      <p className="mt-10 border-t border-gray-200 pt-6">
        <ToolkitBackLink text={PAGE.backLink.text} href={PAGE.backLink.href} />
      </p>
    </article>
  )
}
