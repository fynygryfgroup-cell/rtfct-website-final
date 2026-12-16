import type { Metadata } from 'next'
import Link from 'next/link'
import HowToPage, { HowToSection } from '@/components/HowToPage'
import QuickstartWorkbench from '@/components/how-to/QuickstartWorkbench'

export const metadata: Metadata = {
  title: 'Interactive Quickstart — How To — EXFCT',
  description:
    'Three-stage interactive EXFCT integration flow: stack selection, Record / Clearance / Tribunal configuration diff with live CAR receipt test, and 7-day automated provisioning timeline.',
}

export default function HowToQuickstartPage() {
  return (
    <HowToPage
      eyebrow="3-Stage Integration & Provisioning Simulator"
      subtitle="Interactive Quickstart"
      title="Deploy EXFCT in Three Stages"
      source="/how-to/quickstart"
    >
      <HowToSection heading="Integration Workbench">
        <p className="mb-6 text-sm font-normal leading-relaxed text-white/75">
          Select your runtime stack, switch between Record, Clearance (+), and Tribunal execution
          modes, test a call to inspect a SHA3-256 Cryptographic Attestation Record (CAR) receipt, and
          review the Statement of Work (§ 2) provisioning milestones from namespace creation through
          Day 10 production cutover.
        </p>
        <QuickstartWorkbench />

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/portal"
            className="border border-white/50 bg-[#C9A227] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#050505] transition-colors hover:bg-white hover:border-white"
          >
            CLIENT PORTAL PREVIEW →
          </Link>
          <Link
            href="/how-to/architecture"
            className="border border-white/25 px-5 py-3 text-xs font-light uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
          >
            DEPLOYMENT ARCHITECTURE →
          </Link>
        </div>
      </HowToSection>
    </HowToPage>
  )
}
