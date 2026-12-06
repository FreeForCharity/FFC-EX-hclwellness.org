import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { TOOLKIT_HOME_HREF, TOOLKIT_PAGE, TOOLKIT_SLUG } from '@/data/micromobility-toolkit'

export const metadata: Metadata = {
  title: TOOLKIT_PAGE.title,
  description: `The ${TOOLKIT_PAGE.title} is now on the homepage.`,
  alternates: { canonical: `/${TOOLKIT_SLUG}` },
}

/**
 * The old standalone toolkit URL. The toolkit itself is on the homepage, so
 * this page only points there: bookmarks and links from other sites keep
 * working without the old page content coming back.
 */
export default function MicromobilityInformationAndResourcesPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">{TOOLKIT_PAGE.title}</h1>
      <p className="mt-4 text-lg text-gray-700">The {TOOLKIT_PAGE.title} is now on our homepage.</p>
      <p className="mt-6">
        <Link
          href={TOOLKIT_HOME_HREF}
          className="inline-flex items-center justify-center rounded-full bg-green-700 px-6 py-3 text-base font-bold text-white! no-underline! hover:bg-green-800"
        >
          Go to the {TOOLKIT_PAGE.title}
        </Link>
      </p>
    </article>
  )
}
