import { PageBanner } from '@/components/templates'
import Link from "next/link"
import { RECORD_TIERS, RECORD_PLUS_TIERS, formatUSD } from "@/lib/plans"
import OmnibusSource, { isOmnibusDate } from '@/components/OmnibusSource';
import { ContextRule } from '@/components/standard'

export interface CoverageItem {
  title: string
  requirement: string
  solution: string
  coverage: string
}

export interface FeatureItem {
  title: string
  description: string
}

export interface CalloutSection {
  heading: string
  body: string[]
  cta: {
    label: string
    href: string
  }
}

export interface EnforcementDossier {
  eyebrow: string
  title: string
  subtitle: string
  context: string
  dates: string[]
  scope: string
  coverageHeading: string
  coverageIntro: string
  coverageItems: CoverageItem[]
  features: FeatureItem[]
  pricing: {
    label: string
    note: string
  }
  included: string[]
  compliance: {
    heading: string
    body: string
  }
  vanguard: {
    heading: string
    body: string
    ctaLabel: string
  }
  callouts?: CalloutSection[]
  customPolicy: {
    body: string
  }
}

const ctaClass = "prague-btn"

export default function EnforcementDossierPage({
  dossier,
}: {
  dossier: EnforcementDossier
}): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <PageBanner size="sub" eyebrow={dossier.eyebrow} title={dossier.title} />
      <section className="px-8 pt-16 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-prague-bone/70">{dossier.subtitle}</p>
      </section>

      <section className="std-band">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              THE REGULATORY CONTEXT
            </p>
            <p className="text-lg font-light leading-relaxed text-prague-bone/70">
              {dossier.context}
            </p>
            <div className="mt-12 border-l border-white/50 pl-6">
              <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                SCOPE
              </p>
              <p className="text-sm font-light leading-relaxed text-prague-bone/60">
                {dossier.scope}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              KEY ENFORCEMENT DATES
            </p>
            <div className="space-y-3">
              {dossier.dates.map((date) => {
                const splitAt = date.indexOf(":")
                const timing = splitAt === -1 ? date : date.slice(0, splitAt)
                const detail = splitAt === -1 ? "" : date.slice(splitAt + 1).trim()

                return (
                  <div
                    key={date}
                    className="border border-white/50 p-4"
                  >
                    <p className="text-xs font-light uppercase tracking-[0.15em] text-prague-gold">
                      {timing}
                    </p>
                    {detail && (
                      <p className="mt-2 text-sm font-light leading-relaxed text-prague-bone/60">
                        {detail}
                      </p>
                    )}
                    {isOmnibusDate(timing) && <OmnibusSource />}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="std-band">
        <div className="mx-auto max-w-6xl">
          <p className="std-eyebrow mb-8">
            {dossier.coverageHeading}
          </p>
          <h2 className="std-h2 mb-14 max-w-4xl">
            {dossier.coverageIntro}
          </h2>

          <div className="mt-14 space-y-6">
            {dossier.coverageItems.map((item) => (
              <article
                key={item.title}
                className="border border-white/50 p-6 lg:p-8"
              >
                <h2 className="text-xl font-light leading-snug text-white lg:text-2xl">
                  {item.title}
                </h2>
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div>
                    <p className="text-[10px] font-light uppercase tracking-[0.18em] text-prague-gold">
                      REQUIREMENT
                    </p>
                    <p className="mt-2 text-sm font-light leading-relaxed text-prague-bone/60">
                      {item.requirement}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-light uppercase tracking-[0.18em] text-prague-gold">
                      EXFCT SOLUTION
                    </p>
                    <p className="mt-2 text-sm font-light leading-relaxed text-prague-bone/60">
                      {item.solution}
                    </p>
                  </div>
                </div>
                <p className="mt-6 border-t border-white/50 pt-4 text-xs font-light uppercase tracking-[0.15em] text-prague-gold">
                  COVERAGE: {item.coverage}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="std-band">
        <div className="mx-auto max-w-6xl">
          <p className="std-eyebrow mb-8">
            ADDITIONAL FEATURES
          </p>
          <h2 className="std-h2 mb-14">
            Structural capabilities for the full evidentiary chain.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dossier.features.map((feature) => (
              <article
                key={feature.title}
                className="border border-white/50 p-6"
              >
                <h2 className="text-sm font-light uppercase tracking-[0.12em] text-prague-gold">
                  {feature.title}
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-prague-bone/60">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="std-band">
        <div className="mx-auto max-w-6xl">
          <div className="border border-white/50 p-8 lg:p-10">
            <p className="text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
              PRICING
            </p>
            <h2 className="mt-5 text-2xl font-light text-white">
              {dossier.pricing.label}
            </h2>
            <p className="mt-4 text-sm font-light leading-relaxed text-prague-bone/60">
              Coverage is sold on the seven record tiers. Systems and seats are bundled into the
              tier; there is no per-system charge.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/50">
                    {['Tier', 'Monthly', 'Annual', 'With Clearance', 'Fit'].map((head) => (
                      <th
                        key={head}
                        className="px-4 py-3 text-xs font-light uppercase tracking-[0.12em] text-prague-gold"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RECORD_TIERS.map((tier, i) => (
                    <tr key={tier.base} className="border-b border-white/50">
                      <td className="px-4 py-3 text-sm font-light text-white">{tier.name}</td>
                      <td className="px-4 py-3 text-sm font-light text-prague-bone/60">
                        {formatUSD(tier.monthly)}/mo
                      </td>
                      <td className="px-4 py-3 text-sm font-light text-prague-bone/60">
                        {formatUSD(tier.yearly)}/yr
                      </td>
                      <td className="px-4 py-3 text-sm font-light text-prague-bone/60">
                        {formatUSD(RECORD_PLUS_TIERS[i].yearly)}/yr
                      </td>
                      <td className="px-4 py-3 text-sm font-light text-prague-bone/60">{tier.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-8 border-t border-white/50 pt-5 text-xs font-light leading-relaxed text-prague-bone/50">
              {dossier.pricing.note} Yearly billing costs ten months of the monthly price.
            </p>
            <a href="/plans" className="prague-btn mt-8">
              <span className="a-btn-line" />
              SEE PRICING →
            </a>
          </div>

          <div className="mt-12">
            <p className="mb-5 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              WHAT IS INCLUDED
            </p>
            <div className="grid gap-x-8 gap-y-3 md:grid-cols-2">
              {dossier.included.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 bg-prague-gold" />
                  <p className="text-sm font-light leading-relaxed text-prague-bone/60">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="std-band">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            {dossier.compliance.heading}
          </p>
          <p className="mt-6 text-xl font-light leading-relaxed text-prague-bone/70">
            {dossier.compliance.body}
          </p>
          <Link href="/vanguard" className={`${ctaClass} mt-10`}>
            <span className="a-btn-line" />
            BEGIN ONBOARDING
          </Link>
        </div>
      </section>

      <section className="std-band">
        <ContextRule className="mx-auto mb-16 max-w-4xl" />
        <div className="mx-auto max-w-4xl border border-white/50 p-8 text-center lg:p-12">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            {dossier.vanguard.heading}
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-base font-light leading-relaxed text-prague-bone/60">
            {dossier.vanguard.body}
          </p>
          <Link href="/vanguard" className={`${ctaClass} mt-8`}>
            <span className="a-btn-line" />
            {dossier.vanguard.ctaLabel}
          </Link>
        </div>
      </section>

      {dossier.callouts?.map((callout) => (
        <section
          key={callout.heading}
          className="border-t border-white/50 px-8 py-20 lg:px-20"
        >
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              {callout.heading}
            </p>
            <div className="mt-5 space-y-4">
              {callout.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base font-light leading-relaxed text-prague-bone/60"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <Link href={callout.cta.href} className={`${ctaClass} mt-8`}>
              <span className="a-btn-line" />
              {callout.cta.label}
            </Link>
          </div>
        </section>
      ))}

      <section className="border-t border-white/50 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            CUSTOM POLICY INGESTION
          </p>
          <p className="mt-5 text-base font-light leading-relaxed text-prague-bone/60">
            {dossier.customPolicy.body}
          </p>
          <Link href="/contact" className={`${ctaClass} mt-8`}>
            <span className="a-btn-line" />
            LEARN ABOUT DEDICATED SUBSTRATE
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/50 bg-[#050505] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-5xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: This enforcement dossier is provided for general informational
          purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a EXFCT is not a law firm and does
          not provide legal, audit, or regulatory compliance advice. Consult qualified legal counsel regarding your
          organization&apos;s specific obligations.
        </p>
      </footer>
    </main>
  )
}
