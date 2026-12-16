import type { Metadata } from "next"
import Link from "next/link"
import { PageBanner } from "@/components/templates"
import { ContextRule } from '@/components/standard'

export const metadata: Metadata = {
  title: "Enforcement Calendar — EXFCT",
  description:
    "Active and upcoming statutory AI enforcement waves (2026–2028) mapped directly to EXFCT VLT, Record, Clearance (+), and Tribunal.",
}

const ENFORCEMENT_WAVES = [
  {
    wave: "WAVE 1 · JANUARY 1, 2026 — IN FORCE",
    mandates:
      "California AB 2013 (training-data disclosure), Illinois HB 3773 (AI employment notice), and updated CCPA ADMT rules.",
    coverage: "Generally Available — Record + VLT (1,095-day ledger) + Clearance Policy Packs",
  },
  {
    wave: "WAVE 2 · AUGUST 2, 2026 — IN FORCE",
    mandates:
      "EU AI Act Article 50 transparency & watermarking obligations and California SB 942 content provenance.",
    coverage: "Generally Available — Clearance Inline Provenance Tagging + VLT Attestation",
  },
  {
    wave: "WAVE 3 · JANUARY 1, 2027 — IMMINENT",
    mandates:
      "Colorado SB 26-189 (Automated Decision-Making Technology notice, disclosure, and opt-out rules replacing repealed SB 24-205).",
    coverage: "Generally Available — Clearance Decision Gates + Tribunal Causal Audit",
  },
  {
    wave: "WAVE 4 · DECEMBER 2, 2027 — SCHEDULED",
    mandates:
      "EU AI Act Annex III high-risk AI operator obligations (employment, credit, healthcare, education, essential services) per Regulation (EU) 2026/1744.",
    coverage: "Generally Available — Clearance + Tribunal (Observe / Enforce / Orchestrate) + VLT",
  },
  {
    wave: "WAVE 5 · AUGUST 2, 2028 — SCHEDULED",
    mandates: "EU AI Act Annex I safety-critical AI systems.",
    coverage:
      "Active Architecture — Sovereign Single-Tenant Isolation + Continuous Policy-Pack Updates",
  },
]

const COVERAGE_POSTURE = [
  {
    domain: "Healthcare & Life Sciences",
    frameworks: "HIPAA, GDPR, EU AI Act Annex III",
    architecture: "VLT + Record + Clearance (PHI Redaction)",
    status: "Generally Available",
  },
  {
    domain: "Financial Services & Capital Markets",
    frameworks: "SEC Rule 17a-4, FINRA 3110/4511, DORA",
    architecture: "VLT (1,095d+) + Clearance + Tribunal",
    status: "Generally Available",
  },
  {
    domain: "Legal & eDiscovery",
    frameworks: "FRE 902(13)/(14), ABA Formal Op. 512",
    architecture: "VLT + The Attestation (MRA Export)",
    status: "Generally Available",
  },
  {
    domain: "Employment & Consequential ADMT",
    frameworks: "Colorado SB 26-189, IL HB 3773, NYC LL 144",
    architecture: "Clearance + Tribunal + VLT (1,460d option)",
    status: "Generally Available",
  },
  {
    domain: "Federal & Defense Workloads",
    frameworks: "EO 14409, NIST AI RMF, FedRAMP / CMMC",
    architecture: "Sovereign Single-Tenant Architecture",
    status: "Commercial Sovereign GA (FedRAMP Authorization in Progress)",
  },
]

export default function RoadmapPage(): JSX.Element {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner
        size="section"
        eyebrow="ENFORCEMENT"
        title="ENFORCEMENT CALENDAR"
        tagline="Statutory deadlines are fixed. Your infrastructure should be live before they hit."
      />

      <section className="px-8 py-14 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-white/75">
          Enforcement waves across the United States and European Union are already active—with major
          consequential-decision and high-risk mandates locking in through 2027 and 2028. EXFCT maps every statutory
          requirement directly to live architectural controls.
        </p>
      </section>

      <section className="border-t border-white/50 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              STATUTORY TIMELINE · 2026–2028
            </p>
            <h2 className="std-h2 mb-14">
              ACTIVE &amp; UPCOMING ENFORCEMENT WAVES
            </h2>
          </div>

          <div className="space-y-4">
            {ENFORCEMENT_WAVES.map((item) => (
              <article key={item.wave} className="border border-white/50 bg-[#050505] p-6 space-y-3">
                <p className="text-xs font-normal uppercase tracking-[0.18em] text-[#C9A227]">{item.wave}</p>
                <p className="text-sm font-normal leading-relaxed text-white/85">
                  <span className="uppercase tracking-[0.12em] text-white/55">Mandates: </span>
                  {item.mandates}
                </p>
                <p className="text-sm font-normal leading-relaxed text-white/80">
                  <span className="uppercase tracking-[0.12em] text-[#C9A227]">EXFCT Coverage: </span>
                  {item.coverage}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/50 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              COVERAGE POSTURE
            </p>
            <h2 className="std-h2 mb-14">
              SECTOR &amp; FEDERAL COVERAGE POSTURE
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/50">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/50 bg-[#050505]">
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    REGULATORY DOMAIN
                  </th>
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    GOVERNING FRAMEWORKS
                  </th>
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    EXFCT ARCHITECTURE
                  </th>
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    STATUS
                  </th>
                </tr>
              </thead>
              <tbody>
                {COVERAGE_POSTURE.map((row) => (
                  <tr key={row.domain} className="border-b border-white/50 last:border-b-0">
                    <td className="p-4 text-sm font-normal text-white">{row.domain}</td>
                    <td className="p-4 text-sm font-normal text-white/75">{row.frameworks}</td>
                    <td className="p-4 text-sm font-normal text-white/80">{row.architecture}</td>
                    <td className="p-4 text-xs font-normal uppercase tracking-[0.1em] text-[#C9A227]">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 text-center lg:px-20">
        <ContextRule className="mx-auto mb-16 max-w-5xl" />
        <div className="mx-auto max-w-4xl space-y-6">
          <p className="text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">NEXT MILESTONE</p>
          <h2 className="std-h2 mb-14">
            WAVE 3 (COLORADO SB 26-189) TAKES EFFECT JANUARY 1, 2027.
          </h2>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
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
    </main>
  )
}
