import type { Metadata } from 'next';
import { PageBanner } from '@/components/templates'
import Link from 'next/link';
import OmnibusSource, { isOmnibusDate } from '@/components/OmnibusSource';

export const metadata: Metadata = {
  title: "European Union — The EU AI Act: Global Standard-Setter | EXFCT",
  description: "The EU AI Act is the most advanced AI regulation globally. Even with delayed implementation, it sets the standard for compliance. EXFCT handles it all.",
};

const IMPLEMENTATION_TIMELINE = [
  {
    phase: "Phase 1: Prohibitions",
    date: "FEBRUARY 2, 2025",
    description: "Unacceptable risk AI systems (e.g., social scoring, biometric categorization) are banned.",
  },
  {
    phase: "Phase 2: GPAI Rules (2nd Wave)",
    date: "AUGUST 2, 2025",
    description: "GPAI model rules (Articles 53–55) take effect. Transparency obligations under Article 50 are separate and take effect August 2, 2026 (see Phase 3).",
  },
  {
    phase: "Phase 3: Article 50 Transparency (3rd Wave)",
    date: "AUGUST 2, 2026",
    description: "Article 50 transparency obligations take effect: chatbot identification, deepfake disclosure, and labeling of AI-generated content. (GPAI model rules under Articles 53–55 have applied since August 2, 2025.) California SB 942 content provenance lands alongside it. High-risk obligations are not yet in scope.",
  },
  {
    phase: "Phase 4: Annex III High-Risk Enforcement",
    date: "DECEMBER 2, 2027",
    description: "Annex III high-risk systems enter full enforcement — conformity assessments, CE marking, human oversight (Article 14), and post-market monitoring (Article 72) become mandatory. Deferred from August 2, 2026 by the Digital Omnibus on AI, Regulation (EU) 2026/1744.",
  },
  {
    phase: "Phase 5: Annex I Safety-Critical",
    date: "AUGUST 2, 2028",
    description: "Annex I safety-embedded AI systems enter full enforcement, alongside accelerating sector-specific regimes.",
  },
];

const HIGH_RISK_SYSTEMS = [
  {
    category: "Biometric Identification",
    description: "Remote biometric identification systems (e.g., facial recognition in public spaces).",
  },
  {
    category: "Critical Infrastructure",
    description: "AI systems for managing critical infrastructure (e.g., water, gas, heating, electricity).",
  },
  {
    category: "Education & Vocational Training",
    description: "AI systems for determining access to educational institutions or vocational training.",
  },
  {
    category: "Employment & Worker Management",
    description: "AI systems for recruitment, performance evaluation, or termination of employment contracts.",
  },
  {
    category: "Essential Services",
    description: "AI systems for credit scoring, access to essential private services (e.g., healthcare, insurance).",
  },
  {
    category: "Law Enforcement",
    description: "AI systems for assessing the reliability of evidence, polygraphs, or criminal risk assessments.",
  },
];

const COMPLIANCE_REQUIREMENTS = [
  {
    requirement: "Risk Management System",
    description: "Implement a risk management system to identify, evaluate, and mitigate risks throughout the AI system's lifecycle.",
  },
  {
    requirement: "Data Governance",
    description: "Ensure training, validation, and testing datasets are relevant, representative, and free from errors or biases.",
  },
  {
    requirement: "Technical Documentation",
    description: "Maintain comprehensive technical documentation, including system architecture, data provenance, and decision trees.",
  },
  {
    requirement: "Human Oversight",
    description: "Design systems to allow for human intervention or override at any stage of the AI system's operation.",
  },
  {
    requirement: "Logging & Record-Keeping",
    description: "Log all AI system operations for traceability (Article 12) and retain automatically generated logs for a minimum of 6 months (Articles 19 and 26(6)). EXFCT retains for 1,095 days — exceeding the regulatory floor by over 2 years to cover civil litigation and product liability windows.",
  },
  {
    requirement: "Transparency Obligations",
    description: "Inform users when they are interacting with AI systems and provide clear explanations of system capabilities and limitations.",
  },
  {
    requirement: "Conformity Assessment",
    description: "Undergo third-party conformity assessments for high-risk systems and obtain CE marking before market placement.",
  },
];

export default function JurisdictionsEuropeanUnionPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <PageBanner size="sub" eyebrow="Jurisdictions" title={"EU AI Act: The Global Standard-Setter"} tagline={"European Union"} />
      <section className="px-8 lg:px-20 py-16 text-center">
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          The EU AI Act is the most advanced and comprehensive AI regulation globally. Even with a reduced
          implementation schedule, it sets the standard for compliance worldwide. Its risk-based approach
          and extraterritorial reach mean that any business operating in the EU market must comply—or face
          penalties of up to €15M or 3% of global turnover for high-risk system non-compliance (Article 99(4)),
          and up to €35M or 7% for prohibited practices (Article 99(3)).
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/plans" className="prague-btn">
            <span className="a-btn-line" />SEE PLANS
          </Link>
          <Link href="/exposure" className="prague-btn-bone">
            <span className="a-btn-line" />CALCULATE RISK
          </Link>
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Phased Implementation
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            EU AI Act Timeline
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {IMPLEMENTATION_TIMELINE.map((phase) => (
              <article key={phase.phase} className="border border-white/10 p-8 flex flex-col">
                <p className="text-xs font-light tracking-[0.18em] uppercase mb-4 text-white/60">
                  {phase.date}
                </p>
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{phase.phase}</h3>
                <p className="text-sm text-white/70 leading-relaxed mt-auto">
                  {phase.description}
                </p>
                {isOmnibusDate(phase.date) && <OmnibusSource />}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* High-Risk Systems */}
      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Annex III
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            High-Risk AI Systems
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {HIGH_RISK_SYSTEMS.map((system) => (
              <article key={system.category} className="border border-white/10 p-8 flex flex-col">
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{system.category}</h3>
                <p className="text-sm text-white/70 leading-relaxed mt-auto">
                  {system.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Requirements */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Mandatory Obligations
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            Compliance Requirements for High-Risk AI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLIANCE_REQUIREMENTS.map((req) => (
              <article key={req.requirement} className="border border-white/10 p-8 flex flex-col">
                <h3 className="text-lg font-light uppercase mb-4 leading-tight">{req.requirement}</h3>
                <p className="text-sm text-white/70 leading-relaxed mt-auto">
                  {req.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXFCT Solution */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
            The Only Structural Solution
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-tight mb-8">
            EXFCT Covers This Jurisdiction, And Every Other One, From Day One
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            The EU AI Act is complex, but EXFCT simplifies compliance. Our structural layer automatically
            enforces risk management, data governance, and transparency obligations—so you can focus on
            innovation, not regulation.
          </p>
          <p className="text-lg text-white/70 mb-12 leading-relaxed">
            With EXFCT, you’re not just compliant—you’re future-proof.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/product" className="prague-btn">
              <span className="a-btn-line" />EXPLORE
            </Link>
            <Link href="/plans" className="prague-btn-bone">
              <span className="a-btn-line" />SEE PLANS
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}