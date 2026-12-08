'use client'

import React from 'react'
import Link from 'next/link'
import { TOOLKIT_NAV_ID } from '@/components/MicromobilityToolkit/ids'
import { TOOLKIT_HOME_HREF } from '@/data/micromobility-toolkit'

/**
 * "Open the Toolkit": a next/link to the toolkit cover further down the
 * homepage, so the router records the jump and browser Back keeps working.
 * next/link does nothing when the address already ends in
 * #toolkit-sections, so a second press scrolls to the cover itself.
 */
export default function OpenToolkitLink({ className }: { className?: string }) {
  return (
    <Link
      href={TOOLKIT_HOME_HREF}
      className={className}
      onClick={(event) => {
        // Leave Ctrl/Cmd/Shift/Alt clicks and non-primary buttons to the
        // browser, so they still open a new tab or window.
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return
        }
        if (window.location.hash !== `#${TOOLKIT_NAV_ID}`) return
        const nav = document.getElementById(TOOLKIT_NAV_ID)
        if (!nav) return
        event.preventDefault()
        nav.scrollIntoView()
        // Move keyboard focus with the scroll, so the next Tab reaches the
        // toolkit sections rather than whatever sits after this link.
        if (!nav.hasAttribute('tabindex')) nav.setAttribute('tabindex', '-1')
        nav.focus({ preventScroll: true })
      }}
    >
      Open the Toolkit
    </Link>
  )
}
