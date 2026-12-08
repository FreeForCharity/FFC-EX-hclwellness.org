import React from 'react'
import ToolkitSectionPage, {
  toolkitSectionMetadata,
} from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { trainingAndEducation as SECTION } from '@/data/micromobility-toolkit/training'

export const metadata = toolkitSectionMetadata(SECTION)

/** Toolkit section page; its content is in `src/data/micromobility-toolkit/training.ts`. */
export default function Page() {
  return <ToolkitSectionPage section={SECTION} />
}
