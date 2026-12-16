import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'
import TribunalDepthSlider from '@/components/TribunalDepthSlider'
import { Wide } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Tribunal — Runtime Autonomous Agent Execution Guard — EXFCT',
  description:
    'Embedded execution guard inside autonomous agent loops that evaluates and gates tool invocations, writes, memory mutations, and sub-agent delegations before they execute.',
}

export default function ProductTribunalPage() {
  return (
    <ProductDossier
      subtitle="Runtime Autonomous Agent Execution Guard"
      title="Tribunal: Agent Execution Guard"
      statusLabel="Available on Firm, Enterprise & Sovereign"
      breadcrumb={[
        { label: 'Product', href: '/product' },
        { label: 'The Suite', href: '/product#suite' },
        { label: 'Tribunal' },
      ]}
      whatItIs="Embedded execution guard operating inside autonomous agent loops to evaluate and gate proposed tool invocations, database writes, memory mutations, and sub-agent delegations before they execute."
      overview={
        <p>
          Clearance governs a single turn at the perimeter. Tribunal governs the multi-step, stateful agent loop.
          It is engineered around three escalating governance layers matched to agent autonomy and causal chain
          depth — Observe, Enforce, and Orchestrate — and runs in three modes: Retrospective, Real-time, and
          Pre-execution. Every adjudication is sealed as a Cryptographic Attestation Record (CAR) into the VLT.
        </p>
      }
      features={[
        {
          term: 'Layer 1 · Observe (Firm — $3,500/mo)',
          body: 'Passive causal-graph reconstruction and anomaly telemetry for human-in-the-loop agents (up to 6 causal steps P95 · 10 concurrent traces).',
        },
        {
          term: 'Layer 2 · Enforce (Enterprise — $5,000/mo)',
          body: 'Active inline pre-action gating and human-approval holds for semi-autonomous agents (7–20 causal steps P95 · 11–50 concurrent threads).',
        },
        {
          term: 'Layer 3 · Orchestrate (Sovereign — Included)',
          body: 'Full multi-agent causal graph governance across branching sub-agent delegations and dedicated single-tenant control planes (21+ causal steps · 51+ concurrent threads).',
        },
      ]}
      callout={{
        heading: 'Three Modes',
        body: (
          <dl className="space-y-4">
            <div>
              <dt className="uppercase tracking-[0.15em] text-white text-sm">Retrospective</dt>
              <dd>Reconstructs the full causal chain of a completed agent run from its sealed record.</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.15em] text-white text-sm">Real-time</dt>
              <dd>Evaluates each step while the agent loop runs and flags anomalies as they occur.</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.15em] text-white text-sm">Pre-execution</dt>
              <dd>Gates each proposed tool call, write, memory mutation, or delegation before it executes.</dd>
            </div>
          </dl>
        ),
      }}
      useCases={{
        heading: 'Enterprise Use Cases',
        items: [
          {
            term: 'Autonomous Operations Agents',
            body: 'Hold high-impact tool calls and database writes for human approval before execution.',
          },
          {
            term: 'Multi-Agent Workflows',
            body: 'Govern branching sub-agent delegations with a single causal graph across the whole run.',
          },
          {
            term: 'Post-Incident Review',
            body: 'Replay the exact chain of agent decisions behind an outcome from its sealed record.',
          },
        ],
      }}
      ctaStrip={{ current: '/product/tribunal' }}
    >
      <Wide heading="Causal-Chain Depth Explorer">
        <TribunalDepthSlider />
      </Wide>
    </ProductDossier>
  )
}
