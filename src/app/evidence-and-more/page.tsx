import React from 'react'
import ToolkitSectionPage, {
  toolkitSectionMetadata,
} from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { evidenceAndMore as SECTION } from '@/data/micromobility-toolkit/evidence'

export const metadata = toolkitSectionMetadata(SECTION)

/** Toolkit section page; its content is in `src/data/micromobility-toolkit/evidence.ts`. */
export default function Page() {
  return <ToolkitSectionPage section={SECTION} />
}
