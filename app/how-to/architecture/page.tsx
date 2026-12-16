import type { Metadata } from 'next'
import Link from 'next/link'
import HowToPage, { HowToSection } from '@/components/HowToPage'
import ArchitectureDiagram from '@/components/how-to/ArchitectureDiagram'

export const metadata: Metadata = {
  title: 'Deployment Architecture — How To — EXFCT',
  description:
    'Zero-contact ingestion architecture across Client App / Agent, Clearance Gateway, Tribunal Runtime Guard, and the VLT SHA3-256 ledger, plus Structural Infrastructure vs. Conventional Governance SaaS.',
}

const HAIRLINE = 'rgba(255,255,255,0.5)'

const COMPARISON_ROWS: {
  dimension: string
  saas: string
  exfct: string
}[] = [
  {
    dimension: 'Enforcement Point',
    saas: 'Post-hoc questionnaires & manual audits',
    exfct: 'Inline at inference (Clearance) & tool execution (Tribunal)',
  },
  {
    dimension: 'Evidentiary Integrity',
    saas: 'Editable database rows & CSV exports',
    exfct: 'Append-only SHA3-256 VLT ledger & self-verifying CARs',
  },
  {
    dimension: 'Cryptographic Custody',
    saas: 'Vendor holds decryption keys',
    exfct: 'Customer-managed keys (BYOK / HSM) & zero-knowledge option',
  },
  {
    dimension: 'Integration Footprint',
    saas: 'Heavy custom SDK instrumentation',
    exfct: 'Base-URL proxy swap & lightweight webhook/MCP hooks',
  },
  {
    dimension: 'Retention Guarantee',
    saas: 'Configurable log rotation',
    exfct: 'Statutory 1,095-day (3-yr) & 1,460-day (4-yr) retention floors',
  },
]

export default function HowToArchitecturePage() {
  return (
    <HowToPage
      eyebrow="Zero-Contact Ingestion & Structural Architecture"
      subtitle="Deployment Architecture"
      title="Structural Infrastructure for Verifiable AI Governance"
      source="/how-to/architecture"
    >
      <HowToSection heading="Zero-Contact Ingestion Flow">
        <p className="mb-6 text-sm font-normal leading-relaxed text-white/75">
          EXFCT operates as structural infrastructure aligned with MSA § 2.3 (Sovereign Steward &amp;
          Managed Service Architecture). Record captures telemetry out-of-band without runtime
          inference latency impact; Clearance (+) evaluates prompts and responses inline at the
          perimeter; Tribunal governs autonomous tool execution; and VLT persists SHA3-256
          hash-chained Cryptographic Attestation Records (CARs) under customer-managed custody.
        </p>
        <ArchitectureDiagram />
      </HowToSection>

      <section className="max-w-5xl px-8 pb-12 lg:px-20">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A227]">
          ARCHITECTURAL COMPARISON · MSA § 2.3
        </p>
        <h2 className="mt-2 mb-6 text-sm font-light uppercase tracking-[0.2em] text-white">
          STRUCTURAL INFRASTRUCTURE VS. CONVENTIONAL GOVERNANCE SAAS
        </h2>
        <div className="overflow-x-auto border border-white/50">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#050505]">
                {[
                  'Architectural Dimension',
                  'Conventional Governance SaaS',
                  'EXFCT Structural Infrastructure',
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-5 py-4 align-top text-[11px] font-light uppercase tracking-[0.14em] text-[#C9A227]"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="bg-[#050505]">
                  <th
                    scope="row"
                    className="px-5 py-5 align-top text-xs font-light uppercase tracking-[0.12em] text-white"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {row.dimension}
                  </th>
                  <td
                    className="px-5 py-5 align-top text-sm font-normal leading-relaxed text-white/60"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {row.saas}
                  </td>
                  <td
                    className="px-5 py-5 align-top text-sm font-normal leading-relaxed text-white/90"
                    style={{ borderBottom: `1px solid ${HAIRLINE}` }}
                  >
                    {row.exfct}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/how-to/quickstart"
            className="border border-white/50 bg-[#C9A227] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#050505] transition-colors hover:bg-white hover:border-white"
          >
            INTERACTIVE QUICKSTART →
          </Link>
          <Link
            href="/portal"
            className="border border-white/25 px-5 py-3 text-xs font-light uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
          >
            EXPLORE CLIENT PORTAL →
          </Link>
        </div>
      </section>
    </HowToPage>
  )
}
