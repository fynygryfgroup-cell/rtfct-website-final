"use client"

import Link from "next/link"
import OmnibusSource, { isOmnibusDate } from '@/components/OmnibusSource';
import { PageBanner } from '@/components/templates'

export default function WhyExfctPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="section" eyebrow={"Why Exfct"} title={"Why EXFCT?"} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/70">{"Trust architecture for evidence-based governance. Not aspirational policy documents. Not dashboard exports. Structural proof that your AI systems operate within the bounds of law."}</p>
      </section>

      {/* SECTION 1: IMMUTABLE RECORDS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                IMMUTABLE RECORDS
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                1,095-day evidentiary chain
              </h2>
              <p className="text-prague-bone/60 mb-6">
                Every AI interaction is cryptographically signed with SHA3-256 at the moment it occurs. Once sealed, the record cannot be altered, deleted, or disputed. This is not logging. This is tamper-evident evidence, built to support authentication under FRE 902(13) and 902(14).
              </p>
              <p className="text-prague-bone/60">
                When regulators or litigators come calling, they do not want to see your policy documents. They want to see your evidentiary chain. EXFCT provides mathematical proof of coverage, not aspirational claims.
              </p>
            </div>
            <div className="space-y-6">
              <div className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">CRYPTOGRAPHIC SIGNING</p>
                <p className="text-prague-bone/60 text-sm">SHA3-256 hash of every inference request, response, and policy evaluation. Independently verifiable. Zero-trust architecture.</p>
              </div>
              <div className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">IMMUTABLE STORAGE</p>
                <p className="text-prague-bone/60 text-sm">1,095-day (3-year) retention in append-only R2 vault. Exceeds the EU AI Act six-month minimum and meets Colorado SB 26-189's three-year requirement.</p>
              </div>
              <div className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">CHAIN OF CUSTODY</p>
                <p className="text-prague-bone/60 text-sm">Complete provenance from inference request to signed artifact. Every step documented, every hand-off recorded.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SOVEREIGN INFRASTRUCTURE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6 order-2 lg:order-1">
              <div className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">CLEARANCE GATEWAY</p>
                <p className="text-prague-bone/60 text-sm">Real-time policy enforcement at inference time. Every request evaluated against your coverage matrix before it reaches the AI system.</p>
              </div>
              <div className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">COMPLETE LOGGING</p>
                <p className="text-prague-bone/60 text-sm">Every interaction is logged to the VLT with a cryptographic signature, whether it is allowed or held for review. The record is created regardless of the outcome.</p>
              </div>
              <div className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">DATA RESIDENCY</p>
                <p className="text-prague-bone/60 text-sm">Sovereign tier provides single-tenant infrastructure with full data residency control. Your data never leaves your jurisdiction.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                SOVEREIGN INFRASTRUCTURE
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                Infrastructure-level enforcement
              </h2>
              <p className="text-prague-bone/60 mb-6">
                EXFCT is not a SaaS add-on. It is infrastructure that sits between your applications and AI systems. The Clearance gateway evaluates every inference request against your coverage policy matrix in real-time.
              </p>
              <p className="text-prague-bone/60">
                Coverage is not a feature you enable. It is architecture you deploy. When enforcement is structural, violations become impossible rather than merely detectable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: REGULATORY WAVES */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            REGULATORY WAVES
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 text-center leading-tight">
            The enforcement timeline is not theoretical
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            AI coverage enforcement is arriving in waves. Organizations without structural coverage will face regulatory exposure at each stage. EXFCT ensures you are enforcement-ready before each wave arrives.
          </p>

          <div className="space-y-6">
            {[
              {
                wave: "WAVE 1",
                date: "January 1, 2026",
                title: "US State Transparency Laws",
                desc: "California AB 2013 training-data disclosure, Illinois HB 3773, and the CCPA updates become enforceable for any organization whose AI touches California or Illinois residents.",
                status: "IN FORCE",
              },
              {
                wave: "WAVE 2",
                date: "August 2, 2026",
                title: "EU Article 50 Transparency & California SB 942",
                desc: "Article 50 transparency obligations take effect: chatbot identification, deepfake disclosure, and labeling of AI-generated content. (GPAI model rules under Articles 53–55 have applied since August 2, 2025.) California SB 942 content provenance lands alongside it. High-risk obligations are not yet in scope.",
                status: "ACTIVE DEADLINE",
              },
              {
                wave: "WAVE 3",
                date: "January 1, 2027",
                title: "US State ADMT Laws - Colorado, California, Texas",
                desc: "Colorado SB 26-189 (effective January 1, 2027), California AB 2013 provisions, Texas TRAIGA, and Connecticut SB 1103. Multi-jurisdictional coverage requirements for automated decision-making.",
                status: "ROLLING ENFORCEMENT",
              },
              {
                wave: "WAVE 4",
                date: "December 2, 2027",
                title: "EU AI Act - Annex III High-Risk Enforcement",
                desc: "Full conformity requirements for Annex III high-risk AI systems: conformity assessments, CE marking, human oversight (Article 14), and post-market monitoring (Article 72) become mandatory.",
                status: "UPCOMING",
              },
              {
                wave: "WAVE 5",
                date: "August 2, 2028",
                title: "EU AI Act - Annex I Safety-Critical Systems",
                desc: "Annex I safety-embedded AI systems enter full enforcement, alongside accelerating sector-specific regimes (HIPAA AI guidance, SEC/FINRA supervision, FedRAMP AI controls).",
                status: "EMERGING",
              },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/30 p-6 flex flex-col md:flex-row gap-6">
                <div className="md:w-48 flex-shrink-0">
                  <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">{item.wave}</p>
                  <p className="font-montserrat text-xl font-light mt-1">{item.date}</p>
                  <span className="inline-block mt-2 px-2 py-1 font-montserrat text-[9px] tracking-wider uppercase border border-prague-gold text-prague-gold">
                    {item.status}
                  </span>
                </div>
                <div className="flex-1">
                  <h2 className="font-montserrat text-xl font-light mb-2">{item.title}</h2>
                  <p className="text-prague-bone/60 text-sm">{item.desc}</p>
                  {isOmnibusDate(item.date) && <OmnibusSource />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            THE CHOICE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Structural coverage before enforcement begins.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            The era of aspirational governance is over. The era of structural coverage has begun. Choose your infrastructure commitment and be enforcement-ready before the next wave arrives.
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
