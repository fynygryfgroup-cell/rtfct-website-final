import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Evidence Docket — EXFCT',
  description: 'The EXFCT evidence docket: proof pack artifacts, ledger specifications, and the sample contractual record.',
}

const GOLD = '#C9A227'

const DOCKET = [
  {
    heading: 'Proof Pack',
    body: 'The downloadable artifact set an auditor or opposing counsel would ask for: the ledger specification, the retention anchor, and the sample contractual record below.',
  },
  {
    heading: 'Ledger Specification',
    body: 'SHA3-256 signing and chaining over every captured inference event, producing tamper-evident artifacts whose integrity is verifiable without EXFCT.',
  },
  {
    heading: 'Retention Anchor',
    body: 'A 1,095-day (three-year) retention window on every record by design. It meets Colorado SB 26-189’s three-year requirement and exceeds the EU AI Act’s six-month minimum; HIPAA, DORA and SOX windows are longer and are supplemented.',
  },
  {
    heading: 'Jurisdiction Mapping',
    body: 'Each policy wave states which obligations it satisfies, so a record can be traced from an inference call to the specific rule it evidences.',
  },
]

export default function EvidenceDocketPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif] min-h-full">
      <PageBanner size="sub" eyebrow={"Resources"} title={"The Evidence Docket"} />
      <section className="px-8 lg:px-20 pt-16 pb-12 max-w-5xl">
        
        
        <p className="mx-auto text-center text-lg font-normal text-white/70 max-w-3xl leading-relaxed">
          Everything EXFCT produces is designed to be handed to a regulator, an auditor, or a court
          without translation. The docket is where those artifacts and their specifications live.
        </p>
      </section>

      <section className="px-8 lg:px-20 pb-16">
        <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {DOCKET.map((s) => (
            <div key={s.heading} className="border-t pt-6" style={{ borderColor: 'rgba(201,162,39,0.35)' }}>
              <h2 className="text-lg font-light uppercase mb-4 leading-snug" style={{ color: GOLD }}>
                {s.heading}
              </h2>
              <p className="text-sm font-normal text-white/70 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-5xl p-6" style={{ background: '#050505', border: '1px solid rgba(255,255,255,0.5)' }}>
          <p className="text-[12px] uppercase tracking-[0.14em] mb-4" style={{ color: GOLD }}>
            Contract documents
          </p>
          <p className="text-sm text-white/70">
            Master services, service level, and white label agreements are issued directly during
            onboarding rather than published here.{' '}
            <Link href="/plans" className="underline" style={{ color: GOLD }}>
              Start with a plan
            </Link>
            .
          </p>
          <p className="text-sm text-white/70 mt-6">
            Enforcement analysis lives in{' '}
            <Link href="/docket" className="underline" style={{ color: GOLD }}>
              the Docket
            </Link>
            : Statutory Autopsies of actual AI enforcement actions, with the log structure that
            would have answered the examiner.
          </p>
          <p className="text-sm text-white/70 mt-6">
            Vault specifications are documented on the{' '}
            <Link href="/product/vlt" className="underline" style={{ color: GOLD }}>
              VLT product page
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  )
}
