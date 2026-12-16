import type { Metadata } from 'next'
import Link from 'next/link'
import ProductDossier from '@/components/ProductDossier'
import { SUITE_LINKS } from '@/components/ProductCtaStrip'
import { Wide } from '@/components/templates'

export const metadata: Metadata = {
  title: 'exfct: The Attestation — Cryptographic Attestation Record — EXFCT',
  description:
    'The native cryptographic record format underlying VLT, Record, Clearance, and Tribunal. Not a dashboard. Not a feature. It is the proof.',
}

export default function ProductExfctPage() {
  return (
    <ProductDossier
      subtitle="Cryptographic Attestation Record (CAR)"
      title="exfct: The Attestation"
      statusLabel="The Cryptographic Standard"
      breadcrumb={[
        { label: 'Product', href: '/product' },
        { label: 'The Standard', href: '/product#suite' },
        { label: 'exfct' },
      ]}
      whatItIs="The native cryptographic record format underlying VLT, Record, Clearance, and Tribunal. Not a dashboard. Not a feature. It is the proof."
      overview={
        <p>
          Every AI interaction and autonomous agent action leaves a verifiable mark. exfct captures the complete
          execution state — input payload, output response, model version, Clearance policy evaluation matrix,
          Tribunal tool-call adjudication, precise UTC timestamp, and SHA3-256 cryptographic hash — in a unified
          Cryptographic Attestation Record (CAR) that proves its own structural integrity. It cannot be altered,
          retrofitted, or deleted without invalidating the entire hash chain. When an enterprise must present its
          operational state to a court, regulator, or internal audit committee, exfct compiles into The
          Attestation — the tamper-evident, human-readable presentation layer.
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
          term: 'Cross-Jurisdictional Evidentiary Alignment',
          body: 'Engineered to support electronic record authentication workflows under the Federal Rules of Evidence (Rule 902(13)/(14)), EU AI Act Article 12 record-keeping mandates, and UK evidence frameworks.',
        },
        {
          term: 'Immutable Append-Only Filing',
          body: 'Once a Cryptographic Attestation Record (CAR) is compiled and sealed into the VLT, it enters an append-only state with zero post-generation editing or deletion vectors.',
        },
        {
          term: 'The Attestation Export',
          body: 'Single-click compilation into a tamper-evident, human-readable presentation package featuring embedded SHA3-256 cryptographic verification seals and Chain-of-Custody logs.',
        },
      ]}
      useCases={{
        heading: 'Evidentiary Use Cases',
        items: [
          {
            term: 'Litigation Defense',
            body: 'Produce the exact, unalterable record of an AI inference or agent execution decision during formal discovery proceedings to refute claims of algorithmic negligence.',
          },
          {
            term: 'Statutory Regulatory Audit',
            body: 'Demonstrate continuous, active compliance under the EU AI Act, Colorado SB 26-189, California AB 2013 / SB 942, and FTC enforcement mandates.',
          },
          {
            term: 'Board & Institutional Governance',
            body: 'Document model lineage, system decisions, and guardrail performance for permanent corporate memory across model migrations.',
          },
        ],
      }}
      ctaStrip={{ showSuite: false }}
    >
      <Wide heading="Explore the Four Products Powered by exfct">
        <nav aria-label="The four products" className="flex flex-wrap gap-4">
          {SUITE_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="prague-btn-bone">
              <span className="a-btn-line" />
              {l.label}
              <span className="opacity-50">&rarr;</span>
            </Link>
          ))}
          <Link href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            Licensing &amp; Plans
            <span className="opacity-50">&rarr;</span>
          </Link>
        </nav>
      </Wide>
    </ProductDossier>
  )
}
