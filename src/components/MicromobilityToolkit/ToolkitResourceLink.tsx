import React from 'react'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'
import type { ToolkitResource } from '@/data/micromobility-toolkit'

// inline-block + py-1 keeps every link at least 24 px tall (WCAG 2.5.8 target size).
const LINK_CLASS = 'inline-block py-1 font-semibold text-blue-700 underline hover:text-blue-900'

export function isPdf(href: string): boolean {
  return /\.pdf($|[?#])/i.test(href)
}

/** A file on this site, such as a PDF or an image. Files need a plain link, not the page router. */
export function isSiteFile(href: string): boolean {
  return /^\/[^?#]*\.[a-z0-9]+($|[?#])/i.test(href)
}

/** Bare domain shown after an external link, e.g. `pa.gov`. */
export function displayHost(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

/**
 * One toolkit resource: a link whose text names the destination, with "(PDF)"
 * for PDFs and the site's domain for external links, plus an optional
 * one-line description.
 */
export default function ToolkitResourceLink({ resource }: { resource: ToolkitResource }) {
  const { title, href, description, kind } = resource
  const pdf = isPdf(href)
  const label = (
    <>
      {title}
      {pdf && ' (PDF)'}
    </>
  )

  let link: React.ReactNode
  if (kind === 'external') {
    const host = displayHost(href)
    link = (
      <>
        <a href={href} className={LINK_CLASS}>
          {label}
          <span className="sr-only"> (external site)</span>
        </a>
        {host && <span className="ml-2 text-sm text-gray-600">{host}</span>}
      </>
    )
  } else if (isSiteFile(href)) {
    link = (
      <a href={assetPath(href)} className={LINK_CLASS}>
        {label}
      </a>
    )
  } else {
    link = (
      <Link href={href} className={LINK_CLASS}>
        {label}
      </Link>
    )
  }

  return (
    <li className="py-3">
      <p>{link}</p>
      {description && <p className="mt-1 text-gray-700">{description}</p>}
    </li>
  )
}
