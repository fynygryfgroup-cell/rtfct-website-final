import Link from 'next/link'
import ProductCtaStrip from '@/components/ProductCtaStrip'
import ProductStackSwitcher from '@/components/ProductStackSwitcher'

// Static Product page surface below the hero: the four canonical products
// (MSA Section 1.7), the partner track, and platform evolution. Pricing lives
// on /plans; this page is discovery only.
interface ProductEntry {
  index: string
  name: string
  subtitle: string
  status: string
  body: string
  availability: string
  href: string
  layers?: { name: string; tier: string; body: string }[]
}

const PRODUCTS: ProductEntry[] = [
  {
    index: '01',
    name: 'VLT',
    subtitle: 'Verified Ledger Trail — The Evidentiary Storage Substrate',
    status: 'Included on every tier',
    body: 'Append-only, SHA3-256 cryptographically sealed storage and Merkle attestation engine. Jurisdiction-aware retention defaults to 1,095 days (3 years) across all tiers and extends to 1,460 days (4 years) for California ADMT employment rules, or scales to HIPAA, SOX, and DORA statutory windows.',
    availability: 'Included standard across all tiers (Emergent through Sovereign).',
    href: '/product/vlt',
  },
  {
    index: '02',
    name: 'Record',
    subtitle: 'Out-of-Band Inference Capture',
    status: 'Core base product',
    body: 'Passive, asynchronous telemetry ingestion that captures prompts, completions, model metadata, and lineage proofs and seals them directly into the VLT without runtime inference latency impact. Built for continuous audit trails without touching production response times.',
    availability: 'Core base product across all tiers (Emergent through Sovereign).',
    href: '/product/record',
  },
  {
    index: '03',
    name: 'Clearance',
    subtitle: 'Inline Perimeter Policy Clearance Gateway',
    status: 'Inline Perimeter Clearance Gateway · Generally Available',
    body: 'Active reverse-proxy perimeter gateway that evaluates inbound prompts and outbound completions against live jurisdictional policy packs prior to delivery. Supports real-time PII/PHI redaction, blocking rules, human-in-the-loop review holds, and automated provenance tagging — deployed via a simple base-URL change with custom YAML/JSON policy packs.',
    availability: 'Available as an integrated add-on (Clearance (+)) across all five tiers, +$2,000/mo to +$15,000/mo.',
    href: '/product/clearance',
  },
  {
    index: '04',
    name: 'Tribunal',
    subtitle: 'Runtime Autonomous Agent Execution Guard',
    status: 'Runtime Agent Execution Guard · Available on Firm, Enterprise & Sovereign',
    body: 'Embedded execution guard operating inside autonomous agent loops to evaluate and gate proposed tool invocations, database writes, memory mutations, and sub-agent delegations before they execute. Engineered around three escalating governance layers matched to agent autonomy and causal chain depth:',
    availability: 'Clearance governs a single turn at the perimeter; Tribunal governs the multi-step, stateful agent loop.',
    href: '/product/tribunal',
    layers: [
      {
        name: 'Layer 1 · Observe',
        tier: 'Firm — $3,500/mo',
        body: 'Passive causal-graph reconstruction and anomaly telemetry for human-in-the-loop agents (up to 6 causal steps P95 · 10 concurrent traces).',
      },
      {
        name: 'Layer 2 · Enforce',
        tier: 'Enterprise — $5,000/mo',
        body: 'Active inline pre-action gating and human-approval holds for semi-autonomous agents (7–20 causal steps P95 · 11–50 concurrent threads).',
      },
      {
        name: 'Layer 3 · Orchestrate',
        tier: 'Sovereign — Included',
        body: 'Full multi-agent causal graph governance across branching sub-agent delegations and dedicated single-tenant control planes (21+ causal steps · 51+ concurrent threads).',
      },
    ],
  },
]

const EVOLUTION = [
  {
    term: 'Continuous Jurisdictional Rulebook Expansion',
    body: 'As new statutory obligations take force — including Colorado SB 26-189 (January 2027) and EU AI Act Annex III high-risk mandates (December 2027) — updated policy packs deploy directly into Clearance and Tribunal rule engines.',
  },
  {
    term: 'Automated Ledger Drift & Posture Intelligence',
    body: 'Continuous analysis across VLT evidentiary chains surfaces policy drift, unmonitored model endpoints, and retention gaps before regulatory audits occur.',
  },
  {
    term: 'Autonomous Multi-Agent Orchestration',
    body: 'Expanding Tribunal’s causal-graph engine across deeper cross-system agent workflows, sub-agent delegations, and sovereign single-tenant deployments.',
  },
  {
    term: 'Extended Edge & Endpoint Attestation',
    body: 'Extending Cryptographic Attestation Record (CAR) signing and offline-first VLT filing to dedicated enterprise edge environments.',
  },
]

const EYEBROW = 'text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4'
const H2 = 'text-3xl lg:text-5xl font-light uppercase mb-8 leading-tight'

export default function ProductSections() {
  return (
    <>
      {/* THE SUITE — the four canonical products */}
      <section id="suite" className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className={EYEBROW}>The Suite</p>
            <h2 className={H2}>One standard. Capture, store, gate, adjudicate.</h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              Every interaction, policy decision, and agent action across the EXFCT platform is sealed as a
              self-verifying <Link href="/product/exfct" className="text-[#E6CE7E] hover:text-white">Cryptographic Attestation Record (CAR)</Link> —
              cryptographically chained so no record can be altered or deleted without invalidating the proof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRODUCTS.map((p) => (
              <article
                key={p.name}
                className={`border border-white/50 p-8 flex flex-col transition-colors duration-300 hover:border-[#C9A227]/50 ${
                  p.layers ? 'md:col-span-2' : ''
                }`}
              >
                <p className="text-[#C9A227] text-xs font-light tracking-[0.18em] uppercase mb-3">
                  {p.index} · {p.subtitle}
                </p>
                <h3 className="text-2xl font-light uppercase mb-4">{p.name}</h3>
                <p className="self-start mb-5 px-2 py-1 text-[10px] tracking-[0.14em] uppercase border border-white/500 text-[#C9A227]">
                  {p.status}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">{p.body}</p>
                {p.layers && (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-white/50">
                    {p.layers.map((l) => (
                      <div key={l.name} className="p-5 border-b md:border-b-0 md:border-l first:md:border-l-0 border-white/50">
                        <p className="text-xs uppercase tracking-[0.14em] text-white mb-1">{l.name}</p>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#C9A227] mb-3">{l.tier}</p>
                        <p className="text-sm text-white/60 leading-relaxed">{l.body}</p>
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-6 text-xs text-white/50 leading-relaxed flex-grow">
                  <span className="uppercase tracking-[0.14em] text-white/70">Availability: </span>
                  {p.availability}
                </p>
                <Link
                  href={p.href}
                  className="group mt-8 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#C9A227]"
                >
                  Explore {p.name}
                  <span className="opacity-50 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE STACK — interactive 4-layer switcher */}
      <section className="std-band">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <p className={EYEBROW}>The Stack</p>
            <h2 className={H2}>Four layers. One proof format.</h2>
          </div>
          <ProductStackSwitcher />
        </div>
      </section>

      {/* PARTNER DISTRIBUTION — replaces the legacy White-Label card */}
      <section className="std-band">
        <div className="max-w-4xl mx-auto border border-white/50 p-10 lg:p-14 text-center">
          <p className={EYEBROW}>Channel &amp; Ecosystem Distribution — Lift As We Climb</p>
          <h2 className="std-h2 mb-14">White-Label Partner Track</h2>
          <p className="text-base text-white/60 leading-relaxed mb-8">
            Consultancies, MSPs, and platforms embed EXFCT under their own brand and CNAME domain while CIVITAS GROUP LLC
            maintains independent cryptographic custody of the VLT ledger (Powered by EXFCT). Unlock full white-label portal
            provisioning and 20% wholesale margins with an approved Partner Agreement.
          </p>
          <Link href="/partners" className="prague-btn">
            <span className="a-btn-line" />
            Request Partner Schedule
            <span className="opacity-50">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* PLATFORM EVOLUTION — replaces the legacy 2026–2028 roadmap */}
      <section id="evolution" className="py-20 px-8 lg:px-20 scroll-mt-32">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <p className={EYEBROW}>Platform Evolution &amp; Statutory Coverage</p>
            <h2 className={H2}>Engineered for incoming enforcement waves.</h2>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-2 border border-white/50">
            {EVOLUTION.map((e, i) => (
              <div
                key={e.term}
                className={`p-8 border-white/50 ${i % 2 ? 'md:border-l' : ''} ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'md:border-t-0' : ''}`}
              >
                <dt className="text-[13px] uppercase tracking-[0.12em] text-[#C9A227] mb-3">{e.term}</dt>
                <dd className="text-sm text-white/60 leading-relaxed">{e.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProductCtaStrip showSuite={false} />
    </>
  )
}
