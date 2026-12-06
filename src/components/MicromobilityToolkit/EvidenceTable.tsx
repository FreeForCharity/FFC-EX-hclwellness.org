import React from 'react'
import type { EvidenceCell, EvidenceTableData } from '@/data/micromobility-toolkit/evidence-table'
import { noteIdFor, noteRefIdFor } from './ids'
import { isPdf } from './ToolkitResourceLink'

// At least 24 px square (WCAG 2.5.8 target size).
const NOTE_LINK_CLASS =
  'inline-flex min-h-6 min-w-6 items-center justify-center font-semibold text-blue-700 underline hover:text-blue-900'

type Citation = { note: number; nth: number }
type CitedText = { text: string; citations: Citation[] }

/**
 * Numbers every citation in reading order, so each one has its own id for the
 * footnote to link back to. Throws on data that would render a broken table,
 * which fails the build instead of shipping it.
 */
function resolve(table: EvidenceTableData) {
  const numbers = new Map(table.notes.map((note, i) => [note.key, i + 1]))
  if (numbers.size !== table.notes.length)
    throw new Error(`Evidence table "${table.id}": two footnotes share a key`)
  const counts = new Map<number, number>()

  const resolveCell = (cell: EvidenceCell, header: string): CitedText[] =>
    (typeof cell === 'string' ? [{ text: cell }] : cell).map(({ text, cites = [] }) => ({
      text,
      citations: cites.map((key) => {
        const note = numbers.get(key)
        if (!note)
          throw new Error(`Evidence table "${table.id}", "${header}": no footnote "${key}"`)
        const nth = (counts.get(note) ?? 0) + 1
        counts.set(note, nth)
        return { note, nth }
      }),
    }))

  const rows = table.rows.map(({ header, cells }) => {
    const expected = table.columns.length - 1
    if (cells.length !== expected)
      throw new Error(
        `Evidence table "${table.id}", "${header}": needs ${expected} cells, has ${cells.length}`
      )
    return { header, cells: cells.map((cell) => resolveCell(cell, header)) }
  })
  return { rows, counts }
}

interface EvidenceTableProps {
  table: EvidenceTableData
}

/**
 * An evidence table with linked footnotes. From the `md` breakpoint it is an
 * ordinary table; on phones each row stacks, with its column names shown above
 * the values.
 *
 * Footnote links name the table, because a page can hold several tables and
 * each has its own footnote 1.
 *
 * The ARIA roles repeat what the elements already mean on purpose: browsers
 * can drop table semantics when CSS changes `display`, as stacking does.
 */
const EvidenceTable = ({ table }: EvidenceTableProps) => {
  const { id, caption, columns, notes } = table
  const { rows, counts } = resolve(table)

  return (
    <div className="mt-4">
      <table role="table" id={id} className="block w-full text-left text-gray-800 md:table">
        <caption className="block pb-3 text-left font-semibold text-gray-900 md:table-caption">
          {caption}
        </caption>
        {/* `max-md:`, not `md:not-sr-only`: the unlayered site stylesheet wins over the latter. */}
        <thead role="rowgroup" className="max-md:sr-only">
          <tr role="row">
            {columns.map((column) => (
              <th
                key={column}
                role="columnheader"
                scope="col"
                className="border-b-2 border-green-600 bg-green-50 p-3 font-bold text-gray-900"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block md:table-row-group">
          {rows.map((row) => (
            <tr
              key={row.header}
              role="row"
              className="mb-4 block rounded-lg border border-gray-200 p-4 md:table-row md:border-0"
            >
              <th
                role="rowheader"
                scope="row"
                className="block font-bold text-gray-900 md:table-cell md:w-1/4 md:border-b md:border-gray-200 md:p-3 md:align-top"
              >
                {row.header}
              </th>
              {row.cells.map((cell, i) => (
                <td
                  key={columns[i + 1]}
                  role="cell"
                  className="mt-3 block break-words md:table-cell md:border-b md:border-gray-200 md:p-3 md:align-top"
                >
                  {/* Screen readers get the column name from the header cell. */}
                  <span aria-hidden className="block text-sm font-semibold text-gray-600 md:hidden">
                    {columns[i + 1]}
                  </span>
                  {cell.map(({ text, citations }, part) => (
                    <span key={part} className="block">
                      {text}
                      {citations.map(({ note, nth }) => (
                        <sup key={note}>
                          <a
                            id={noteRefIdFor(id, note, nth)}
                            href={`#${noteIdFor(id, note)}`}
                            aria-label={`Footnote ${note}, ${caption}`}
                            className={`${NOTE_LINK_CLASS} scroll-mt-28`}
                          >
                            {note}
                          </a>
                        </sup>
                      ))}
                    </span>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {notes.length > 0 && (
        <ol
          aria-label={`Footnotes: ${caption}`}
          className="mt-4 list-decimal space-y-2 pl-8 text-sm text-gray-700"
        >
          {notes.map(({ key, citation, href }, i) => {
            const note = i + 1
            const uses = counts.get(note) ?? 0
            return (
              <li key={key} id={noteIdFor(id, note)} className="scroll-mt-28 break-words">
                {href ? (
                  <a
                    href={href}
                    className="inline-block py-1 text-blue-700 underline hover:text-blue-900"
                  >
                    {citation}
                    {isPdf(href) && ' (PDF)'}
                    <span className="sr-only"> (external site)</span>
                  </a>
                ) : (
                  citation
                )}
                {Array.from({ length: uses }, (_, n) => (
                  <a
                    key={n}
                    href={`#${noteRefIdFor(id, note, n + 1)}`}
                    aria-label={
                      uses === 1
                        ? `Back to footnote ${note}, ${caption}`
                        : `Back to footnote ${note}, ${caption}, use ${n + 1} of ${uses}`
                    }
                    className={`${NOTE_LINK_CLASS} ml-1`}
                  >
                    ↑{uses > 1 && n + 1}
                  </a>
                ))}
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export default EvidenceTable
