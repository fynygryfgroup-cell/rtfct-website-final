import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Past Milestones — Roadmap — EXFCT",
  description: "Delivered EXFCT milestones: the evidence substrate, cryptographic ledger, and first jurisdiction policy waves.",
}

export default function RoadmapPastMilestonesPage() {
  return (
    <SubPage
      kicker="Roadmap"
      title="Past Milestones"
      intro="What is already shipped. The foundations of structural compliance, delivered and in production."
      sections={[{"heading":"Evidence Substrate","body":"The core EXFCT record layer — every AI interaction captured as a structured, signed event."},{"heading":"Cryptographic Ledger","body":"SHA3-256 signing and chaining, producing tamper-evident artifacts with verifiable integrity."},{"heading":"First Policy Waves","body":"Initial versioned enforcement rulesets mapping EU and Colorado requirements to concrete controls."},{"heading":"Sovereign Vault v1","body":"Isolated single-tenant infrastructure with parent/sub-vault provisioning for premium licensees."}]}
    />
  )
}
