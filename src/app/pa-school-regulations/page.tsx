import React from 'react'
import ToolkitSectionPage, {
  toolkitSectionMetadata,
} from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { paSchoolRegulations as SECTION } from '@/data/micromobility-toolkit/pa-school-regulations'

export const metadata = toolkitSectionMetadata(SECTION)

/** Toolkit section page; its content is in `src/data/micromobility-toolkit/pa-school-regulations.ts`. */
export default function Page() {
  return <ToolkitSectionPage section={SECTION} />
}
