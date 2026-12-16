import type { ReactNode } from 'react'
import { GOLD, HAIRLINE, Row, SubSection, Wide } from '@/components/templates'
import { Breadcrumbs, type Crumb } from '@/components/resources/ResourceChrome'
import ProductCtaStrip from '@/components/ProductCtaStrip'


export interface DossierFeature {
  term: string
  body: string
}

export interface DossierUseCases {
  heading: string
  items: DossierFeature[]
}

export interface ProductDossierProps {
  subtitle: string
  title: string
  /** Availability status label (burnt-orange pill). */
  statusLabel?: string
  whatItIs: string
  overview: ReactNode
  features: DossierFeature[]
  /** Hairline-bounded architectural note (White-Label). */
  callout?: { heading: string; body: ReactNode }
  useCases: DossierUseCases
  /** Demand-capture actions. Navigation links are deliberately absent. */
  actions?: ReactNode
  /** Optional trailing content rendered after actions inside the same <main>. */
  children?: ReactNode
  /** Trail shown under the banner, e.g. Product / The Suite / VLT. */
  breadcrumb?: Crumb[]
  /** Closing CTA strip; `current` is this page's product href. */
  ctaStrip?: { current?: string; showSuite?: boolean }
}

// Product pages use the T2 sub-section template: declarative banner, then
// label | content rows (WHAT IT IS / OVERVIEW / SPECIFICATION / USE CASES).
export default function ProductDossier({
  subtitle,
  title,
  statusLabel,
  whatItIs,
  overview,
  features,
  callout,
  useCases,
  actions,
  children,
  breadcrumb,
  ctaStrip,
}: ProductDossierProps) {
  return (
    <SubSection eyebrow="Product" title={title} tagline={subtitle} status={statusLabel}>
      {breadcrumb && (
        <div className="pt-8">
          <Breadcrumbs trail={breadcrumb} />
        </div>
      )}
      <Row label="What It Is">
        <p className="text-lg text-white/85">{whatItIs}</p>
      </Row>
      <Row label="Overview">{overview}</Row>
      <Row label="Technical Specification">
        <TermList items={features} />
      </Row>
      {callout && (
        <Row label={callout.heading}>
          <div className="p-10 text-center" style={{ border: `1px solid ${HAIRLINE}` }}>
            <div className="text-sm font-normal text-white/70 leading-relaxed space-y-3">{callout.body}</div>
          </div>
        </Row>
      )}
      <Row label={useCases.heading}>
        <TermList items={useCases.items} white />
      </Row>
      {actions && (
        <Wide>
          <div className="flex flex-wrap gap-4">{actions}</div>
        </Wide>
      )}
      {children}
      {ctaStrip && <ProductCtaStrip current={ctaStrip.current} showSuite={ctaStrip.showSuite} />}
    </SubSection>
  )
}

function TermList({ items, white }: { items: DossierFeature[]; white?: boolean }) {
  return (
    <dl>
      {items.map((f, i) => (
        <div key={f.term} className={`${i ? 'border-t' : ''} py-6 text-center first:pt-0`} style={{ borderColor: HAIRLINE }}>
          <dt className={`text-[13px] uppercase tracking-[0.12em] mb-2 ${white ? 'text-white' : ''}`} style={white ? undefined : { color: GOLD }}>
            {f.term}
          </dt>
          <dd className="text-sm font-normal text-white/70 leading-relaxed">{f.body}</dd>
        </div>
      ))}
    </dl>
  )
}
