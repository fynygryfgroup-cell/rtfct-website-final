import { PageBanner } from '@/components/templates'
const horizons = [
  {
    name: "NOW",
    period: "Q3 2026",
    items: [
      "VLT Foundation",
      "Evidentiary Export",
      "Community Substrate",
      "Founder Pass",
    ],
  },
  {
    name: "NEAR",
    period: "Q4 2026-Q1 2027",
    items: [
      "Clearance Core - US State AI laws (waitlist)",
      "Clearance EU",
      "Clearance HIPAA",
      "Clearance Legal",
      "Clearance Financial",
      "White-label partner program",
    ],
  },
  {
    name: "HORIZON",
    period: "2027+",
    items: [
      "Sovereign Vault",
      "Clearance Federal (FedRAMP/CMMC/ITAR)",
      "International jurisdictions (UK, Canada, Brazil)",
      "AI agent chain-of-custody",
      "Open evidentiary standard",
    ],
  },
]

export default function RoadmapPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <PageBanner size="section" eyebrow={"Roadmap"} title={"The enforcement calendar."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/70">{"These are not projections. These are statutory dates. Every organization deploying AI in these jurisdictions will face one or more of these waves."}</p>
      </section>

      {/* SECTION 2: THREE HORIZONS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4 text-center">
            THREE HORIZONS
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Build what enforcement requires, when it requires it.
          </h2>
          <p className="text-[#FFFFFF]/60 mb-8 max-w-3xl mx-auto text-center">
            Delivery is organized against statutory pressure: foundation now,
            sector expansion near, and cross-jurisdictional coverage on the
            horizon.
          </p>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {horizons.map((horizon) => (
              <article
                key={horizon.name}
                className="border border-[#1A1A1A] bg-[#050505] p-8"
              >
                <p className="text-[#C9A227] text-xs font-light tracking-[0.18em] uppercase">
                  {horizon.name}
                </p>
                <h2 className="mt-3 text-2xl font-light text-white">
                  {horizon.period}
                </h2>
                <ul className="mt-8 space-y-4 border-t border-[#1A1A1A]/50 pt-6">
                  {horizon.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm font-light leading-relaxed text-[#FFFFFF]/70"
                    >
                      <span className="text-[#C9A227]">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: EXFCT COVERAGE POSTURE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4 text-center">
            EXFCT COVERAGE POSTURE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Coverage against each wave.
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-4 text-[#C9A227] text-xs font-light tracking-wider uppercase bg-[#050505]">REGULATORY WAVE</th>
                  <th className="p-4 text-[#C9A227] text-xs font-light tracking-wider uppercase bg-[#050505]">EXFCT COVERAGE</th>
                  <th className="p-4 text-[#C9A227] text-xs font-light tracking-wider uppercase bg-[#050505]">STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">EU AI Act - Transparency (Aug 2026)</td>
                  <td className="p-4 text-white">VLT + Clearance Core</td>
                  <td className="p-4 text-[#C9A227] font-light">PRE-ORDER · Q4 2026</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">US State AI Laws - Colorado/California (Jan 2027)</td>
                  <td className="p-4 text-white">Clearance Core</td>
                  <td className="p-4 text-[#C9A227] font-light">PRE-ORDER · Q4 2026</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">EU AI Act - High Risk (Dec 2027)</td>
                  <td className="p-4 text-white">Clearance EU</td>
                  <td className="p-4 text-[#C9A227] font-light">Early Access Q4 2026</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">EU AI Act - Safety Critical (Aug 2028)</td>
                  <td className="p-4 text-white">Clearance EU (full)</td>
                  <td className="p-4 text-white/60">On Roadmap</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">HIPAA AI Enforcement</td>
                  <td className="p-4 text-white">EXFCT HIPAA</td>
                  <td className="p-4 text-white/60">Coming Soon</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">SEC/FINRA AI Coverage</td>
                  <td className="p-4 text-white">EXFCT FINANCE</td>
                  <td className="p-4 text-white/60">Coming Soon</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">ABA AI Rules - Legal</td>
                  <td className="p-4 text-white">EXFCT LEGAL</td>
                  <td className="p-4 text-white/60">Coming Soon</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 4: BUILD PRINCIPLES */}
      <section className="py-20 px-8 lg:px-20 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4 text-center">
            BUILD PRINCIPLES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            How we build.
          </h2>
          <p className="text-[#FFFFFF]/60 mb-16 max-w-3xl mx-auto text-center">
            These principles guide every decision about what we build and when we ship it.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'DATE-DRIVEN, NOT FEATURE-DRIVEN',
                desc: 'Milestones are tied to regulatory enforcement dates, not internal targets. We ship when you need it, not when we want to.'
              },
              {
                num: '02',
                title: 'STRUCTURAL FIRST',
                desc: 'Every feature must provide structural coverage, not just aspirational governance. If it cannot be enforced at inference time, we do not build it.'
              },
              {
                num: '03',
                title: 'TAMPER-EVIDENT BY DEFAULT',
                desc: 'Every artifact, every log, every record is generated with the assumption that it will be used in litigation. No exceptions.'
              },
              {
                num: '04',
                title: 'BACKWARDS COMPATIBLE',
                desc: 'Existing customers automatically inherit new coverage. No migration required. No disruption to your evidentiary chain.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#1A1A1A] p-6 text-center">
                <p className="text-[#C9A227] text-2xl font-light mb-4">{item.num}</p>
                <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-3">{item.title}</p>
                <p className="text-sm text-[#FFFFFF]/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#C9A227] mb-12" />
          <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4">
            WAVE 2 APPROACHES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Wave 2 enforcement begins August 2, 2026.
          </h2>
          <a href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            SEE PLANS
            
          </a>
        </div>
      </section>
    </main>
  )
}
