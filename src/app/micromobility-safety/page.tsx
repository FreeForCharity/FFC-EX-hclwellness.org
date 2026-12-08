import React from 'react'
import ToolkitSectionPage, {
  toolkitSectionMetadata,
} from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { micromobilitySafety as SECTION } from '@/data/micromobility-toolkit/safety'

export const metadata = toolkitSectionMetadata(SECTION)

/** Toolkit section page; its content is in `src/data/micromobility-toolkit/safety.ts`. */
export default function Page() {
  return <ToolkitSectionPage section={SECTION} />
}
