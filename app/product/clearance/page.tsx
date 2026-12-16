import type { Metadata } from 'next'
import Link from 'next/link'
import ProductDossier from '@/components/ProductDossier'

export const metadata: Metadata = {
  title: "Clearance — Inference-Time Enforcement — EXFCT",
  description: "The go/no-go engine. Clearance evaluates every AI interaction at inference time. Block, quarantine, or alert.",
}

const EU_BADGE = {
  background: '#CC5500',
  color: '#FFFFFF',
}

export default function ProductInterceptorPage() {
  return (
    <ProductDossier
      subtitle="Inference-Time Enforcement"
      title="EXFCT Clearance"
      statusLabel="Available"
      whatItIs="The go/no-go engine. Evaluates every AI interaction at the point of generation before the response reaches the user."
      overview={
        <p>
          Policy is not documentation — policy is architecture. Clearance evaluates every AI
          interaction in real time at inference. Bring Your Own Policy (BYOP) engine. Ingest custom
          corporate policies, statutory frameworks, or ethical rules formatted in standard YAML/JSON
          without vendor lock-in. Block, quarantine, or alert. Risk-scored. Automated.
          Hosted at the edge: point your existing OpenAI-compatible client at the Clearance URL. Every new deployment starts in watch-only mode so you can see what it would catch, then switch on blocking when you’re ready.
        </p>
      }
      features={[
        {
          term: 'Inference-Time Policy Interception',
          body: 'Evaluates prompts before they reach the model and completions before they reach the user.',
        },
        {
          term: 'Bring Your Own Policy (BYOP) Engine',
          body: 'Ingest custom corporate policies, statutory frameworks, or ethical rules formatted in standard YAML/JSON without vendor lock-in.',
        },
        {
          term: 'Dynamic 1–100 Risk Scoring',
          body: 'Granular, interaction-level risk scoring with user-configurable enforcement thresholds.',
        },
        {
          term: 'Automated Remediation Workflows',
          body: 'Immediate automated execution — block payload, quarantine for review, or generate alert — without human intervention delays.',
        },
        {
          term: 'Hosted Edge Clearance Gateway',
          body: 'Runs as an OpenAI-compatible gateway on Cloudflare’s edge network. Integration is a base-URL change; requests pass through the EXFCT gateway on the way to your model provider.',
        },
      ]}
      callout={{
        heading: 'Three Ways To Run It',
        body: (
          <dl className="space-y-4">
            <div>
              <dt className="uppercase tracking-[0.15em] text-white text-sm">Watch</dt>
              <dd>Every prompt and answer is checked, scored, and sealed as evidence. Nothing is changed or stopped; findings are flagged for your team. Every new deployment starts here so you can see what it would catch.</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.15em] text-white text-sm">Review</dt>
              <dd>Risky requests or answers are held before delivery. A named reviewer approves, edits, or rejects each one; rules can require two different people. Edits are re-checked before release.</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.15em] text-white text-sm">Block</dt>
              <dd>Violations are stopped. A blocked prompt never reaches the model; a blocked answer never reaches the user. Sensitive data (SSNs, card numbers, medical record numbers, secrets) can be redacted instead of blocked. Running in blocking mode on EXFCT’s own AI workforce.</dd>
            </div>
            <p className="text-white/50 text-sm">Modes are set per rule, so one deployment can watch some policies, hold others for review, and block the rest. Every decision is sealed as evidence in all three.</p>
          </dl>
        ),
      }}
      useCases={{
        heading: 'Enterprise Use Cases',
        items: [
          {
            term: 'Enterprise Chatbot Governance',
            body: 'Hold or block non-compliant or policy-violating outputs before they are displayed to internal or external users.',
          },
          {
            term: 'Automated HR & Hiring Tools',
            body: 'Real-time screening to identify and flag discriminatory bias in automated recruitment scoring pipelines.',
          },
          {
            term: 'Financial Model Protection',
            body: 'Redact or block PII/PHI disclosure and confidential-data leaks in production models.',
          },
        ],
      }}
      actions={
        <a href="/plans" className="prague-btn">
          <span className="a-btn-line" />
          See plans
        </a>
      }
    >
      <section className="px-8 lg:px-20 pb-24 max-w-5xl">
        <div className="relative border p-8 lg:p-10" style={{ borderColor: 'rgba(255,255,255,0.5)', backgroundColor: '#050505' }}>
          <div
            className="absolute top-0 right-0 px-3 py-1.5 text-[12px] font-light uppercase tracking-[0.15em]"
            style={{ backgroundColor: EU_BADGE.background, color: EU_BADGE.color }}
          >
            EU AI ACT READY
          </div>

          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
            Clearance Core with EU-Specific Policy Packs
          </p>
          <h2 className="text-2xl font-light uppercase leading-tight mb-6">
            EU AI Act Support
          </h2>

          <p className="text-sm font-normal text-white/70 leading-relaxed mb-6">
            Clearance checks EU AI Act transparency and disclosure rules (Article 50) at inference time
            and flags gaps. Load the EU policy packs to:
          </p>

          <ul className="text-sm font-normal text-white/70 leading-relaxed list-disc pl-5 space-y-2 mb-8">
            <li>Log all high-risk AI interactions (Annex III alignment).</li>
            <li>Generate attestations for regulatory requests.</li>
            <li>Flag non-compliant outputs before they reach users.</li>
            <li>Retain records for 1,095+ days (the EU AI Act minimum is six months; Colorado SB 26-189 requires three years).</li>
          </ul>

          <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-4 text-white">
            Key Features for EU
          </h2>
          <ul className="text-sm font-normal text-white/70 leading-relaxed list-disc pl-5 space-y-2 mb-8">
            <li>
              <strong className="font-normal text-white">Pre-configured EU Policy Packs:</strong>{' '}
              GDPR, AI Act Annex III, ePrivacy.
            </li>
            <li>
              <strong className="font-normal text-white">Jurisdiction-Aware Retention:</strong>{' '}
              Automatically adjusts to EU mandates.
            </li>
            <li>
              <strong className="font-normal text-white">Signed Attestations:</strong>{' '}
              Exports in EU-compliant formats (PDF/JSON with embedded hashes).
            </li>
            <li>
              <strong className="font-normal text-white">Edge Clearance Gateway:</strong> Hosted on
              Cloudflare’s network; no software to install in your infrastructure.
            </li>
          </ul>

          <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-4 text-white">
            Use Cases
          </h2>
          <ul className="text-sm font-normal text-white/70 leading-relaxed list-disc pl-5 space-y-2 mb-10">
            <li>
              <strong className="font-normal text-white">High-Risk AI Systems:</strong> Enforce
              Article 9 (risk management) and Article 10 (data governance).
            </li>
            <li>
              <strong className="font-normal text-white">Transparency Obligations:</strong>{' '}
              Automate Article 13 (transparency and information to deployers) and Article 50 (disclosure to persons interacting with AI
              authorities).
            </li>
            <li>
              <strong className="font-normal text-white">Cross-Border Compliance:</strong> Single
              deployment for EU + US (no duplicate systems).
            </li>
          </ul>

          <Link href="/connect?pack=eu" className="prague-btn">
            <span className="a-btn-line" />
            Deploy for EU AI Act
          </Link>
        </div>
      </section>
    </ProductDossier>
  )
}
