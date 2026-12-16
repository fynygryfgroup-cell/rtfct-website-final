"use client"

import Link from "next/link"
import CoverageTable from "@/components/marketing/CoverageTable"
import { PageBanner } from '@/components/templates'

export default function CoveragePage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="section" eyebrow={"Coverage"} title={"Coverage architecture"} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/70">{"Structural coverage mapped to every framework that matters. Not aspirational policy documents. Infrastructure-level enforcement with cryptographic proof."}</p>
      </section>

      {/* THE COVERAGE DIVIDE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            THE COVERAGE DIVIDE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Aspirational vs. structural
          </h2>

          <CoverageTable
            headers={["Aspirational Governance", "Structural Coverage (EXFCT)"]}
            rows={[
              ['"We have a policy."', '"We have cryptographic proof."'],
              ['"We will audit later."', '"We enforce in real time."'],
              ['"Trust us."', '"Prove it."'],
              ["Reactive", "Proactive"],
              ["Vulnerable to fines", "Audit-ready"],
              ["Dashboard exports", "Tamper-evident evidentiary packages"],
            ]}
          />

          <p className="text-prague-bone/60 mt-8 max-w-3xl mx-auto text-center">
            The divide is clear. On one side: hope. On the other: mathematical certainty. EXFCT provides the structural architecture to prove coverage, not just promise it.
          </p>
        </div>
      </section>

      {/* SEC COVERAGE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            SECURITIES AND EXCHANGE COMMISSION
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-light mb-8 leading-tight">
            SEC AI coverage
          </h2>
          <p className="text-prague-bone/60 mb-8">
            The SEC requires investment advisers and broker-dealers to maintain books and records demonstrating compliance with fiduciary duties when using AI-driven tools. EXFCT provides structural coverage.
          </p>

          <CoverageTable
            headers={["Requirement", "SEC Rule", "EXFCT Coverage"]}
            rows={[
              ["AI-assisted investment advice documentation", "Investment Advisers Act Sec. 204", "Automated: Every AI interaction logged with SHA3-256 signature"],
              ["Algorithmic trading oversight", "Reg SCI / Reg ATS", "Automated: Inference-time policy evaluation and blocking"],
              ["Client communication records", "Rule 17a-4", "Automated: 1,095-day immutable retention exceeds 3-year requirement"],
              ["Market abuse detection", "Reg SHO / Rule 10b-5", "Automated: Real-time pattern detection in AI-generated content"],
              ["Supervisory procedures for AI tools", "FINRA Rule 3110", "Automated: Policy matrix enforcement at system layer"],
            ]}
          />
        </div>
      </section>

      {/* FINRA COVERAGE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            FINANCIAL INDUSTRY REGULATORY AUTHORITY
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-light mb-8 leading-tight">
            FINRA AI oversight
          </h2>
          <p className="text-prague-bone/60 mb-8">
            FINRA member firms using AI for customer-facing activities must maintain comprehensive supervision and documentation. EXFCT automates the coverage infrastructure that FINRA expects.
          </p>

          <CoverageTable
            headers={["Requirement", "FINRA Rule", "EXFCT Coverage"]}
            rows={[
              ["Books and records retention", "Rule 4511", "Automated: Cryptographically sealed records with 1,095-day anchor"],
              ["Supervision of AI communications", "Rule 3110", "Automated: Clearance evaluates every AI output against firm policy"],
              ["Suitability of AI recommendations", "Rule 2111 / Reg BI", "Automated: Policy enforcement ensures AI outputs align with suitability obligations"],
              ["Advertising and communications", "Rule 2210", "Automated: Disclosure appending per regulatory requirements"],
              ["Business continuity", "Rule 4370", "Structural: Immutable vault with geo-redundant storage"],
            ]}
          />
        </div>
      </section>

      {/* STATE RIA COVERAGE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            STATE-REGISTERED INVESTMENT ADVISERS
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-light mb-8 leading-tight">
            State RIA AI requirements
          </h2>
          <p className="text-prague-bone/60 mb-8">
            State-registered investment advisers face AI coverage requirements from both state securities regulators and emerging ADMT laws. EXFCT provides multi-jurisdictional structural coverage.
          </p>

          <CoverageTable
            headers={["Requirement", "Regulation", "EXFCT Coverage"]}
            rows={[
              ["AI transparency to clients", "State Uniform Securities Act", "Automated: Art. 50-equivalent disclosure at system layer"],
              ["Automated decision-making disclosure", "Colorado SB 26-189", "Automated: Policy enforcement with mandatory disclosure appending"],
              ["AI governance documentation", "California AB 2013", "Automated: Complete evidentiary chain of all AI interactions"],
              ["AI risk assessment", "Texas TRAIGA", "Automated: Real-time risk evaluation at inference time"],
              ["Multi-state coverage", "Various state AI laws", "Automated: Jurisdiction detection and state-specific policy enforcement"],
            ]}
          />
        </div>
      </section>

      {/* MUNICIPAL COVERAGE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            MUNICIPAL AND PUBLIC SECTOR
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-light mb-8 leading-tight">
            Municipal AI governance
          </h2>
          <p className="text-prague-bone/60 mb-8">
            Municipal governments deploying AI for constituent services, permitting, and public safety face unique accountability requirements. EXFCT provides the structural coverage infrastructure that public trust demands.
          </p>

          <CoverageTable
            headers={["Requirement", "Framework", "EXFCT Coverage"]}
            rows={[
              ["Public records retention for AI decisions", "State public records laws", "Automated: 1,095-day immutable storage with FOIA-ready artifact generation"],
              ["Constituent rights and AI transparency", "Local AI ordinances", "Automated: Disclosure appending and decision audit trails"],
              ["Procurement AI coverage", "FedRAMP / StateRAMP", "Roadmap: FedRAMP authorization (not yet authorized)"],
              ["Bias and equity auditing", "EO 14409 / State EOs", "Automated: Policy matrix evaluation against equity standards"],
              ["Public safety AI oversight", "NIST AI RMF", "Automated: Real-time monitoring with blocking for safety violations"],
            ]}
          />
        </div>
      </section>

      {/* ROADMAP TEASER */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            REGULATORY ROADMAP
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-light mb-8 leading-tight">
            Enforcement is accelerating. We are ahead of it.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            EXFCT continuously maps emerging regulatory requirements to structural enforcement capabilities. As new frameworks take effect, your coverage infrastructure evolves automatically.
          </p>
          <Link href="/roadmap" className="prague-btn">
            <span className="a-btn-line" />
            VIEW REGULATORY ROADMAP
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            STRUCTURAL COVERAGE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Stop writing policy documents. Start enforcing them.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            The era of aspirational governance is over. EXFCT Clearance provides the infrastructure-level enforcement that regulators require and your organization needs.
          </p>
          <Link href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            VIEW PRICING
          </Link>
        </div>
      </section>
    </main>
  )
}
