// Shared chrome for the RESOURCES section: breadcrumbs, page header, cards.
// Prague palette, sharp corners, Montserrat at weight 400 or lighter.
import type { ReactNode } from 'react'
import { PageBanner } from '@/components/templates'
import Link from 'next/link'

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
        {trail.map((crumb, index) => (
          <li key={`${crumb.label}-${index}`} className="flex items-center gap-3">
            {index > 0 && <span aria-hidden="true">/</span>}
            {crumb.href ? (
              <Link href={crumb.href} className="hover:text-[#C9A227]">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-white/70">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export const INTELLIGENCE_DISCLAIMER =
  "INFORMATIONAL & ARCHITECTURAL GUIDANCE ONLY: All white papers, enforcement summaries, and reference architectures on this page are provided for general informational purposes under the EXFCT Website Terms of Use (Document 7E). CIVITAS GROUP LLC is not a law firm and does not provide legal, audit, or regulatory compliance advice. Consult qualified legal counsel regarding your organization's specific obligations."

export function IntelligenceDisclaimerBanner() {
  return (
    <div className="border-y border-white/50 bg-[#050505] px-8 py-4 lg:px-20">
      <p className="mx-auto max-w-6xl text-xs font-normal leading-relaxed text-white/70">
        {INTELLIGENCE_DISCLAIMER}
      </p>
    </div>
  )
}

export function RegulationRegistryBanner() {
  return (
    <section className="border-t border-white/50 bg-[#050505] px-8 py-14 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-2">
          <p className="text-[11px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
            LOOKING FOR LIVE STATUTORY RULEBOOKS &amp; JURISDICTIONAL TRACKING?
          </p>
          <p className="text-sm font-normal leading-relaxed text-white/75">
            Explore 260+ active AI and data-governance jurisdictions in the Regulation Registry (regulation-registry.com).
          </p>
        </div>
        <a
          href="https://regulation-registry.com"
          target="_blank"
          rel="noopener noreferrer"
          className="prague-btn whitespace-nowrap"
        >
          <span className="a-btn-line" aria-hidden="true" />
          OPEN REGULATION REGISTRY →
        </a>
      </div>
    </section>
  )
}

export function ResourceHeader({
  trail,
  kicker,
  title,
  intro,
  meta,
  actions,
}: {
  trail: Crumb[]
  kicker: string
  title: string
  intro?: ReactNode
  meta?: string[]
  actions?: ReactNode
}) {
  return (
    <>
      <PageBanner size="info" eyebrow={kicker} title={title} tagline={meta && meta.length > 0 ? meta.join('  ·  ') : undefined} />
      <IntelligenceDisclaimerBanner />
      <div className="flex justify-center px-8 pt-8 lg:px-20">
        <Breadcrumbs trail={trail} />
      </div>
      {(intro || actions) && (
        <section className="px-8 pt-12 text-center lg:px-20">
          {intro && <div className="mx-auto max-w-3xl text-base font-normal leading-relaxed text-white/60">{intro}</div>}
          {actions && <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{actions}</div>}
        </section>
      )}
    </>
  )
}

/** Abstract / summary callout — gold left border, per the resources spec. */
export function AbstractCallout({ children }: { children: ReactNode }) {
  return (
    <aside className="border-l border-white/50 bg-[#050505] px-6 py-5">
      <p className="mb-3 text-[10px] font-light uppercase tracking-[0.25em] text-[#C9A227]">Abstract</p>
      <div className="text-sm font-normal leading-relaxed text-white/70">{children}</div>
    </aside>
  )
}

export function ResourceCard({
  href,
  kicker,
  title,
  description,
  meta,
  badge,
}: {
  href: string
  kicker?: string
  title: string
  description?: string
  meta?: string
  badge?: string
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col border border-white/50 bg-[#050505] p-6 transition-colors hover:border-[#C9A227]"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        {kicker && <span className="text-[10px] font-light uppercase tracking-[0.2em] text-[#C9A227]">{kicker}</span>}
        {badge && (
          <span className="border border-white/50 px-2 py-1 text-[9px] font-light uppercase tracking-[0.18em] text-white/50">
            {badge}
          </span>
        )}
      </div>
      <h2 className="mb-3 text-base font-light uppercase leading-snug text-white group-hover:text-[#C9A227]">{title}</h2>
      {description && <p className="mb-6 text-sm font-normal leading-relaxed text-white/55">{description}</p>}
      {meta && <p className="mt-auto text-[10px] font-light uppercase tracking-[0.2em] text-white/35">{meta}</p>}
    </Link>
  )
}

/** Rendered markdown body. The MD under /content is the single source of truth. */
export function Prose({ html, className = '' }: { html: string; className?: string }) {
  return <div className={`rft-prose ${className}`.trim()} dangerouslySetInnerHTML={{ __html: html }} />
}

export function PrevNext({
  previous,
  next,
}: {
  previous?: { href: string; label: string }
  next?: { href: string; label: string }
}) {
  if (!previous && !next) return null
  return (
    <nav className="mt-16 grid grid-cols-1 gap-px border-t border-white/50 pt-8 md:grid-cols-2">
      <div>
        {previous && (
          <Link href={previous.href} className="group block pr-6">
            <span className="text-[10px] font-light uppercase tracking-[0.2em] text-white/35">Previous</span>
            <span className="mt-2 block text-sm font-light uppercase text-white/70 group-hover:text-[#C9A227]">
              {previous.label}
            </span>
          </Link>
        )}
      </div>
      <div className="md:text-right">
        {next && (
          <Link href={next.href} className="group block md:pl-6">
            <span className="text-[10px] font-light uppercase tracking-[0.2em] text-white/35">Next</span>
            <span className="mt-2 block text-sm font-light uppercase text-white/70 group-hover:text-[#C9A227]">
              {next.label}
            </span>
          </Link>
        )}
      </div>
    </nav>
  )
}
