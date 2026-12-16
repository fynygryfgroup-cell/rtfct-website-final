import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'

export const metadata: Metadata = {
  title: "White-Label — Partner Distribution — EXFCT",
  description: "Cooperative distribution. Resell EXFCT under your brand; the Cryptographic Attestation Record never leaves our cryptographic perimeter.",
}

export default function ProductWhiteLabelPage() {
  return (
    <ProductDossier
      subtitle="Partner Distribution"
      title="Powered by EXFCT"
      whatItIs="Resell EXFCT under your brand. You manage the client relationship. We manage the process. Cooperative distribution."
      overview={
        <p>
          White-Label is not infrastructure outsourcing — it is cooperative distribution. You offer
          enterprise-grade AI governance to your clients under your firm&rsquo;s brand identity.
          Every surface — management portals, compliance reports, and client-facing dashboards —
          carries your logo, your custom color palette, and your domain. CIVITAS GROUP LLC manages the
          underlying execution layer: the inference interception, exfct compilation, VLT vault
          filing, and attestation rendering. The Cryptographic Attestation Record never leaves our
          cryptographic perimeter. Your clients see your brand. We manage the engine.
          &ldquo;Powered by EXFCT&rdquo; appears in the footer as a non-negotiable co-brand seal.
          You invoice your clients; we invoice you at wholesale rates.
        </p>
      }
      features={[
        {
          term: 'Complete Surface Customization',
          body: 'Total brand application — logo, custom domain, and CSS palette — across all client-facing software surfaces.',
        },
        {
          term: 'Multi-Tenant Partner Management',
          body: 'Advanced administrative tools providing sub-account provisioning, client usage tracking, and automated wholesale billing oversight.',
        },
        {
          term: 'Logical Process Isolation',
          body: 'Client data and administrative access are strictly partitioned, while the underlying exfct remains securely anchored in our cryptographic vault.',
        },
        {
          term: 'Cryptographic Co-Brand Lock',
          body: 'Non-removable, non-negotiable "Powered by EXFCT" verification footer lock rendered on all exports and interfaces.',
        },
        {
          term: 'Cooperative Revenue Mechanics',
          body: 'Partners set retail pricing independently while benefiting from predictable wholesale interaction pricing.',
        },
        {
          term: 'Branded Attestation Exports',
          body: 'Client evidence dockets feature the partner\u2019s official firm header alongside CIVITAS GROUP LLC cryptographic verification signatures.',
        },
      ]}
      callout={{
        heading: 'Critical Architectural Requirement',
        body: (
          <p>
            The exfct (Cryptographic Attestation Record) never leaves our vault perimeter under any
            White-Label deployment. The partner retains 100% control over the client relationship,
            retail billing, and front-end experience. CIVITAS GROUP LLC retains exclusive custody over the
            interception engine, exfct generation, and VLT filing layer.
          </p>
        ),
      }}
      useCases={{
        heading: 'Partner Use Cases',
        items: [
          {
            term: 'Enterprise Consulting Firms',
            body: 'Embed turn-key AI compliance and governance practices into enterprise client offerings without building internal software infrastructure.',
          },
          {
            term: 'Law Firms & Regulatory Practices',
            body: 'Provide forensic AI auditing, litigation support, and regulatory readiness services under the firm\u2019s brand name.',
          },
          {
            term: 'Managed Service Providers (MSPs)',
            body: 'Integrate active AI guardrails and audit logging directly into managed security service suites.',
          },
          {
            term: 'Vertical SaaS Platforms',
            body: 'Native embedding of compliant AI audit logging into specialized legal, financial, or healthcare software platforms.',
          },
        ],
      }}
    />
  )
}
