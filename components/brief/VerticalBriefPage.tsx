import Reveal from './Reveal'
import {
  Blocks,
  BriefCtaSection,
  BriefDataTable,
  BriefHero,
  BriefUseCaseSection,
} from './BriefPrimitives'
import type { BriefTableSection, VerticalBriefData } from './types'

function TableSection({ section }: { section: BriefTableSection }): JSX.Element {
  return (
    <>
      {section.heading ? <h3>{section.heading}</h3> : null}
      {section.intro?.length ? (
        <div className="rft-brief-body">
          <Blocks blocks={section.intro} />
        </div>
      ) : null}
      <BriefDataTable table={section.table} />
    </>
  )
}

/**
 * The vertical intelligence page: hero, regulatory terrain, the architectural
 * argument, one worked use case, the verified penalty exposure model, product
 * mapping, and the diagnostic CTA.
 */
export default function VerticalBriefPage({
  brief,
}: {
  brief: VerticalBriefData
}): JSX.Element {
  return (
    <main className="rft-brief" id="brief-content">
      <a className="rft-brief-skip" href="#brief-terrain">
        Skip to the regulatory terrain
      </a>

      <BriefHero hero={brief.hero} />

      <Reveal className="rft-brief-section">
        <div className="rft-brief-inner" id="brief-terrain">
          <h2>{brief.terrain.heading}</h2>
          {brief.terrain.sections.map((section) => (
            <TableSection key={section.heading ?? section.table.caption} section={section} />
          ))}
        </div>
      </Reveal>

      <Reveal className="rft-brief-section rft-brief-section--lift">
        <div className="rft-brief-inner">
          <h2 className="rft-brief-h2--centered">{brief.architecture.heading}</h2>
          <div className="rft-brief-intro rft-brief-body">
            <Blocks blocks={brief.architecture.intro} />
          </div>
          {brief.architecture.cards.map((card) => (
            <article key={card.number} className="rft-brief-card">
              <p className="rft-brief-card-num" aria-hidden="true">
                {card.number}
              </p>
              <div>
                <h3>{card.title}</h3>
                <Blocks blocks={card.blocks} />
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="rft-brief-section">
        <div className="rft-brief-inner">
          <BriefUseCaseSection useCase={brief.useCase} />
        </div>
      </Reveal>

      <Reveal className="rft-brief-section rft-brief-section--lift">
        <div className="rft-brief-inner">
          <h2>{brief.exposure.heading}</h2>
          <TableSection section={brief.exposure} />
        </div>
      </Reveal>

      <Reveal className="rft-brief-section">
        <div className="rft-brief-inner">
          <h2>{brief.mapping.heading}</h2>
          <TableSection section={brief.mapping} />
        </div>
      </Reveal>

      <Reveal className="rft-brief-section rft-brief-cta">
        <BriefCtaSection cta={brief.cta} />
      </Reveal>

      <div className="border-t border-white/50 bg-[#050505] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-5xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: This sector brief is provided for general informational
          purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a EXFCT is not a law firm and does
          not provide legal, audit, or regulatory compliance advice. Consult qualified legal counsel regarding your
          organization&apos;s specific obligations.
        </p>
      </div>

      <p className="rft-brief-classification">{brief.classification}</p>
    </main>
  )
}
