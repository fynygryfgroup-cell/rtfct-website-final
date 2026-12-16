import Link from 'next/link'
import { ContextRule } from '@/components/standard'
import type {
  BriefBlock,
  BriefCell,
  BriefCta,
  BriefHeroData,
  BriefTable,
  BriefUseCase,
  PenaltyCell,
  PillCell,
} from './types'
import { PageBanner } from '@/components/templates'

function isPill(cell: BriefCell): cell is PillCell {
  return typeof cell === 'object' && 'pill' in cell
}

function isPenalty(cell: BriefCell): cell is PenaltyCell {
  return typeof cell === 'object' && 'penalty' in cell
}

/** Paragraph, or a bulleted list when the block is an array. */
export function Blocks({ blocks }: { blocks: BriefBlock[] }): JSX.Element {
  return (
    <>
      {blocks.map((block, index) =>
        Array.isArray(block) ? (
          <ul key={index}>
            {block.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={index}>{block}</p>
        ),
      )}
    </>
  )
}

export function BriefHero({ hero }: { hero: BriefHeroData }): JSX.Element {
  return (
    <>
      <PageBanner size="sub" eyebrow={hero.label} title={hero.title} tagline={hero.subtitle} />
      {hero.body.length > 0 && (
        <section className="rft-brief-section">
          <div className="rft-brief-inner rft-brief-inner--narrow rft-brief-body">
            {hero.body.map((paragraph) => (
              <p key={paragraph} className="rft-brief-lede">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

function Cell({ cell }: { cell: BriefCell }): JSX.Element {
  if (isPill(cell)) {
    return <span className={`rft-brief-pill rft-brief-pill--${cell.tone}`}>{cell.pill}</span>
  }
  if (isPenalty(cell)) {
    return <span className="rft-brief-penalty">{cell.penalty}</span>
  }
  return <>{cell}</>
}

/**
 * The single table primitive behind the regulatory terrain, state matrix,
 * penalty exposure, product mapping, and regulator Q&A treatments.
 */
export function BriefDataTable({ table }: { table: BriefTable }): JSX.Element {
  const variant = table.variant ?? 'terrain'
  const totals = new Set(table.totalRowIndexes ?? [])
  return (
    <div className="rft-brief-table-wrap">
      <table
        className={[
          'rft-brief-table',
          `rft-brief-table--${variant}`,
          table.stackOnMobile ? 'rft-brief-table--stack' : null,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {table.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={totals.has(rowIndex) ? 'rft-row-total' : undefined}>
              {row.map((cell, cellIndex) => {
                const modifier = table.columnClasses?.[cellIndex]
                return (
                  <td
                    key={cellIndex}
                    className={modifier ? `rft-col-${modifier}` : undefined}
                    data-label={table.columns[cellIndex]}
                  >
                    <Cell cell={cell} />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {table.sources?.length ? (
        <p className="rft-brief-source">
          {table.sourceLabel ?? 'Source:'}{' '}
          {table.sources.map((source, index) => (
            <span key={source.href}>
              {index > 0 ? '; ' : ''}
              <a href={source.href} target="_blank" rel="noreferrer noopener">
                {source.label}
              </a>
            </span>
          ))}
        </p>
      ) : null}
    </div>
  )
}

export function BriefUseCaseSection({ useCase }: { useCase: BriefUseCase }): JSX.Element {
  return (
    <>
      <p className="rft-brief-label">{useCase.label}</p>
      <h2>{useCase.title}</h2>
      <div className="rft-brief-usecase">
        {useCase.columns.map((column) => (
          <div
            key={column.tone}
            className={`rft-brief-usecase-col rft-brief-usecase-col--${column.tone}`}
          >
            <p className="rft-brief-usecase-head">{column.header}</p>
            <Blocks blocks={column.blocks} />
          </div>
        ))}
      </div>
    </>
  )
}

export function BriefCtaSection({ cta }: { cta: BriefCta }): JSX.Element {
  return (
    <div className="rft-brief-inner">
      <ContextRule className="mb-16" />
      <h2>{cta.heading}</h2>
      {cta.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <Link href={cta.action.href} className="rft-brief-cta-btn">
        {cta.action.label}
      </Link>
      {cta.disclaimer ? (
        <div className="rft-brief-disclaimer">
          {cta.disclaimer.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </div>
  )
}
