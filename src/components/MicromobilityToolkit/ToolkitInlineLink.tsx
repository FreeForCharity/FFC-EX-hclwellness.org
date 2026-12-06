import React from 'react'
import Link from 'next/link'
import { TOOLKIT_HOME_HREF, toolkitSectionHref } from '@/data/micromobility-toolkit'
import { TOOLKIT_NAV_ID } from './ids'
import { assetPath } from '@/lib/assetPath'
import { isPdf, isSiteFile } from './ToolkitResourceLink'

const INLINE_LINK_CLASS = 'font-semibold text-blue-700 underline hover:text-blue-900'

/**
 * One link inside running text: an external site, a page or file on this site,
 * or another toolkit section (`#<section-id>`, linked to that section's page). PDFs say "(PDF)" and external links say
 * "(external site)" to screen readers, matching ToolkitResourceLink.
 */
export default function ToolkitInlineLink({ text, href }: { text: string; href: string }) {
  const pdf = isPdf(href)
  const label = (
    <>
      {text}
      {pdf && ' (PDF)'}
    </>
  )
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={INLINE_LINK_CLASS}>
        {label}
        <span className="sr-only"> (external site)</span>
      </a>
    )
  }
  if (href.startsWith('#')) {
    // `#<section-id>` names another toolkit section, which has its own page;
    // `#toolkit-sections` is the section buttons on the homepage.
    const id = href.slice(1)
    return (
      <Link
        href={id === TOOLKIT_NAV_ID ? TOOLKIT_HOME_HREF : toolkitSectionHref(id)}
        className={INLINE_LINK_CLASS}
      >
        {text}
      </Link>
    )
  }
  if (isSiteFile(href)) {
    return (
      <a href={assetPath(href)} className={INLINE_LINK_CLASS}>
        {label}
      </a>
    )
  }
  return (
    <Link href={href} className={INLINE_LINK_CLASS}>
      {text}
    </Link>
  )
}
