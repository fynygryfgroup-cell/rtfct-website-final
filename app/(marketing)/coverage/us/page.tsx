import type { Metadata } from "next"
import Link from "next/link"
import CoverageMatrix from "@/components/marketing/CoverageMatrix"
import { PageBanner } from "@/components/templates"
import { ContextRule } from '@/components/standard'

export const metadata: Metadata = {
  title: "US Coverage — Enforcement — EXFCT",
  description:
    "Federal and US state policy-pack configurations running on EXFCT VLT, Record, Clearance (+), and Tribunal.",
}

export default function UsCoveragePage(): JSX.Element {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner
        size="sub"
        eyebrow="ENFORCEMENT · UNITED STATES"
        title="US FEDERAL & STATE COVERAGE"
        tagline="Jurisdictional policy-pack configurations running on Clearance (+), Tribunal, and VLT"
      />

      <section className="px-8 py-14 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-base font-light leading-relaxed text-white/75">
          US federal and state rules run as live jurisdictional policy packs on the unified EXFCT Record, Clearance
          (+), Tribunal, and VLT architecture—not separate unshipped products. Coverage spans SEC Rule 17a-4, FINRA
          3110/4511, HIPAA, California AB 2013 / SB 942 / ADMT (1,460-day employment option), Illinois HB 3773,
          Colorado SB 26-189, and Trump EO 14409 / NIST AI RMF.
        </p>
      </section>

      <CoverageMatrix scope="us" />

      <section className="px-8 py-16 text-center lg:px-20">
        <ContextRule className="mx-auto mb-16 max-w-5xl" />
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="text-sm font-normal leading-relaxed text-white/70">
            EXFCT Record, Clearance, and Tribunal provide the infrastructure-level capture, perimeter gating, and
            runtime execution controls that regulators require and your organization needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/exposure" className="prague-btn">
              <span className="a-btn-line" aria-hidden="true" />
              MAP YOUR EXPOSURE →
            </Link>
            <Link href="/plans" className="prague-btn">
              <span className="a-btn-line" aria-hidden="true" />
              LICENSING &amp; PLANS →
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/50 bg-[#050505] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-6xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: US regulatory mappings are provided for general informational
          purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a EXFCT is not a law firm and does
          not provide legal, audit, or regulatory compliance advice.
        </p>
      </footer>
    </main>
  )
}
