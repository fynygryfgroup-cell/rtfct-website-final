import type { Metadata } from 'next'
import Link from 'next/link'
import HowToPage, { HowToSection } from '@/components/HowToPage'
import PortalPreview from '@/components/how-to/PortalPreview'

export const metadata: Metadata = {
  title: 'Client Portal — EXFCT',
  description:
    'Interactive preview of the EXFCT Client Portal: VLT Ledger Explorer, Clearance Policy Packs, Tribunal Decisions Log, 1-Click Attestation Export, and Usage & Hard Circuit-Breaker Caps.',
}

export default function ClientPortalPage() {
  return (
    <HowToPage
      eyebrow="Forensic Console & Evidence Operations"
      subtitle="Client Portal"
      title="EXFCT Client Portal"
      source="/portal"
      pricingCta={false}
    >
      <HowToSection heading="Interactive Portal Preview">
        <p className="mb-6 text-sm font-normal leading-relaxed text-white/75">
          Engineered for General Counsel, CISOs, and system auditors, the EXFCT Client Portal
          surfaces hash-chained VLT records, live Clearance (+) policy packs, Tribunal tool-call
          decisions, single-click attestation exports, and hard circuit-breaker usage caps.
        </p>

        {/* Primary Dual CTAs */}
        <div className="mb-8 flex flex-wrap gap-3">
          <a
            href="https://portal.exfct.com/account/login"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/50 bg-[#C9A227] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#050505] transition-colors hover:bg-white hover:border-white"
          >
            LAUNCH CLIENT PORTAL →
          </a>
          <Link
            href="/plans#sandbox"
            className="border border-white/25 px-6 py-3.5 text-xs font-light uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
          >
            REQUEST SANDBOX ACCESS →
          </Link>
        </div>

        <PortalPreview />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/50 pt-6 text-xs text-white/60">
          <span>
            Need deployment documentation or gateway configuration diffs before logging in?
          </span>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/how-to/quickstart"
              className="uppercase tracking-[0.14em] text-[#C9A227] hover:text-white"
            >
              INTERACTIVE QUICKSTART →
            </Link>
            <Link
              href="/how-to/architecture"
              className="uppercase tracking-[0.14em] text-white/75 hover:text-[#C9A227]"
            >
              DEPLOYMENT ARCHITECTURE →
            </Link>
          </div>
        </div>
      </HowToSection>
    </HowToPage>
  )
}
