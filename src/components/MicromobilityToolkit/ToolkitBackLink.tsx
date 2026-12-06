import React from 'react'
import Link from 'next/link'

/** A prominent "back" link, e.g. from the companion page to its toolkit section. */
export default function ToolkitBackLink({ text, href }: { text: string; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center font-semibold text-green-800 underline hover:text-green-900"
    >
      <span aria-hidden className="mr-1">
        ←
      </span>
      {text}
    </Link>
  )
}
