'use client'

import { useEffect } from 'react'
import { legacyToolkitAnchorTarget } from '@/data/micromobility-toolkit'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ''

/**
 * Each toolkit section used to sit on the homepage at `/#<section-id>`, and
 * those links were shared (for example /#evidence-and-more). Each section now
 * has its own page, so a visitor who arrives with one of those anchors is sent
 * to it. `replace` keeps Back from returning to the old anchor.
 */
export default function LegacyToolkitAnchorRedirect() {
  useEffect(() => {
    const forward = () => {
      const target = legacyToolkitAnchorTarget(window.location.hash.slice(1))
      if (target) window.location.replace(`${BASE}${target}`)
    }
    forward()
    window.addEventListener('hashchange', forward)
    return () => window.removeEventListener('hashchange', forward)
  }, [])
  return null
}
