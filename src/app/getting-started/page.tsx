import React from 'react'
import ToolkitSectionPage, {
  toolkitSectionMetadata,
} from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { gettingStarted as SECTION } from '@/data/micromobility-toolkit/getting-started'

export const metadata = toolkitSectionMetadata(SECTION)

/** Toolkit section page; its content is in `src/data/micromobility-toolkit/getting-started.ts`. */
export default function Page() {
  return <ToolkitSectionPage section={SECTION} />
}
