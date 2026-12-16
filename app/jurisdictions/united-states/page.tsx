import type { Metadata } from 'next';
import { PageBanner } from '@/components/templates'
import Link from 'next/link';

export const metadata: Metadata = {
  title: "United States — The US AI Regulatory Patchwork: State, Federal, and Sectoral | EXFCT",
  description: "Wave 1 took effect January 1, 2026 (California AB 2013, Illinois HB 3773, CCPA updates). Wave 2 (August 2, 2026) brings EU Article 50 and California SB 942. Without federal preemption, CISOs and GCs face a 50-state patchwork. EXFCT unifies it all.",
};

const STATE_LAWS = [
  {
    name: "Colorado SB 26-189 (ADMT)",
    status: "EFFECTIVE JANUARY 1, 2027",
    penalty: "NOTICE • DISCLOSURE • OPT-OUT",
    description: "Automated Decision-Making Technology. Notice, disclosure, and opt-out for consequential decisions. Repeals and reenacts SB 24-205 (signed May 14, 2026). AG enforcement under the Colorado Consumer Protection Act; 60-day cure period (sunsets January 1, 2030). 3-year record retention required.",
    impact: "Developers and deployers of automated decision-making technology used in consequential decisions (housing, lending, healthcare, employment).",
  },
  {
    name: "California AB 2013 (training data disclosure) / SB 942 (content provenance)",
    status: "PHASED IN THROUGH 2026",
    penalty: "UP TO $2,500 PER VIOLATION",
    description: "California AB 2013 (training data disclosure) / SB 942 (content provenance). AB 2930 did not pass the Legislature in 2024.",
    impact: "Affects developers, platforms, and employers deploying Generative AI or frontier models in CA.",
  },
  {
    name: "Texas TRAIGA",
    status: "IN EFFECT",
    penalty: "$10,000–$200,000 PER VIOLATION (TEXAS TRAIGA, HB 149)",
    description: "Prohibits AI models designed to induce self-harm, deceive voters, or systematically discriminate.",
    impact: "Entities deploying automated decision systems touching Texas residents.",
  },
  {
    name: "Utah AI Policy Act (SB 149)",
    status: "ENFORCED SINCE MAY 2024",
    penalty: "UP TO $2,500 PER VIOLATION",
    description: "Mandates clear commercial disclosures when consumers interact with generative AI.",
    impact: "Any entity using AI for consumer interactions or customer service in Utah.",
  },
  {
    name: "NYC Local Law 144",
    status: "ENFORCED SINCE JULY 2023",
    penalty: "$500 FIRST VIOLATION • $1,500 SUBSEQUENT",
    description: "Mandates independent annual bias audits for AI tools used in hiring or promotion decisions in NYC.",
    impact: "Employers and employment agencies using AI/automated hiring tools within NYC.",
  },
];

const FEDERAL_LAWS = [
  {
    name: "Executive Order 14409",
    status: "SIGNED JUNE 2, 2026",
    penalty: "RULEMAKING TIMELINE TBD",
    description: "Federal AI policy review. Establishes a preemption defense framework; rulemaking timeline TBD.",
    impact: "Absence of history reads as evidence of negligence. Your models are now in the permanent record.",
  },
  {
    name: "FTC Act (Section 5 Enforcement)",
    status: "ACTIVELY ENFORCED",
    penalty: "UP TO $53,088 PER VIOLATION (16 CFR 1.98)",
    description: "Leverages existing statutory authority to prosecute 'unfair or deceptive practices' related to AI.",
    impact: "All commercial enterprises marketing AI capabilities or utilizing customer data for training.",
  },
  {
    name: "EEOC Title VII Algorithmic Enforcement",
    status: "ACTIVE GUIDANCE",
    penalty: "BACK PAY + COMPENSATORY DAMAGES",
    description: "Enforces Title VII against employers using automated hiring tools that result in unlawful disparate impact.",
    impact: "Any US employer using AI for hiring, performance evaluation, or layoffs.",
  },
];

export default function JurisdictionsUnitedStatesPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <PageBanner size="sub" eyebrow="Jurisdictions" title={"Taking Hold in America"} tagline={"The US AI Regulatory Patchwork: State, Federal, and Sectoral"} />
      <section className="px-8 lg:px-20 py-16 text-center">
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          Wave 1 took effect January 1, 2026 (California AB 2013, Illinois HB 3773, CCPA updates).
          Wave 2 (August 2, 2026) brings EU Article 50 and California SB 942. Beneath them sits a
          widening lattice of state statutes with incompatible definitions and staggered effective
          dates. Without federal preemption or guidance, CISOs and General Counsels face a 50-state
          patchwork.
        </p>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          There is no federal layer to reconcile them. No single policy document can keep pace.
          Structure can.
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

      {/* Wave 2: State Laws */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            State Layer
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            The State Patchwork: No Two Are The Same
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {STATE_LAWS.map((law) => (
              <article key={law.name} className="border border-white/10 p-8 flex flex-col">
                <p className="text-xs font-light tracking-[0.18em] uppercase mb-4 text-white/60">
                  {law.status}
                </p>
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{law.name}</h3>
                <div className="text-sm tracking-[0.06em] uppercase text-[#C9A227] mb-5">
                  {law.penalty}
                </div>
                <p className="text-sm font-normal text-white/70 leading-relaxed mb-4">
                  {law.description}
                </p>
                <p className="text-xs text-white/50 leading-relaxed mt-auto border-t border-white/5 pt-4">
                  {law.impact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Federal Laws */}
      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Federal Layer
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            The Federal Framework
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEDERAL_LAWS.map((law) => (
              <article key={law.name} className="border border-white/10 p-8 flex flex-col">
                <p className="text-xs font-light tracking-[0.18em] uppercase mb-4 text-white/60">
                  {law.status}
                </p>
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{law.name}</h3>
                <div className="text-sm tracking-[0.06em] uppercase text-[#C9A227] mb-5">
                  {law.penalty}
                </div>
                <p className="text-sm font-normal text-white/70 leading-relaxed mb-4">
                  {law.description}
                </p>
                <p className="text-xs text-white/50 leading-relaxed mt-auto border-t border-white/5 pt-4">
                  {law.impact}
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
            While regulators scramble and laws multiply, EXFCT provides a single structural
            compliance layer that satisfies the strictest common denominator across every
            regime. One interceptor. One evidence ledger. One policy framework. Total coverage.
          </p>
          <p className="text-lg text-white/70 mb-12 leading-relaxed">
            Your AI systems are already in the permanent record. Your compliance should be too.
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