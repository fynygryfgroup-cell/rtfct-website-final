import type { Metadata } from 'next'
import Link from 'next/link'
import PricingCta from '@/components/marketing/PricingCta'
import {
  RegulationRegistryBanner,
  ResourceHeader,
} from '@/components/resources/ResourceChrome'
import { formatDate, getDocketEntries } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Enforcement Docket — Intelligence — EXFCT',
  description:
    'Unified EXFCT Enforcement Docket: primary-source statutory autopsies paired with VLT proof-pack specifications, ledger standards, and retention anchors.',
}

const PROOF_PACK_SPECS = [
  {
    heading: 'PROOF PACK',
    body: 'The downloadable artifact set an auditor, examiner, or opposing counsel requests: the VLT ledger specification, statutory retention anchor, and canonical contractual reference documents.',
  },
  {
    heading: 'LEDGER SPECIFICATION',
    body: 'SHA3-256 signing and append-only hash chaining over every captured inference event and agent execution decision, producing Cryptographic Attestation Records (CARs) whose integrity is independently verifiable offline.',
  },
  {
    heading: 'RETENTION ANCHOR',
    body: 'A 1,095-day (3-year) statutory retention floor across all paid tiers by design, with a 1,460-day (4-year) employment option for California ADMT and extended retention for HIPAA, DORA, and SOX windows.',
  },
  {
    heading: 'JURISDICTION MAPPING',
    body: 'Each policy pack maps enforcement obligations directly to Clearance inline gates and Tribunal runtime execution controls, linking every inference record to the governing rule.',
  },
]

export default function EnforcementDocketPage() {
  const entries = getDocketEntries()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[{ label: 'Intelligence', href: '/resources' }, { label: 'Enforcement Docket' }]}
        kicker="Intelligence"
        title="Enforcement Docket"
        intro="Primary-source statutory autopsies of real AI enforcement actions paired with EXFCT proof-pack specifications and VLT retention anchors."
      />

      <section className="px-8 pb-20 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
            STATUTORY AUTOPSIES
          </p>
          <h2 className="std-h2 mb-14">
            WHAT THE REGULATOR ASKED — AND WHAT THE RECORD SHOULD HAVE SHOWN
          </h2>

          <div className="space-y-6">
            {entries.map((entry) => (
              <article
                key={entry.slug}
                className="border border-white/50 bg-[#050505] p-8 transition-colors hover:border-[#C9A227]"
              >
                <div className="mb-3 flex flex-wrap items-center gap-4 text-[10px] font-light uppercase tracking-[0.2em]">
                  <span className="text-[#C9A227]">DOCKET NO. {entry.docketNumber}</span>
                  <span className="text-white/45">{formatDate(entry.docketDate)}</span>
                  {entry.enforcementBody && <span className="text-white/55">{entry.enforcementBody}</span>}
                </div>
                <h3 className="mb-3 text-xl font-light uppercase leading-snug text-white">
                  <Link href={`/resources/docket/${entry.slug}`} className="hover:text-[#C9A227]">
                    {entry.headline}
                  </Link>
                </h3>
                <p className="mb-6 text-sm font-normal leading-relaxed text-white/65">{entry.summary}</p>
                <Link
                  href={`/resources/docket/${entry.slug}`}
                  className="text-xs font-light uppercase tracking-[0.16em] text-[#C9A227] hover:text-white"
                >
                  READ THE AUTOPSY →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/50 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
            EVIDENCE DOCKET SPECIFICATIONS
          </p>
          <h2 className="std-h2 mb-14">
            PROOF PACK &amp; LEDGER STANDARDS
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROOF_PACK_SPECS.map((spec) => (
              <div key={spec.heading} className="border-t border-white/50 pt-6">
                <h3 className="mb-3 text-base font-light uppercase tracking-[0.12em] text-[#C9A227]">
                  {spec.heading}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-white/70">{spec.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 border border-white/50 bg-[#050505] p-6 space-y-4">
            <p className="text-xs font-light uppercase tracking-[0.16em] text-[#C9A227]">
              REFERENCE CONTRACT &amp; ARCHITECTURE LINKS
            </p>
            <p className="text-sm font-normal leading-relaxed text-white/70">
              Review public procurement reference copies of the{' '}
              <Link href="/legal/msa" className="text-[#C9A227] underline">
                Master Services Agreement
              </Link>
              ,{' '}
              <Link href="/legal/sla" className="text-[#C9A227] underline">
                Service Level Addendum
              </Link>
              ,{' '}
              <Link href="/trust/security" className="text-[#C9A227] underline">
                Security &amp; Cryptographic Architecture
              </Link>
              , and{' '}
              <Link href="/product/vlt" className="text-[#C9A227] underline">
                VLT Ledger Specifications
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <RegulationRegistryBanner />

      <PricingCta
        heading="Prepare the record before the inquiry arrives."
        label="Licensing & Plans"
        secondary={{ label: 'Map Your Exposure', href: '/exposure' }}
      />
    </main>
  )
}
