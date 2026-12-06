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
        if (window.location.hash !== `#${TOOLKIT_NAV_ID}`) return
        const nav = document.getElementById(TOOLKIT_NAV_ID)
        if (!nav) return
        event.preventDefault()
        nav.scrollIntoView()
      }}
    >
      Open the Toolkit
    </Link>
  )
}
