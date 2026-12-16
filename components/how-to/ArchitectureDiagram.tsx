'use client'

import { useState } from 'react'

interface FlowNode {
  id: string
  step: string
  label: string
  subtitle: string
  placement: string
  executionPosture: string
  cryptoPosture: string
  headers: string[]
  detail: string
}

const NODES: FlowNode[] = [
  {
    id: 'client-app',
    step: '01',
    label: 'CLIENT APP / AGENT',
    subtitle: 'Origin Runtime',
    placement: 'Customer VPC · Application or Agent Runtime',
    executionPosture: 'Unmodified SDKs via single base-URL swap to https://gateway.exfct.com/v1',
    cryptoPosture: 'Raw prompts and payloads remain inside your custody boundary when BYOK / zero-knowledge encryption is enabled (MSA § 6.3).',
    headers: ['Authorization: Bearer <exfct-key>'],
    detail:
      'Your OpenAI, Anthropic, Gemini, Bedrock, Azure, Vertex, or autonomous agent runtime routes requests through the EXFCT edge endpoint or emits out-of-band Record telemetry without runtime inference latency impact.',
  },
  {
    id: 'clearance-gateway',
    step: '02',
    label: 'CLEARANCE GATEWAY',
    subtitle: 'Perimeter Enforcement',
    placement: 'Edge Perimeter · Inline Evaluation',
    executionPosture: 'Inline prompt and response gating before model ingress and client egress (Clearance (+) add-on)',
    cryptoPosture: 'Deterministic policy-pack evaluation returning verifiable x-exfct-* decision headers with zero raw-payload retention under zero-knowledge mode.',
    headers: ['x-exfct-outcome', 'x-exfct-risk', 'x-exfct-flagged', 'x-exfct-enforced'],
    detail:
      'Evaluates every inference against active jurisdictional policy packs (US federal/state, EU AI Act, HIPAA, SEC/FINRA) inline, allowing, redacting, or blocking non-compliant traffic before it crosses the boundary.',
  },
  {
    id: 'tribunal-guard',
    step: '03',
    label: 'TRIBUNAL RUNTIME GUARD',
    subtitle: 'Autonomous Execution',
    placement: 'Agent Tool-Call Boundary · Observe / Enforce / Orchestrate',
    executionPosture: 'Retrospective, Real-time, and Pre-execution governance across multi-step agent tool calls',
    cryptoPosture: 'Every causal step and tool invocation is sealed into a signed Cryptographic Attestation Record (CAR) linked to its parent decision.',
    headers: ['x-exfct-outcome', 'x-exfct-enforced'],
    detail:
      'Monitors and gates autonomous tool execution across Observe (Firm), Enforce (Enterprise), and Orchestrate (Sovereign) layers—preventing unauthorized state mutations, privilege escalation, or unapproved disclosures.',
  },
  {
    id: 'vlt-ledger',
    step: '04',
    label: 'VLT SHA3-256 LEDGER',
    subtitle: 'Evidentiary Persistence',
    placement: 'Append-Only Hash-Chained Vault',
    executionPosture: 'Asynchronous persistence without runtime inference latency impact',
    cryptoPosture: 'SHA3-256 hash-chained, Merkle-attested Cryptographic Attestation Records (CARs) encrypted with customer-managed BYOK / HSM keys.',
    headers: ['vlt-retention-floor: 1,095d / 1,460d'],
    detail:
      'Anchors every Record capture, Clearance decision, and Tribunal intervention into a tamper-evident ledger engineered to support statutory 1,095-day (3-year) and 1,460-day (4-year) retention floors.',
  },
]

export default function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>(NODES[0].id)
  const active = NODES.find((n) => n.id === activeId) ?? NODES[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-white/55">
        <span>HOVER OR SELECT ANY NODE TO INSPECT EXECUTION &amp; CRYPTOGRAPHIC POSTURE</span>
        <span className="text-[#C9A227]">MSA § 6.3 · ZERO-KNOWLEDGE OPTION</span>
      </div>

      {/* 4-node horizontal flow */}
      <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-4 border border-white/50">
        {NODES.map((node, idx) => {
          const isActive = node.id === active.id
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
              aria-pressed={isActive}
              className={`relative flex flex-col justify-between p-5 text-left transition-colors ${
                isActive ? 'bg-[#050505] text-white' : 'bg-[#050505] text-white/75 hover:bg-[#050505]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                  <span className={isActive ? 'text-[#C9A227]' : 'text-white/45'}>NODE {node.step}</span>
                  {idx < NODES.length - 1 && (
                    <span aria-hidden="true" className="hidden md:inline text-white/35">
                      →
                    </span>
                  )}
                </div>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-white">
                  {node.label}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-white/50">
                  {node.subtitle}
                </p>
              </div>
              <div
                className={`mt-4 h-[2px] w-full ${isActive ? 'bg-[#C9A227]' : 'bg-white/10'}`}
                aria-hidden="true"
              />
            </button>
          )
        })}
      </div>

      {/* Live node telemetry panel */}
      <div className="border border-white/50 bg-[#050505] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/50 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A227]">
              NODE {active.step} · {active.subtitle}
            </p>
            <h3 className="mt-1 text-base font-light uppercase tracking-[0.16em] text-white">
              {active.label}
            </h3>
          </div>
          <span className="border border-white/50 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/70">
            {active.placement}
          </span>
        </div>

        <p className="mt-4 text-sm font-normal leading-relaxed text-white/80">{active.detail}</p>

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/50 pt-5 md:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A227]">EXECUTION POSTURE</p>
            <p className="mt-1.5 text-sm font-normal leading-relaxed text-white/80">
              {active.executionPosture}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A227]">
              CRYPTOGRAPHIC POSTURE
            </p>
            <p className="mt-1.5 text-sm font-normal leading-relaxed text-white/80">
              {active.cryptoPosture}
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-white/50 pt-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/50">
            WIRE SIGNALS &amp; EVIDENCE MARKERS
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {active.headers.map((header) => (
              <span
                key={header}
                className="border border-white/50 bg-[#050505] px-2.5 py-1 text-xs font-normal tracking-[0.06em] text-[#C9A227]"
              >
                {header}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
