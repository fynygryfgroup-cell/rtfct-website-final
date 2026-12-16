import type { Metadata } from 'next';
import { PageBanner } from '@/components/templates'
import Link from 'next/link';

export const metadata: Metadata = {
  title: "United Kingdom — A Multi-Regulator Approach | EXFCT",
  description: "The UK's decentralized AI regulatory framework relies on existing regulators (ICO, FCA, CMA) to enforce sector-specific rules. EXFCT unifies compliance across all of them.",
};

const UK_REGULATORS = [
  {
    name: "ICO (Information Commissioner's Office)",
    domain: "Data Protection & Privacy",
    enforcement: "Enforces UK GDPR and data protection laws for AI systems processing personal data.",
    penalty: "Up to £17.5M or 4% of global turnover.",
  },
  {
    name: "FCA (Financial Conduct Authority)",
    domain: "Financial Services",
    enforcement: "Regulates AI use in financial markets, including algorithmic trading and credit scoring.",
    penalty: "Unlimited fines, public censure, or withdrawal of authorization.",
  },
  {
    name: "CMA (Competition and Markets Authority)",
    domain: "Competition & Consumer Protection",
    enforcement: "Ensures AI systems do not distort competition or harm consumers (e.g., through anti-competitive practices or misleading outputs).",
    penalty: "Up to 10% of global turnover for competition law breaches.",
  },
  {
    name: "Ofcom",
    domain: "Communications & Media",
    enforcement: "Oversees AI use in broadcasting, telecommunications, and online content (e.g., deepfakes, misinformation).",
    penalty: "Fines up to £18M or 10% of qualifying worldwide revenue (Online Safety Act 2023).",
  },
  {
    name: "MHRA (Medicines and Healthcare Products Regulatory Agency)",
    domain: "Healthcare & Medical Devices",
    enforcement: "Regulates AI as a medical device, ensuring safety, efficacy, and compliance with UKCA marking.",
    penalty: "Criminal prosecution, fines, or product recalls.",
  },
  {
    name: "HSE (Health and Safety Executive)",
    domain: "Workplace Safety",
    enforcement: "Ensures AI systems in workplaces do not compromise health and safety (e.g., autonomous machinery).",
    penalty: "Unlimited fines or imprisonment for severe breaches.",
  },
];

const UK_AI_PRINCIPLES = [
  {
    principle: "Safety, Security, and Robustness",
    description: "AI systems must be designed to minimize risks, including physical harm, cyber threats, and unintended consequences.",
  },
  {
    principle: "Appropriate Transparency and Explainability",
    description: "Organizations must communicate clearly when and how AI is used, and provide explanations for AI-generated decisions.",
  },
  {
    principle: "Fairness",
    description: "AI systems must not discriminate against individuals or groups and must address biases in data or algorithms.",
  },
  {
    principle: "Accountability and Governance",
    description: "Clear roles and responsibilities must be assigned for AI system development, deployment, and monitoring.",
  },
  {
    principle: "Redress",
    description: "Mechanisms must be in place to challenge and remedy AI-generated decisions that cause harm or unfair outcomes.",
  },
];

const KEY_LEGISLATION = [
  {
    name: "UK GDPR & Data Protection Act 2018",
    description: "Governs the processing of personal data in AI systems, including requirements for lawful basis, transparency, and data subject rights.",
  },
  {
    name: "Equality Act 2010",
    description: "Prohibits discrimination in AI-driven decisions (e.g., hiring, lending). The Equality and Human Rights Commission may investigate systemic AI-related discrimination.",
  },
  {
    name: "Consumer Rights Act 2015",
    description: "Governs consumer rights for goods and services, including those delivered by AI. Misleading AI-generated outputs may constitute unfair commercial practices.",
  },
  {
    name: "Automated and Electric Vehicles Act 2018",
    description: "Regulates AI in autonomous vehicles, including liability for accidents and data recording requirements.",
  },
];

export default function JurisdictionsUnitedKingdomPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <PageBanner size="sub" eyebrow="Jurisdictions" title={"United Kingdom: A Multi-Regulator Approach"} tagline={"A Decentralized Approach"} />
      <section className="px-8 lg:px-20 py-16 text-center">
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          The UK does not have a single AI law. Instead, it relies on a decentralized framework where existing
          regulators (ICO, FCA, CMA, Ofcom, etc.) enforce AI compliance within their respective domains. This
          approach is flexible but complex, as businesses must navigate multiple regulatory expectations.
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

      {/* UK Regulators */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Sector-Specific Enforcement
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            UK Regulators & Their Domains
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {UK_REGULATORS.map((regulator) => (
              <article key={regulator.name} className="border border-white/10 p-8 flex flex-col">
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{regulator.name}</h3>
                <p className="text-sm font-bold text-white/90 mb-2">{regulator.domain}</p>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  {regulator.enforcement}
                </p>
                <p className="text-xs text-[#C9A227] tracking-[0.06em] uppercase mt-auto">
                  {regulator.penalty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* UK AI Principles */}
      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Government Guidelines
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            UK AI Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {UK_AI_PRINCIPLES.map((principle) => (
              <article key={principle.principle} className="border border-white/10 p-8 flex flex-col">
                <h3 className="text-lg font-light uppercase mb-4 leading-tight">{principle.principle}</h3>
                <p className="text-sm text-white/70 leading-relaxed mt-auto">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Legislation */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Legal Framework
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            Key UK Legislation Affecting AI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {KEY_LEGISLATION.map((law) => (
              <article key={law.name} className="border border-white/10 p-8 flex flex-col">
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{law.name}</h3>
                <p className="text-sm text-white/70 leading-relaxed mt-auto">
                  {law.description}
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
            The UK’s multi-regulator approach is complex, but EXFCT simplifies compliance. Our structural layer
            automatically adapts to sector-specific rules—whether you’re dealing with the ICO, FCA, or CMA—so
            you can deploy AI with confidence.
          </p>
          <p className="text-lg text-white/70 mb-12 leading-relaxed">
            With EXFCT, you’re not just compliant—you’re ahead of the curve.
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