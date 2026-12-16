import type { Metadata } from "next"
import Link from "next/link"
import CoverageMatrix from "@/components/marketing/CoverageMatrix"
import { PageBanner } from "@/components/templates"
import { ContextRule } from '@/components/standard'

export const metadata: Metadata = {
  title: "EU & UK Coverage — Enforcement — EXFCT",
  description:
    "EU AI Act, DORA, GDPR, and UK evidentiary policy-pack configurations running on EXFCT VLT, Record, Clearance (+), and Tribunal.",
}

export default function EuCoveragePage(): JSX.Element {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner
        size="sub"
        eyebrow="ENFORCEMENT · EUROPEAN UNION & UNITED KINGDOM"
        title="EU & UK COVERAGE"
        tagline="Jurisdictional policy-pack configurations running on Clearance (+), Tribunal, and VLT"
      />

      <section className="px-8 py-14 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-base font-light leading-relaxed text-white/75">
          EU AI Act, GDPR, DORA, and UK evidentiary obligations run as live jurisdictional policy-pack configurations
          on the same EXFCT Record, Clearance (+), Tribunal, and VLT architecture. Article 50 transparency rules are
          in force (August 2, 2026), with Annex III high-risk obligations scheduled for December 2, 2027 and Annex I
          safety-critical systems for August 2, 2028.
        </p>
      </section>

      <CoverageMatrix scope="eu" />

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
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: EU and UK regulatory mappings are provided for general
          informational purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a EXFCT is not a law
          firm and does not provide legal, audit, or regulatory compliance advice.
        </p>
      </footer>
    </main>
  )
}
