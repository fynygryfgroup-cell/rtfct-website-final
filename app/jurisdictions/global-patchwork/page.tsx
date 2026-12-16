import type { Metadata } from 'next';
import { PageBanner } from '@/components/templates'
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Global Patchwork — Navigating Multi-Layered AI Regulation | EXFCT",
  description: "AI regulation operates across municipal, state, national, international, and multilateral levels. EXFCT unifies compliance across all of them.",
};

const REGULATION_LEVELS = [
  {
    level: "1. Municipal & Local",
    description: "Local ordinances focus on consumer protection, labor rights, and algorithmic fairness in employment decisions.",
    examples: [
      {
        name: "NYC Local Law 144",
        description: "Mandates annual bias audits for AI hiring tools in NYC.",
        penalty: "$500 first violation • $1,500 subsequent",
      },
      {
        name: "Chicago Municipal Code",
        description: "Requires consent and disclosures for AI video interview analysis.",
        penalty: "Statutory damages + class-action exposure",
      },
      {
        name: "San Francisco Facial Recognition Ban",
        description: "Prohibits municipal use of facial recognition and imposes transparency requirements for commercial AI.",
        penalty: "Up to $10,000 per violation",
      },
    ],
  },
  {
    level: "2. State & Regional (U.S.)",
    description: "States are the primary sandbox for AI regulation, focusing on high-risk governance, training data disclosures, and consumer transparency.",
    examples: [
      {
        name: "Colorado SB 26-189 (ADMT)",
        description: "Effective January 1, 2027. Notice, disclosure, and opt-out for automated decision-making in consequential domains. The replacement for SB 24-205, repealed on May 14, 2026.",
        penalty: "Notice, disclosure, and opt-out obligations",
      },
      {
        name: "California AB 2013 / SB 942",
        description: "Mandates training dataset disclosures, safety frameworks, and watermarking for AI media.",
        penalty: "Up to $2,500 per violation",
      },
      {
        name: "Texas TRAIGA",
        description: "Prohibits AI models designed to induce self-harm, deceive voters, or systematically discriminate.",
        penalty: "Up to $10,000 per infraction",
      },
    ],
  },
  {
    level: "3. Federal & National (U.S.)",
    description: "Federal regulation balances Executive Orders with agency-driven enforcement (FTC, EEOC).",
    examples: [
      {
        name: "Executive Order 14409",
        description: "Establishes a federal framework for AI safety, security, and trustworthiness, including a voluntary 30-day pre-release review for covered frontier models.",
        penalty: "Loss of federal contracts + debarment",
      },
      {
        name: "FTC Act (Section 5)",
        description: "Prosecutes 'unfair or deceptive practices' related to AI, including bias, unauthorized data scraping, and deepfakes.",
        penalty: "Up to $53,088 per violation (16 CFR 1.98) + algorithmic disgorgement",
      },
      {
        name: "EEOC Algorithmic Accountability",
        description: "Enforces Title VII against employers using AI hiring tools that result in disparate impact.",
        penalty: "Back pay + compensatory/punitive damages",
      },
    ],
  },
  {
    level: "4. International",
    description: "Comprehensive, horizontal legislation with extraterritorial reach (e.g., EU AI Act, UK framework).",
    examples: [
      {
        name: "EU AI Act",
        description: "Risk-based framework with prohibitions on unacceptable risk systems and strict obligations for high-risk AI.",
        penalty: "Up to €15M or 3% global turnover (high-risk, Article 99(4)); up to €35M or 7% (prohibited practices, Article 99(3))",
      },
      {
        name: "UK AI Regulatory Framework",
        description: "Decentralized, sector-led approach enforced by existing regulators (ICO, FCA, CMA).",
        penalty: "Varies by regulator (e.g., £17.5M or 4% turnover under UK GDPR)",
      },
      {
        name: "China Generative AI Measures",
        description: "China Generative AI Measures (2023): Requires security assessments, real-name registration, and alignment with state ideological requirements for public-facing AI.",
        penalty: "Service suspension; criminal liability where conduct constitutes a crime",
      },
    ],
  },
  {
    level: "5. Cross-Governmental & Multilateral",
    description: "International treaties and consensus models that influence domestic legislation.",
    examples: [
      {
        name: "Council of Europe AI Convention",
        description: "First legally binding international treaty on AI, focusing on human rights, democracy, and the rule of law.",
        penalty: "State-level liability under international law",
      },
      {
        name: "UN AI Resolution",
        description: "Global consensus resolution calling for safe, secure, and trustworthy AI development.",
        penalty: "Diplomatic pressure + trade restrictions",
      },
      {
        name: "OECD AI Principles",
        description: "Standards for responsible AI (fairness, transparency, robustness, security, accountability).",
        penalty: "Influential international standard for responsible AI, referenced by regulators and courts as guidance.",
      },
    ],
  },
];

const COMPLIANCE_ACTION_PLAN = [
  {
    step: "1. Conduct an AI Inventory",
    description: "Map every algorithm, automated tool, and generative model currently deployed internally or offered commercially.",
  },
  {
    step: "2. Determine Jurisdiction & Risk Class",
    description: "Check if systems fall under EU AI Act Annex III, Colorado/California/Texas 'consequential decisions,' or NYC AEDTs.",
  },
  {
    step: "3. Establish Human-in-the-Loop Safeguards",
    description: "Ensure high-impact decisions (hiring, financing, contract terminations) undergo human review and offer opt-out mechanisms.",
  },
  {
    step: "4. Implement Technical Disclosures",
    description: "Embed latent provenance watermarking and user notices across all generative outputs.",
  },
  {
    step: "5. Automate Auditing & Monitoring",
    description: "Deploy continuous compliance checks, bias monitoring, and privacy verification as background processes.",
  },
];

export default function JurisdictionsGlobalPatchworkPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <PageBanner size="sub" eyebrow="Jurisdictions" title={"Navigating the Global AI Patchwork"} tagline={"Multi-Layered Regulation"} />
      <section className="px-8 lg:px-20 py-16 text-center">
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          AI regulation operates across <strong>five levels</strong>: municipal, state, national, international, and
          multilateral. Each layer has its own rules, penalties, and enforcement mechanisms. Without a
          unified compliance strategy, businesses risk falling through the cracks—or worse, facing
          overlapping and conflicting obligations.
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

      {/* Regulation Levels */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Five Layers of AI Governance
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            From Local Ordinances to Global Treaties
          </h2>
          <div className="space-y-24">
            {REGULATION_LEVELS.map((level) => (
              <div key={level.level} className="border-t border-white/10 pt-12">
                <h3 className="text-2xl font-light uppercase mb-6">{level.level}</h3>
                <p className="text-lg text-white/70 mb-8">{level.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {level.examples.map((example) => (
                    <article key={example.name} className="border border-white/10 p-6">
                      <h4 className="text-lg font-light uppercase mb-3">{example.name}</h4>
                      <p className="text-sm text-white/70 mb-4">{example.description}</p>
                      <p className="text-xs text-[#C9A227] tracking-[0.06em] uppercase">
                        {example.penalty}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Action Plan */}
      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Your Roadmap to Compliance
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            Global AI Compliance Action Plan
          </h2>
          <div className="space-y-8">
            {COMPLIANCE_ACTION_PLAN.map((step) => (
              <div key={step.step} className="border border-white/10 p-8">
                <h3 className="text-xl font-light uppercase mb-4">{step.step}</h3>
                <p className="text-white/70">{step.description}</p>
              </div>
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
            EXFCT Covers Every Jurisdiction, From Day One
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            The global AI patchwork is complex, but EXFCT simplifies compliance. Our structural layer
            automatically enforces the strictest common denominator across all jurisdictions—so you
            can deploy AI anywhere, without fear of regulatory or social calamities.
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