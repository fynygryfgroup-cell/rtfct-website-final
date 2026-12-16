import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'
import ProductDemandAction from '@/components/ProductDemandAction'

export const metadata: Metadata = {
  title: "Boundary — Universal Device Boundary Protocol — EXFCT",
  description: "UDBP extends the exfct standard to mobile, IoT, and edge devices. Offline-first. Queue and sync.",
}

export default function ProductBoundaryPage() {
  return (
    <ProductDossier
      subtitle="Edge & Mobile Boundary Protocol"
      title="Universal Device Boundary Protocol"
      statusLabel="Roadmap"
      whatItIs="Extend the exfct standard to mobile, IoT, and edge devices. Offline-first. Queue and sync."
      overview={
        <p>
          AI execution is moving beyond centralized cloud data centers. It resides in mobile phones,
          connected automobiles, bedside medical equipment, and automated factory floors. UDBP
          extends the exfct standard to every edge node. Mobile applications, IoT sensor arrays, and
          autonomous machines generate local rtfcts and file them to VLT. Built offline-first, UDBP
          queues records locally and synchronizes upon reconnection without degrading the
          cryptographic standard.
        </p>
      }
      features={[
        {
          term: 'Mobile Boundary Enforcement',
          body: 'Native iOS and Android SDK wrappers providing low-overhead local telemetry capture.',
        },
        {
          term: 'IoT & Embedded Sensor Telemetry',
          body: 'Direct deployment across industrial, automotive, and medical hardware platforms.',
        },
        {
          term: 'Local Edge Compute Integration',
          body: 'Local policy evaluation and cryptographic signing without requiring cloud round-trips.',
        },
        {
          term: 'Offline-First Resilience',
          body: 'Cryptographic local queuing engine that secures records during connectivity dropouts and syncs automatically when online.',
        },
        {
          term: 'Uncompromised Cryptographic Standard',
          body: 'Identical exfct structure and SHA3-256 hash-chaining used across both edge nodes and cloud data centers.',
        },
      ]}
      useCases={{
        heading: 'Edge Use Cases',
        items: [
          {
            term: 'Medical Diagnostic Hardware',
            body: 'Preserve immutable records of bedside AI clinical diagnostic recommendations for medical oversight.',
          },
          {
            term: 'Automotive & Autonomous Systems',
            body: 'Log real-time autonomous driving policy evaluations and edge decisions during operation.',
          },
          {
            term: 'Industrial IoT Systems',
            body: 'Audit autonomous AI operational adjustments across smart manufacturing facilities and robotics.',
          },
        ],
      }}
      actions={
        <ProductDemandAction
          action={{
            kind: 'notify',
            label: 'Notify Me',
            product: 'boundary',
            thanks: 'Thank you. We will notify you when Boundary enters general availability.',
          }}
        />
      }
    />
  )
}
