"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { PageBanner } from "@/components/templates"

type VerticalId =
  | "healthcare"
  | "finance"
  | "legal"
  | "government"
  | "human-resources"
  | "enterprise-ai"

type RegionId = "us" | "eu" | "global"

interface VerticalConfig {
  id: VerticalId
  label: string
  href: string
  summary: string
  retentionDays: string
  recommendedTier: string
  plansQuery: string
  triggers: Record<RegionId, string[]>
  products: {
    vlt: string
    record: string
    clearance: string
    tribunal: string
  }
}

const VERTICALS: VerticalConfig[] = [
  {
    id: "healthcare",
    label: "Healthcare",
    href: "/verticals/healthcare",
    summary:
      "Verifiable technical controls, inline PHI redaction, and tamper-evident cryptographic audit trails for clinical, diagnostic, and administrative AI.",
    retentionDays: "1,095 days (3-yr VLT floor · HIPAA extended option)",
    recommendedTier: "Firm + Clearance ($16,100/mo)",
    plansQuery: "/plans?tier=firm&clearance=true",
    triggers: {
      us: [
        "HIPAA Security & Privacy Rules (45 CFR § 164.316)",
        "Colorado SB 26-189 (effective Jan 1, 2027) consequential healthcare ADMT",
        "FDA AI/ML SaMD documentation & HHS OCR audit readiness",
      ],
      eu: [
        "EU AI Act Annex III high-risk medical & clinical systems (Dec 2, 2027)",
        "GDPR Article 9 special-category health data controls",
        "EU AI Act Article 50 transparency obligations (in force Aug 2, 2026)",
      ],
      global: [
        "Cross-border clinical AI data residency & single-tenant isolation",
        "Dual US HIPAA + EU AI Act Annex III evidence harmonization",
        "Multi-jurisdiction SHA3-256 Cryptographic Attestation Record (CAR) export",
      ],
    },
    products: {
      vlt: "Append-only SHA3-256 ledger isolating PHI telemetry with BYOK/HSM custody.",
      record: "Asynchronous clinical inference capture without runtime inference latency impact.",
      clearance: "Inline PHI redaction, minimum-necessary gating, and clinical disclaimer tagging.",
      tribunal: "Pre-execution guard for autonomous triage, EHR write, and care-coordination agents.",
    },
  },
  {
    id: "finance",
    label: "Finance",
    href: "/verticals/finance",
    summary:
      "Delivers verifiable technical controls, inline MNPI/supervision policy enforcement, and immutable recordkeeping for trading, credit, and advisory AI.",
    retentionDays: "1,095 days (3-yr VLT floor · SEC/FINRA extended option)",
    recommendedTier: "Enterprise + Clearance + Tribunal ($35,000/mo)",
    plansQuery: "/plans?tier=enterprise&clearance=true&tribunal=true",
    triggers: {
      us: [
        "SEC Rule 17a-4 & FINRA Rules 3110 / 4511 books-and-records",
        "Reg SCI / Reg ATS algorithmic trading oversight",
        "GLBA Safeguards & ECOA / FCRA adverse-action credit transparency",
      ],
      eu: [
        "DORA (Digital Operational Resilience Act) ICT & AI audit trails",
        "EU AI Act Annex III creditworthiness & risk-scoring obligations (Dec 2, 2027)",
        "MiFID II algorithmic execution & client communication records",
      ],
      global: [
        "Cross-border institutional books-and-records alignment",
        "Real-time MNPI perimeter gating across global desks",
        "Offline-verifiable SHA3-256 CAR packages for multi-regulator exams",
      ],
    },
    products: {
      vlt: "Tamper-evident append-only WORM-aligned SHA3-256 evidentiary storage.",
      record: "Out-of-band capture of advisory and analytical inference without runtime inference latency impact.",
      clearance: "Inline MNPI blocking, prohibited-claim filtering, and human supervisory holds.",
      tribunal: "Observe / Enforce / Orchestrate gating on autonomous trading, credit, and treasury agents.",
    },
  },
  {
    id: "legal",
    label: "Legal",
    href: "/verticals/legal",
    summary:
      "Privilege-preserving matter isolation, verifiable eDiscovery lineage, and cryptographic authentication support for law firms and corporate legal teams.",
    retentionDays: "1,095 days (3-yr VLT floor · litigation hold option)",
    recommendedTier: "Practice + Clearance ($8,300/mo) or Firm ($16,100/mo)",
    plansQuery: "/plans?tier=firm&clearance=true",
    triggers: {
      us: [
        "Federal Rules of Evidence Rule 902(13)/(14) authentication workflows",
        "ABA Formal Opinion 512 AI supervision & client confidentiality",
        "FRCP Rule 37(e) ESI preservation & Texas TRAIGA",
      ],
      eu: [
        "GDPR client-matter data residency & processor accountability",
        "EU AI Act Annex III administration-of-justice provisions",
        "UK evidence frameworks & SRA confidentiality obligations",
      ],
      global: [
        "Strict matter-level namespace isolation with customer-managed keys",
        "Verifiable human-in-the-loop attorney review lineage",
        "Self-verifying Attestation exports for discovery and opposing counsel",
      ],
    },
    products: {
      vlt: "Matter-segregated append-only ledger with offline SHA3-256 verification.",
      record: "Passive capture of legal research and drafting sessions without runtime inference latency impact.",
      clearance: "Inline privilege-boundary enforcement and hallucination/citation review holds.",
      tribunal: "Pre-execution controls for autonomous document-review and filing-workflow agents.",
    },
  },
  {
    id: "government",
    label: "Government",
    href: "/verticals/government",
    summary:
      "Commercial Sovereign single-tenant isolation aligned to Executive Order 14409 (June 2, 2026), NIST AI RMF, and public-records transparency (FedRAMP authorization in progress).",
    retentionDays: "1,095 days (3-yr VLT floor · agency retention schedules)",
    recommendedTier: "Sovereign + Clearance ($40,000/mo · Tribunal included)",
    plansQuery: "/plans?tier=sovereign&clearance=true",
    triggers: {
      us: [
        "Executive Order 14409 (June 2, 2026) & NIST AI RMF governance controls",
        "FISMA / NIST SP 800-53 audit trails & FOIA producibility",
        "Commercial Sovereign single-tenant isolation (FedRAMP authorization in progress)",
      ],
      eu: [
        "EU AI Act Article 12 logging for public-authority high-risk AI",
        "EU AI Act Article 50 citizen-facing transparency (in force Aug 2, 2026)",
        "National sovereignty & EU data-residency requirements",
      ],
      global: [
        "Dedicated single-tenant Sovereign control planes with BYOK/HSM custody",
        "Public-safety and constituent-service decision traceability",
        "StateRAMP and multi-jurisdiction public-procurement alignment",
      ],
    },
    products: {
      vlt: "Dedicated single-tenant SHA3-256 ledger supporting FOIA and oversight production.",
      record: "Out-of-band agency telemetry capture without runtime inference latency impact.",
      clearance: "Inline redaction, constituent AI disclosure tagging, and policy enforcement.",
      tribunal: "Orchestrate layer (included in Sovereign) governing multi-step public-sector agent workflows.",
    },
  },
  {
    id: "human-resources",
    label: "Human Resources",
    href: "/verticals/human-resources",
    summary:
      "Automated hiring, promotion, and workforce AI under active statutory scrutiny — enforcing inline applicant notices, bias guardrails, and 1,460-day retention.",
    retentionDays: "1,460 days (4-yr California ADMT employment retention)",
    recommendedTier: "Firm + Clearance ($16,100/mo) or Enterprise + Tribunal ($35,000/mo)",
    plansQuery: "/plans?tier=firm&clearance=true",
    triggers: {
      us: [
        "Illinois HB 3773 & NYC Local Law 144 (in force) notice and bias audits",
        "Colorado SB 26-189 (effective Jan 1, 2027) employment ADMT opt-out & disclosure",
        "California 4-year (1,460-day) automated employment record retention",
      ],
      eu: [
        "EU AI Act Annex III high-risk recruitment & workforce systems (Dec 2, 2027)",
        "EU AI Act Articles 12 & 14 logging and human oversight",
        "GDPR Article 22 automated individual decision-making safeguards",
      ],
      global: [
        "Unified 1,460-day immutable applicant decision lineage across ATS pipelines",
        "Protected-attribute redaction and mandatory disclosure tagging",
        "Human-in-the-loop escalation before adverse employment actions",
      ],
    },
    products: {
      vlt: "1,460-day (4-year) append-only SHA3-256 evidentiary chain per applicant decision.",
      record: "Asynchronous ATS and HR scoring capture without runtime inference latency impact.",
      clearance: "Inline protected-attribute redaction, applicant disclosure notices, and HR review holds.",
      tribunal: "Pre-execution guard gating autonomous recruiting agent rejections and ranking mutations.",
    },
  },
  {
    id: "enterprise-ai",
    label: "Enterprise & AI",
    href: "/resources",
    summary:
      "Cross-industry enterprise, education (FERPA/COPPA), and AI-native platform deployments requiring multi-jurisdiction policy packs and verifiable CAR proof chains.",
    retentionDays: "1,095 days (3-yr VLT statutory floor)",
    recommendedTier: "Practice ($4,800/mo) to Enterprise + Clearance ($30,000/mo)",
    plansQuery: "/plans?tier=practice&clearance=true",
    triggers: {
      us: [
        "California AB 2013 & SB 942 transparency and content provenance (in force 2026)",
        "FERPA / COPPA student-data AI controls & FTC Section 5 substantiation",
        "Colorado SB 26-189 consequential ADMT obligations (effective Jan 1, 2027)",
      ],
      eu: [
        "EU AI Act Article 50 transparency & watermarking (in force Aug 2, 2026)",
        "EU AI Act Annex III education, employment, and essential-service rules (Dec 2, 2027)",
        "GDPR cross-border transfer & processor documentation",
      ],
      global: [
        "Single base-URL integration (https://gateway.exfct.com/v1) across LLM providers",
        "Multi-region policy-pack governance without per-model custom engineering",
        "Continuous CAR signing for enterprise buyer security questionnaires",
      ],
    },
    products: {
      vlt: "1,095-day append-only SHA3-256 ledger across all production model endpoints.",
      record: "Out-of-band telemetry ingestion without runtime inference latency impact.",
      clearance: "Inline PII/student-data redaction, provenance tagging, and policy blocking.",
      tribunal: "Observe / Enforce / Orchestrate execution guards for autonomous enterprise agents.",
    },
  },
]

const QUERY_MAP: Record<string, VerticalId> = {
  healthcare: "healthcare",
  finance: "finance",
  legal: "legal",
  government: "government",
  "human-resources": "human-resources",
  hr: "human-resources",
  enterprise: "enterprise-ai",
  education: "enterprise-ai",
  ai: "enterprise-ai",
  "enterprise-ai": "enterprise-ai",
}

function VerticalsWorkbench() {
  const searchParams = useSearchParams()
  const [selectedVertical, setSelectedVertical] = useState<VerticalId>("healthcare")
  const [selectedRegion, setSelectedRegion] = useState<RegionId>("us")

  useEffect(() => {
    const param = (searchParams.get("vertical") ?? searchParams.get("sector") ?? "").toLowerCase()
    if (param && QUERY_MAP[param]) {
      setSelectedVertical(QUERY_MAP[param])
    }
    const region = (searchParams.get("region") ?? "").toLowerCase()
    if (region === "us" || region === "eu" || region === "global") {
      setSelectedRegion(region)
    }
  }, [searchParams])

  const active = VERTICALS.find((v) => v.id === selectedVertical) ?? VERTICALS[0]

  return (
    <>
      {/* INTERACTIVE WORKBENCH */}
      <section className="border-y border-white/50 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
                INTERACTIVE VERTICAL &amp; JURISDICTION WORKBENCH
              </p>
              <h2 className="std-h2 mb-14">
                MAP YOUR SECTOR TO LIVE CONTROLS
              </h2>
            </div>

            <div className="flex items-center gap-px bg-white/15 self-start" role="group" aria-label="Region toggle">
              {(["us", "eu", "global"] as RegionId[]).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setSelectedRegion(reg)}
                  aria-pressed={selectedRegion === reg}
                  className={`px-4 py-2 text-[11px] font-light uppercase tracking-[0.18em] transition-colors ${
                    selectedRegion === reg
                      ? "bg-[#C9A227] text-[#050505]"
                      : "bg-[#050505] text-white/70 hover:text-white"
                  }`}
                >
                  {reg.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Vertical Selector Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select vertical">
            {VERTICALS.map((v) => {
              const isSelected = v.id === active.id
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedVertical(v.id)}
                  className={`border px-4 py-2.5 text-xs font-light uppercase tracking-[0.16em] transition-colors ${
                    isSelected
                      ? "border-[#C9A227] bg-[#050505] text-[#C9A227]"
                      : "border-white/50 bg-[#050505] text-white/70 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {v.label}
                </button>
              )
            })}
          </div>

          {/* Workbench Output Panel */}
          <div className="border border-white/50 bg-[#050505] p-8 space-y-8">
            <div className="flex flex-col gap-4 border-b border-white/50 pb-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <p className="text-[10px] font-light uppercase tracking-[0.2em] text-[#C9A227]">
                  {active.label.toUpperCase()} · {selectedRegion.toUpperCase()} POSTURE
                </p>
                <p className="max-w-3xl text-sm font-normal leading-relaxed text-white/80">
                  {active.summary}
                </p>
              </div>
              <div className="border border-white/50 bg-[#050505] px-4 py-3 text-left lg:text-right shrink-0">
                <p className="text-[10px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                  RETENTION FLOOR
                </p>
                <p className="mt-1 text-xs font-normal text-white">{active.retentionDays}</p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                  ACTIVE STATUTORY TRIGGERS ({selectedRegion.toUpperCase()})
                </p>
                <ul className="space-y-3">
                  {active.triggers[selectedRegion].map((trigger) => (
                    <li
                      key={trigger}
                      className="border-l border-white/50 pl-4 text-sm font-normal leading-relaxed text-white/80"
                    >
                      {trigger}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="text-[11px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                  4-PRODUCT ARCHITECTURAL MAPPING
                </p>
                <div className="grid gap-px bg-white/15 sm:grid-cols-2">
                  {[
                    { name: "01 · VLT", body: active.products.vlt },
                    { name: "02 · RECORD", body: active.products.record },
                    { name: "03 · CLEARANCE (+)", body: active.products.clearance },
                    { name: "04 · TRIBUNAL", body: active.products.tribunal },
                  ].map((prod) => (
                    <div key={prod.name} className="bg-[#050505] p-4 space-y-2">
                      <p className="text-[10px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                        {prod.name}
                      </p>
                      <p className="text-xs font-normal leading-relaxed text-white/75">{prod.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-normal text-white/75">
                <span className="uppercase tracking-[0.14em] text-[#C9A227]">Suggested Configuration: </span>
                {active.recommendedTier}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href={active.href} className="prague-btn">
                  <span className="a-btn-line" aria-hidden="true" />
                  OPEN SECTOR DOSSIER →
                </Link>
                <Link href={active.plansQuery} className="prague-btn">
                  <span className="a-btn-line" aria-hidden="true" />
                  LICENSING &amp; PLANS →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL VERTICAL CARDS */}
      <section className="std-band">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
            CANONICAL SECTORS
          </p>
          <h2 className="std-h2 mb-14">
            SECTOR ENFORCEMENT DOSSIERS
          </h2>
          <div className="grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((v) => (
              <div key={v.id} className="bg-[#050505] p-8 flex flex-col">
                <p className="text-[10px] font-light uppercase tracking-[0.2em] text-[#C9A227] mb-3">
                  VERTICAL
                </p>
                <h3 className="font-montserrat text-xl font-light uppercase text-white mb-3">{v.label}</h3>
                <p className="text-sm font-normal text-white/65 mb-6 flex-grow leading-relaxed">{v.summary}</p>
                <p className="text-[10px] font-light uppercase tracking-[0.16em] text-white/45 mb-6">
                  {v.retentionDays}
                </p>
                <Link href={v.href} className="prague-btn self-start">
                  <span className="a-btn-line" aria-hidden="true" />
                  OPEN DOSSIER →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function VerticalsPage() {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner size="section" eyebrow="Verticals" title="Sector Intelligence" />
      <section className="px-8 pt-12 pb-8 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-white/70">
          Each regulated industry carries distinct evidentiary, retention, and enforcement obligations. EXFCT delivers
          verifiable technical controls, inline policy enforcement, and tamper-evident cryptographic audit trails.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="px-8 py-16 text-center text-xs uppercase tracking-[0.18em] text-white/50">
            Loading vertical workbench...
          </div>
        }
      >
        <VerticalsWorkbench />
      </Suspense>

      <footer className="border-t border-white/50 bg-[#050505] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-6xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: Sector summaries and regulatory mappings on this page are
          provided for general informational purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a
          EXFCT is not a law firm and does not provide legal, audit, or regulatory compliance advice. Consult qualified
          legal counsel regarding your organization&apos;s specific obligations.
        </p>
      </footer>
    </main>
  )
}
