// Data model for the brief page system (EXFCT Page Component Style Guide).
//
// Every vertical intelligence page, the Cost of Inaction brief, and the Docket
// share these primitives so the copy stays data-only and the markup stays in
// one place.

/** A status pill in a state matrix. */
export interface PillCell {
  pill: string
  tone: 'active' | 'delayed' | 'dated'
}

/** A monetary exposure figure, emphasised in Alert Red. */
export interface PenaltyCell {
  penalty: string
}

export type BriefCell = string | PillCell | PenaltyCell

export interface BriefLink {
  label: string
  href: string
}

export type BriefTableVariant = 'terrain' | 'matrix' | 'exposure' | 'mapping' | 'qa'

export interface BriefTable {
  /** Screen-reader caption. Required: every table is described. */
  caption: string
  columns: string[]
  rows: BriefCell[][]
  variant?: BriefTableVariant
  /** Per-column class suffixes, e.g. `contaminated` → `.rft-col-contaminated`. */
  columnClasses?: (string | null)[]
  /** Rows rendered as the emphasised total row (Cost of Inaction). */
  totalRowIndexes?: number[]
  /** Collapse to stacked cards below 768px. */
  stackOnMobile?: boolean
  sources?: BriefLink[]
  sourceLabel?: string
}

export interface BriefHeroData {
  label: string
  title: string
  subtitle?: string
  body: string[]
}

/** A paragraph, or a bulleted list when an array is given. */
export type BriefBlock = string | string[]

export interface BriefArgumentCard {
  number: string
  title: string
  blocks: BriefBlock[]
}

export interface BriefUseCaseColumn {
  tone: 'problem' | 'without' | 'with'
  header: string
  blocks: BriefBlock[]
}

export interface BriefUseCase {
  label: string
  title: string
  columns: BriefUseCaseColumn[]
}

export interface BriefCta {
  heading: string
  body: string[]
  action: BriefLink
  /** Legal notices rendered beneath the action, in muted small print. */
  disclaimer?: string[]
}

export interface BriefTableSection {
  heading?: string
  intro?: string[]
  table: BriefTable
}

export interface VerticalBriefData {
  metaTitle: string
  metaDescription: string
  hero: BriefHeroData
  terrain: {
    heading: string
    sections: BriefTableSection[]
  }
  architecture: {
    heading: string
    intro: BriefBlock[]
    cards: BriefArgumentCard[]
  }
  useCase: BriefUseCase
  exposure: BriefTableSection & { heading: string }
  mapping: BriefTableSection & { heading: string }
  cta: BriefCta
  classification: string
}
