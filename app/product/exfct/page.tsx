import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'

export const metadata: Metadata = {
  title: "exfct — Machine-Readable Artifact — EXFCT",
  description: "The native cryptographic record format. Every AI interaction captured as a self-verifying, tamper-evident record that exports as The Attestation.",
}

export default function ProductExfctPage() {
  return (
    <ProductDossier
      subtitle="Machine-Readable Artifact"
      title="exfct: The Attestation"
      whatItIs="The native cryptographic record format. Not a dashboard. Not a feature. It is the proof."
      overview={
        <p>
          Every AI interaction leaves a mark. exfct captures the complete state — input payload,
          output response, model version, policy evaluation matrix, precise UTC timestamp, and
          SHA3-256 cryptographic hash — in a unified format that proves its own structural
          integrity. It cannot be altered, retrofitted, or deleted without invalidating the entire
          hash chain. It is the native language of AI accountability. When an enterprise must
          present its operational state to a court, regulator, or internal audit committee, exfct
          exports as The Attestation — the tamper-evident presentation layer.
        </p>
      }
      features={[
        {
          term: 'Self-Verifying Structure',
          body: 'Embedded cryptographic integrity proofs built directly into the JSON-LD schema, eliminating third-party validation dependencies.',
        },
        {
          term: 'Tamper-Evident Hash Chain',
          body: 'Any alteration to a single bit of historical telemetry breaks the mathematical verification chain, alerting compliance sentries immediately.',
        },
        {
          term: 'Cross-Jurisdictional Admissibility',
          body: 'Structured to satisfy the stringent Federal Rules of Evidence (Rule 902(13)/(14) for self-authenticating electronic records), the EU AI Act Article 12 record-keeping mandates, and UK evidence frameworks.',
        },
        {
          term: 'Immutable Append-Only Filing',
          body: 'Once an exfct unit is compiled, it enters an append-only state with zero post-generation editing or deletion vectors.',
        },
        {
          term: 'The Attestation Export',
          body: 'Single-click compilation into a tamper-evident, human-readable presentation package featuring embedded cryptographic verification seals.',
        },
      ]}
      useCases={{
        heading: 'Evidentiary Use Cases',
        items: [
          {
            term: 'Litigation Defense',
            body: 'Produce the exact, unalterable record of an AI inference decision during formal discovery proceedings to refute claims of algorithmic negligence.',
          },
          {
            term: 'Statutory Regulatory Audit',
            body: 'Prove continuous, active compliance under the EU AI Act, Colorado SB 26-189, California AB 2013, and FTC enforcement mandates.',
          },
          {
            term: 'Board & Institutional Governance',
            body: 'Document model lineage, system decisions, and guardrail performance for permanent corporate memory across model migrations.',
          },
        ],
      }}
    />
  )
}
