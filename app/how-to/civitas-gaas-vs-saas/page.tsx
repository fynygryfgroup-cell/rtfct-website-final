import type { Metadata } from 'next'
import HowToPage, { HowToSection } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Civitas GaaS vs SaaS — How To — EXFCT",
  description: "Governance-as-a-Service: data sovereignty by design. Hosted edge gateway, cryptographic attestations.",
}

const HAIRLINE = 'rgba(255,255,255,0.15)'

const ROWS: { dimension: string; saas: string; gaas: string }[] = [
  {
    dimension: 'Data Boundary',
    saas: 'Ingests and stores raw payload data on third-party servers.',
    gaas: 'Zero-payload storage: payload stays on your servers; only cryptographic hashes enter the vault.',
  },
  {
    dimension: 'Deployment',
    saas: 'Installed agents and months of integration work.',
    gaas: 'Edge native: an OpenAI-compatible gateway on Cloudflare’s network; one base-URL change.',
  },
  {
    dimension: 'Pricing Model',
    saas: 'User seat licenses plus inflated compute markups.',
    gaas: 'Predictable infrastructure pricing: base gateway plus per-system fixed rate.',
  },
  {
    dimension: 'Evidentiary Weight',
    saas: 'Simple application log files (easily altered).',
    gaas: 'Cryptographic attestations: SHA3-256 hash-chained, time-locked court evidence.',
  },
]

export default function HowToCivitasGaasVsSaasPage() {
  return (
    <HowToPage
      eyebrow="Civitas GaaS vs. Traditional SaaS"
      subtitle="Architectural Comparison"
      title="Governance-as-a-Service: Data Sovereignty by Design"
      source="/how-to/civitas-gaas-vs-saas"
    >
      <HowToSection heading="Overview">
        <p>
          Most SaaS vendors ask you to trust them with your data. They ingest your logs, process
          your customer interactions on their servers, and store your secrets in their database. For
          enterprise AI governance, this creates massive new regulatory liabilities. CIVITAS
          operates on a Governance-as-a-Service (GaaS) model.
        </p>
      </HowToSection>

      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">
          Technical Comparison Matrix
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                {['Dimension', 'Traditional SaaS Vendors', 'CIVITAS GaaS Architecture'].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="align-top py-4 pr-6 text-[11px] uppercase tracking-[0.12em] font-light text-[#C9A227]"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.dimension}>
                  <th
                    scope="row"
                    className="align-top py-5 pr-6 text-[12px] uppercase tracking-[0.12em] font-light text-white"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {r.dimension}
                  </th>
                  <td
                    className="align-top py-5 pr-6 text-sm text-white/60 leading-relaxed"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {r.saas}
                  </td>
                  <td
                    className="align-top py-5 text-sm text-white/80 leading-relaxed"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {r.gaas}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </HowToPage>
  )
}
