import React from 'react'
import ToolkitSectionPage, {
  toolkitSectionMetadata,
} from '@/components/MicromobilityToolkit/ToolkitSectionPage'
import { safeRoutesToSchool as SECTION } from '@/data/micromobility-toolkit/safe-routes'

export const metadata = toolkitSectionMetadata(SECTION)

/** Toolkit section page; its content is in `src/data/micromobility-toolkit/safe-routes.ts`. */
export default function Page() {
  return <ToolkitSectionPage section={SECTION} />
}
