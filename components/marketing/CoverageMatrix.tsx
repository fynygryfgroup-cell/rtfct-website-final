"use client"

import { useMemo, useState } from "react"

export type CoverageCategory =
  | "ALL"
  | "SEC / FINRA"
  | "HEALTHCARE / HIPAA"
  | "EU AI ACT"
  | "US STATE ADMT"
  | "FEDERAL / PUBLIC"

export interface CoverageRule {
  id: string
  region: "us" | "eu"
  category: Exclude<CoverageCategory, "ALL">
  framework: string
  requirement: string
  citation: string
  retention: string
  products: string
  status: string
  yamlSnippet: string
}

const CATEGORIES: CoverageCategory[] = [
  "ALL",
  "SEC / FINRA",
  "HEALTHCARE / HIPAA",
  "EU AI ACT",
  "US STATE ADMT",
  "FEDERAL / PUBLIC",
]

export const COVERAGE_RULES: CoverageRule[] = [
  {
    id: "sec-17a-4",
    region: "us",
    category: "SEC / FINRA",
    framework: "SEC Rule 17a-4 / FINRA 4511",
    requirement: "Books and records retention for AI-assisted client & trading communications",
    citation: "17 CFR § 240.17a-4; FINRA Rule 4511",
    retention: "1,095 days (3-yr VLT floor · extended option)",
    products: "VLT + Record + Clearance (+)",
    status: "Generally Available",
    yamlSnippet: `rule_id: sec-17a4-comms-archive
enforcement: inline
actions:
  - seal_mra: sha3-256
  - vlt_retention_days: 1095
  - require_supervisory_metadata: true`,
  },
  {
    id: "reg-sci-ats",
    region: "us",
    category: "SEC / FINRA",
    framework: "Reg SCI / Reg ATS",
    requirement: "Algorithmic trading oversight & autonomous execution gating",
    citation: "17 CFR § 242.1000–1007 (Reg SCI); 17 CFR § 242.300 (Reg ATS)",
    retention: "1,095 days (3-yr VLT floor)",
    products: "Clearance (+) + Tribunal + VLT",
    status: "Generally Available",
    yamlSnippet: `rule_id: sec-reg-sci-agent-guard
enforcement: pre-execution
tribunal_mode: pre-execution
actions:
  - gate_tool_calls: [order_route, portfolio_rebalance]
  - human_hold_on_risk: high
  - vlt_retention_days: 1095`,
  },
  {
    id: "finra-3110",
    region: "us",
    category: "SEC / FINRA",
    framework: "FINRA Rule 3110 / Reg BI",
    requirement: "Supervisory review & suitability controls for AI advisory outputs",
    citation: "FINRA Rules 3110, 2111, 2210; SEC Reg BI",
    retention: "1,095 days (3-yr VLT floor)",
    products: "Clearance (+) + Record + VLT",
    status: "Generally Available",
    yamlSnippet: `rule_id: finra-3110-supervisory-gate
enforcement: inline
actions:
  - block_patterns: [guaranteed_return, unapproved_recommendation]
  - append_disclosure: advisory-ai-notice
  - vlt_retention_days: 1095`,
  },
  {
    id: "hipaa-phi",
    region: "us",
    category: "HEALTHCARE / HIPAA",
    framework: "HIPAA Security & Privacy Rules",
    requirement: "Inline PHI redaction, minimum-necessary gating & audit logs",
    citation: "45 CFR § 164.312(b), § 164.316(b)(2), § 164.502(b)",
    retention: "1,095 days (VLT floor · 6-yr HIPAA extended option)",
    products: "VLT + Record + Clearance (+)",
    status: "Generally Available",
    yamlSnippet: `rule_id: hipaa-phi-perimeter
enforcement: inline
actions:
  - redact_entities: [SSN, MRN, DOB, PATIENT_NAME]
  - enforce_tenant_isolation: single-tenant
  - vlt_retention_days: 1095`,
  },
  {
    id: "hipaa-clinical-agent",
    region: "us",
    category: "HEALTHCARE / HIPAA",
    framework: "HIPAA / FDA Clinical Decision Support",
    requirement: "Autonomous clinical triage & EHR write gating",
    citation: "45 CFR Part 164; 21 U.S.C. § 360j(o)",
    retention: "1,095 days (VLT floor · extended option)",
    products: "Clearance (+) + Tribunal + VLT",
    status: "Generally Available",
    yamlSnippet: `rule_id: clinical-agent-ehr-guard
enforcement: pre-execution
tribunal_mode: pre-execution
actions:
  - require_clinician_approval: [ehr_write, order_rx]
  - seal_mra: sha3-256
  - vlt_retention_days: 1095`,
  },
  {
    id: "eu-ai-act-art50",
    region: "eu",
    category: "EU AI ACT",
    framework: "EU AI Act Article 50 (Wave 2 — In Force)",
    requirement: "Transparency, AI interaction disclosure & provenance watermarking",
    citation: "Regulation (EU) 2024/1689, Article 50 (In force Aug 2, 2026)",
    retention: "1,095 days (exceeds 6-mo statutory minimum)",
    products: "Clearance (+) + VLT",
    status: "Generally Available",
    yamlSnippet: `rule_id: eu-ai-act-art50-transparency
enforcement: inline
actions:
  - append_disclosure: eu-art50-ai-generated
  - attach_provenance_watermark: true
  - vlt_retention_days: 1095`,
  },
  {
    id: "eu-ai-act-annex3",
    region: "eu",
    category: "EU AI ACT",
    framework: "EU AI Act Annex III High-Risk Systems (Wave 4)",
    requirement: "Automatic logging (Art. 12), human oversight (Art. 14) & execution gating",
    citation: "Regulation (EU) 2024/1689 & (EU) 2026/1744, Articles 12 & 14 (Dec 2, 2027)",
    retention: "1,095 days (1,460-day employment option)",
    products: "Clearance (+) + Tribunal + VLT",
    status: "Generally Available",
    yamlSnippet: `rule_id: eu-annex3-high-risk-guard
enforcement: pre-execution
tribunal_mode: real-time
actions:
  - require_human_oversight: high-risk-decision
  - log_article_12_trace: true
  - vlt_retention_days: 1095`,
  },
  {
    id: "eu-dora-gdpr",
    region: "eu",
    category: "EU AI ACT",
    framework: "EU DORA & GDPR / UK Evidence Frameworks",
    requirement: "Operational resilience ICT audit trails & Article 22 automated decision safeguards",
    citation: "Regulation (EU) 2022/2554 (DORA); GDPR Arts. 22 & 32",
    retention: "1,095 days (3-yr VLT floor)",
    products: "VLT + Record + Clearance (+)",
    status: "Generally Available",
    yamlSnippet: `rule_id: eu-dora-gdpr-resilience
enforcement: inline
actions:
  - enforce_residency: eu-central
  - redact_pii: gdpr-standard
  - vlt_retention_days: 1095`,
  },
  {
    id: "co-sb26-189",
    region: "us",
    category: "US STATE ADMT",
    framework: "Colorado SB 26-189 (Wave 3 — Jan 1, 2027)",
    requirement: "Automated decision-making disclosure, opt-out & Tribunal causal audit",
    citation: "Colorado SB 26-189 (replacing repealed SB 24-205)",
    retention: "1,095 days (1,460-day employment option)",
    products: "Clearance (+) + Tribunal + VLT",
    status: "Generally Available",
    yamlSnippet: `rule_id: co-sb26-189-admt-gate
enforcement: inline
tribunal_mode: pre-execution
actions:
  - append_disclosure: colorado-admt-notice
  - honor_human_review_opt_out: true
  - vlt_retention_days: 1095`,
  },
  {
    id: "ca-admt-1460",
    region: "us",
    category: "US STATE ADMT",
    framework: "California ADMT / AB 2013 / SB 942 & IL HB 3773",
    requirement: "4-year employment retention, candidate notice & provenance tagging",
    citation: "CA CCPA ADMT; CA AB 2013 & SB 942; IL HB 3773; NYC LL 144",
    retention: "1,460 days (4-yr California employment retention)",
    products: "VLT + Record + Clearance (+) + Tribunal",
    status: "Generally Available",
    yamlSnippet: `rule_id: us-employment-admt-1460
enforcement: inline
tribunal_mode: pre-execution
actions:
  - redact_protected_attributes: true
  - append_disclosure: applicant-ai-notice
  - vlt_retention_days: 1460`,
  },
  {
    id: "eo-14409-nist",
    region: "us",
    category: "FEDERAL / PUBLIC",
    framework: "Trump EO 14409 & NIST AI RMF",
    requirement: "Public safety AI oversight, cyber defense logging & runtime agent gating",
    citation: "Executive Order 14409 (June 2, 2026); NIST AI RMF 1.0; NIST SP 800-53",
    retention: "1,095 days (3-yr VLT floor · agency schedules)",
    products: "Clearance (+) + Tribunal + VLT (Sovereign)",
    status: "Commercial Sovereign GA (FedRAMP Authorization in Progress)",
    yamlSnippet: `rule_id: federal-eo14409-safety-guard
enforcement: pre-execution
tribunal_mode: pre-execution
actions:
  - block_unsafe_tool_execution: true
  - foia_producible_mra: true
  - vlt_retention_days: 1095`,
  },
]

export default function CoverageMatrix({
  scope = "all",
}: {
  scope?: "all" | "us" | "eu"
}) {
  const [category, setCategory] = useState<CoverageCategory>(
    scope === "eu" ? "EU AI ACT" : "ALL",
  )
  const [query, setQuery] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COVERAGE_RULES.filter((rule) => {
      if (scope !== "all" && rule.region !== scope) return false
      if (category !== "ALL" && rule.category !== category) return false
      if (!q) return true
      return (
        rule.framework.toLowerCase().includes(q) ||
        rule.requirement.toLowerCase().includes(q) ||
        rule.citation.toLowerCase().includes(q) ||
        rule.products.toLowerCase().includes(q)
      )
    })
  }, [category, query, scope])

  const visibleCategories: CoverageCategory[] =
    scope === "eu"
      ? ["ALL", "EU AI ACT"]
      : scope === "us"
        ? ["ALL", "SEC / FINRA", "HEALTHCARE / HIPAA", "US STATE ADMT", "FEDERAL / PUBLIC"]
        : CATEGORIES

  return (
    <section className="border-y border-white/50 px-8 py-16 lg:px-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
            INTERACTIVE REGULATORY COVERAGE MATRIX
          </p>
          <h2 className="std-h2 mb-14">
            STATUTORY RULES MAPPED TO LIVE POLICY PACKS
          </h2>
          <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-white/65">
            Filter by regulatory domain or search by citation. Click any row to inspect its statutory citation,
            VLT retention window, and live YAML policy-pack rule enforced by Clearance and Tribunal.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter coverage domain">
            {visibleCategories.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`border px-3 py-2 text-[10px] font-light uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "border-[#C9A227] bg-[#050505] text-[#C9A227]"
                      : "border-white/50 bg-[#050505] text-white/65 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search citation, rule, or product..."
            aria-label="Search regulatory coverage matrix"
            className="w-full lg:w-72 border border-white/50 bg-[#050505] px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#C9A227] focus:outline-none"
          />
        </div>

        <div className="border border-white/50">
          <div className="hidden md:grid md:grid-cols-12 border-b border-white/50 bg-[#050505] px-5 py-3 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
            <span className="md:col-span-3">FRAMEWORK</span>
            <span className="md:col-span-4">REQUIREMENT</span>
            <span className="md:col-span-3">EXFCT ARCHITECTURE</span>
            <span className="md:col-span-2 text-right">RETENTION</span>
          </div>

          {filtered.length === 0 ? (
            <p className="p-8 text-center text-xs uppercase tracking-[0.16em] text-white/50">
              No matching statutory rules found.
            </p>
          ) : (
            filtered.map((rule) => {
              const isOpen = expandedId === rule.id
              return (
                <div key={rule.id} className="border-b border-white/50 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : rule.id)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-1 gap-2 px-5 py-4 text-left transition-colors hover:bg-[#050505] md:grid-cols-12 md:items-center"
                  >
                    <span className="md:col-span-3 text-xs font-normal uppercase tracking-[0.08em] text-[#C9A227]">
                      {rule.framework}
                    </span>
                    <span className="md:col-span-4 text-sm font-normal text-white/85">
                      {rule.requirement}
                    </span>
                    <span className="md:col-span-3 text-xs font-normal text-white/70">
                      {rule.products}
                    </span>
                    <span className="md:col-span-2 text-xs font-light uppercase tracking-[0.12em] text-white/60 md:text-right">
                      {isOpen ? "HIDE SPEC −" : "INSPECT +"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/50 bg-[#050505] px-5 py-6">
                      <div className="grid gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-5 space-y-3 text-xs">
                          <div>
                            <p className="uppercase tracking-[0.16em] text-[#C9A227]">STATUTORY CITATION</p>
                            <p className="mt-1 text-white/85">{rule.citation}</p>
                          </div>
                          <div>
                            <p className="uppercase tracking-[0.16em] text-[#C9A227]">VLT RETENTION WINDOW</p>
                            <p className="mt-1 text-white/85">{rule.retention}</p>
                          </div>
                          <div>
                            <p className="uppercase tracking-[0.16em] text-[#C9A227]">AVAILABILITY</p>
                            <p className="mt-1 text-white/85">{rule.status}</p>
                          </div>
                        </div>
                        <div className="lg:col-span-7">
                          <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-[#C9A227]">
                            YAML POLICY-PACK RULE SNIPPET (CLEARANCE / TRIBUNAL)
                          </p>
                          <pre className="overflow-x-auto border border-white/50 bg-[#050505] p-4 text-xs leading-relaxed text-white/85 font-montserrat">
                            <code>{rule.yamlSnippet}</code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </div>
    </section>
  )
}
