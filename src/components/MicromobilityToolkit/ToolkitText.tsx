import React from 'react'
import type { ToolkitText as ToolkitTextData } from '@/data/micromobility-toolkit'
import ToolkitInlineLink from './ToolkitInlineLink'

/** Renders toolkit text: a plain string, or text parts mixed with links. */
export default function ToolkitText({ text }: { text: ToolkitTextData }) {
  if (typeof text === 'string') return <>{text}</>
  return (
    <>
      {text.map((part, i) =>
        typeof part === 'string' ? (
          <React.Fragment key={i}>{part}</React.Fragment>
        ) : (
          <ToolkitInlineLink key={i} text={part.text} href={part.href} />
        )
      )}
    </>
  )
}
