import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'

export const metadata: Metadata = {
  title: 'Record — Out-of-Band Inference Capture — EXFCT',
  description:
    'Passive, asynchronous capture of prompts, completions, model metadata, and lineage proofs, sealed into the VLT without runtime inference latency impact.',
}

export default function ProductRecordPage() {
  return (
    <ProductDossier
      subtitle="Out-of-Band Inference Capture"
      title="Record: Continuous Capture"
      statusLabel="Core base product · Every tier"
      breadcrumb={[
        { label: 'Product', href: '/product' },
        { label: 'The Suite', href: '/product#suite' },
        { label: 'Record' },
      ]}
      whatItIs="Passive, asynchronous telemetry ingestion that captures prompts, completions, model metadata, and lineage proofs and seals them directly into the VLT without runtime inference latency impact."
      overview={
        <p>
          Record runs out of band. It never sits in the request path, so production response times are untouched
          while every prompt, completion, model version, and lineage proof is sealed as a Cryptographic Attestation Record (CAR)
          into the VLT. Built for continuous audit trails without touching production response
          times. Record is the core base product across all tiers (Emergent through Sovereign); add Clearance (+)
          when you need inline gating and Tribunal when autonomous agents act on your behalf.
        </p>
      }
      features={[
        {
          term: 'Asynchronous Capture',
          body: 'Telemetry is ingested off the request path via webhook or SDK, without runtime inference latency impact.',
        },
        {
          term: 'Complete Interaction State',
          body: 'Captures prompts, completions, model metadata, and lineage proofs for every inference.',
        },
        {
          term: 'Sealed Into VLT',
          body: 'Every capture is compiled into a SHA3-256 hash-chained Cryptographic Attestation Record (CAR) and filed append-only into the VLT.',
        },
        {
          term: 'Model Lineage',
          body: 'Model versions and provider metadata travel with each record, preserving lineage across migrations.',
        },
      ]}
      useCases={{
        heading: 'Evidentiary Use Cases',
        items: [
          {
            term: 'Continuous Audit Trails',
            body: 'Maintain an always-on evidentiary record of production AI usage without changing how the application responds.',
          },
          {
            term: 'Regulatory Audit Response',
            body: 'Produce sealed, time-stamped interaction records on request from a regulator or internal audit committee.',
          },
          {
            term: 'Litigation Support',
            body: 'Retrieve the exact prompt, completion, and model version behind a disputed AI output.',
          },
        ],
      }}
      ctaStrip={{ current: '/product/record' }}
    />
  )
}
