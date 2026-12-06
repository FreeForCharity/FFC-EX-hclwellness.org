/**
 * Data shape for an evidence table: one claim per row, what supports it, and
 * numbered footnotes for the sources. Rendered by
 * `src/components/MicromobilityToolkit/EvidenceTable.tsx`.
 *
 * Footnotes are numbered by their position in `notes`, so adding or moving one
 * renumbers the table by itself.
 */

export type EvidenceNote = {
  /** Short key that cells use to cite this note, e.g. `cdc-2025`. */
  key: string
  citation: string
  /** The specific source. Leave out when only a home page is known. */
  href?: string
}

/** A piece of cell text and the footnotes it cites. */
export type EvidenceText = {
  text: string
  /** Keys from the table's `notes`. */
  cites?: string[]
}

/** Plain text, or several pieces, each shown on its own line. */
export type EvidenceCell = string | EvidenceText[]

export type EvidenceRow = {
  /** First column: the row's header cell. */
  header: string
  /** The remaining columns, in order: one cell per column after the first. */
  cells: EvidenceCell[]
}

export type EvidenceTableData = {
  /** Kebab-case id, unique on the page. Footnote ids are built from it. */
  id: string
  caption: string
  /** Column headings, including the first (row header) column. */
  columns: string[]
  rows: EvidenceRow[]
  notes: EvidenceNote[]
}
