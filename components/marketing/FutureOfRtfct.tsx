const GOLD = '#C9A227'
const HAIRLINE = 'rgba(255,255,255,0.15)'

export interface HorizonEntry {
  year: string
  items: { term: string; body: string }[]
}

export const HORIZONS: HorizonEntry[] = [
  {
    year: '2026',
    items: [
      {
        term: 'Clearance GA',
        body: 'Inference-time enforcement leaves the waitlist and enters general availability, where it is priced for the first time, so a policy is evaluated as the call is made rather than reconstructed afterwards.',
      },
      {
        term: 'Expanded Policy Packs',
        body: 'Coverage widens as new statutes commence, and it arrives inside the existing subscription rather than as a priced module.',
      },
    ],
  },
  {
    year: '2027',
    items: [
      {
        term: 'AI-Powered Compliance',
        body: 'The evidence base becomes the input: the platform reads its own ledger to surface drift, gaps, and the exposures a quarterly review would miss.',
      },
      {
        term: 'Unified Dashboard',
        body: 'One operational surface across every system, jurisdiction, and vault, so a general counsel and an engineer read the same state.',
      },
    ],
  },
  {
    year: '2028',
    items: [
      {
        term: 'Partner Ecosystem',
        body: 'Distribution through firms that already hold the client relationship, carrying the standard under their own brand.',
      },
      {
        term: 'Edge and IoT Compliance (UDBP)',
        body: 'The artifact extends to mobile, sensor, and autonomous nodes through the delegation boundary protocol, offline-first.',
      },
    ],
  },
]

// "What EXFCT will become" — the three delivery horizons. Regulatory deadlines
// live on /roadmap; this is the product line, not the enforcement calendar.
export default function FutureOfRtfct() {
  return (
    <section className="px-8 lg:px-20 pb-12 max-w-5xl">
      <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">
        What EXFCT will become
      </h2>
      <p className="text-base font-normal text-white/70 leading-relaxed max-w-3xl mb-10">
        The standard does not stop at the record. Each horizon below is a product commitment, and
        every one of them lands inside the tier a licensee already holds.
      </p>
      <div className="max-w-3xl">
        {HORIZONS.map((h) => (
          <div key={h.year} className="border-t pt-6 pb-2" style={{ borderColor: HAIRLINE }}>
            <p className="text-[13px] uppercase tracking-[0.2em] mb-5" style={{ color: GOLD }}>
              {h.year}
            </p>
            <dl>
              {h.items.map((i) => (
                <div key={i.term} className="pb-5">
                  <dt className="text-[13px] uppercase tracking-[0.12em] mb-2 text-white">
                    {i.term}
                  </dt>
                  <dd className="text-sm font-normal text-white/70 leading-relaxed">{i.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
