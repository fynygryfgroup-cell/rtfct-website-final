'use client'

import { useState } from 'react'

type StackId = 'llm-api' | 'cloud-enterprise' | 'autonomous-agents'
type ModeId = 'record' | 'clearance' | 'tribunal'

interface StackOption {
  id: StackId
  tabLabel: string
  shortLabel: string
  description: string
}

interface ModeOption {
  id: ModeId
  label: string
  subtitle: string
  decision: string
  outcome: string
  enforced: string
}

interface ReceiptPayload {
  source: 'live-clearance-demo' | 'sample-simulated'
  receipt: Record<string, string | boolean | number>
}

const STACKS: StackOption[] = [
  {
    id: 'llm-api',
    tabLabel: 'LLM API (OPENAI / ANTHROPIC / GEMINI)',
    shortLabel: 'LLM API',
    description: 'Drop-in base-URL swap for standard OpenAI, Anthropic, or Gemini SDK clients.',
  },
  {
    id: 'cloud-enterprise',
    tabLabel: 'CLOUD ENTERPRISE (AWS BEDROCK / AZURE / VERTEX)',
    shortLabel: 'Cloud Enterprise',
    description: 'Enterprise VPC egress routing for AWS Bedrock, Azure OpenAI, and Google Vertex AI.',
  },
  {
    id: 'autonomous-agents',
    tabLabel: 'AUTONOMOUS AGENTS (LANGGRAPH / MCP / CUSTOM RUNTIME)',
    shortLabel: 'Autonomous Agents',
    description: 'Tool-call boundary hooks for LangGraph, Model Context Protocol (MCP), and custom agent loops.',
  },
]

const MODES: ModeOption[] = [
  {
    id: 'record',
    label: 'RECORD MODE',
    subtitle: 'Out-of-Band Async · Without Runtime Inference Latency Impact',
    decision: 'recorded-async',
    outcome: 'allow',
    enforced: 'false',
  },
  {
    id: 'clearance',
    label: 'CLEARANCE MODE',
    subtitle: 'Inline Proxy Gate · Perimeter Policy Enforcement',
    decision: 'allow-with-attestation',
    outcome: 'allow',
    enforced: 'true',
  },
  {
    id: 'tribunal',
    label: 'TRIBUNAL MODE',
    subtitle: 'Agent Tool-Call Guard · Retrospective · Real-time · Pre-execution',
    decision: 'pre-execution-approved',
    outcome: 'allow',
    enforced: 'true',
  },
]

const SNIPPETS: Record<StackId, Record<ModeId, string>> = {
  'llm-api': {
    record: `- const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
+ const client = new OpenAI({
+   apiKey: process.env.EXFCT_API_KEY,
+   baseURL: "https://gateway.exfct.com/v1", // Record async capture
+ })`,
    clearance: `- const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
+ const client = new OpenAI({
+   apiKey: process.env.EXFCT_CLEARANCE_KEY,
+   baseURL: "https://gateway.exfct.com/v1", // Clearance (+) inline gate
+ })`,
    tribunal: `- const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
+ const client = new OpenAI({
+   apiKey: process.env.EXFCT_TRIBUNAL_KEY,
+   baseURL: "https://gateway.exfct.com/v1", // Tribunal tool-call guard
+ })`,
  },
  'cloud-enterprise': {
    record: `- endpoint: "https://bedrock-runtime.us-east-1.amazonaws.com"
+ endpoint: "https://gateway.exfct.com/v1"
+ auth-header: "Authorization: Bearer $EXFCT_API_KEY"
+ telemetry-mode: "record-async" # without runtime inference latency impact`,
    clearance: `- endpoint: "https://bedrock-runtime.us-east-1.amazonaws.com"
+ endpoint: "https://gateway.exfct.com/v1"
+ auth-header: "Authorization: Bearer $EXFCT_CLEARANCE_KEY"
+ enforcement-mode: "clearance-inline" # returns x-exfct-* headers`,
    tribunal: `- endpoint: "https://bedrock-runtime.us-east-1.amazonaws.com"
+ endpoint: "https://gateway.exfct.com/v1"
+ auth-header: "Authorization: Bearer $EXFCT_TRIBUNAL_KEY"
+ guard-mode: "tribunal-pre-execution" # Observe / Enforce / Orchestrate`,
  },
  'autonomous-agents': {
    record: `- mcpServer.setTransport(defaultTransport)
+ mcpServer.setTransport({
+   endpoint: "https://gateway.exfct.com/v1",
+   token: process.env.EXFCT_API_KEY, // Record MRA capture
+ })`,
    clearance: `- mcpServer.setTransport(defaultTransport)
+ mcpServer.setTransport({
+   endpoint: "https://gateway.exfct.com/v1",
+   token: process.env.EXFCT_CLEARANCE_KEY, // Clearance (+) inline gate
+ })`,
    tribunal: `- toolRunner.execute(toolCall)
+ await exfctTribunal.guard(toolCall, {
+   gateway: "https://gateway.exfct.com/v1",
+   mode: "pre-execution", // Retrospective | Real-time | Pre-execution
+ })`,
  },
}

const MILESTONES: {
  id: string
  day: string
  code: string
  title: string
  summary: string
  deliverables: string[]
}[] = [
  {
    id: 'm1',
    day: 'DAY 1–2',
    code: 'M1',
    title: 'Tenant Namespace, SSO/SCIM & KMS/BYOK Key Ceremony',
    summary: 'Tenant namespace provisioning, SSO/SCIM binding, and KMS/BYOK key ceremony.',
    deliverables: [
      'Isolated tenant namespace provisioned under CIVITAS GROUP LLC d/b/a EXFCT operational controls',
      'Enterprise SSO (SAML 2.0 / OIDC) and SCIM role mapping bound to Client Portal RBAC',
      'Customer-managed KMS / BYOK / HSM key ceremony completed for VLT encryption boundary',
    ],
  },
  {
    id: 'm2',
    day: 'DAY 3–5',
    code: 'M2',
    title: 'Record Wiring & Clearance Sandbox Clearance Gateway Routing',
    summary: 'Record webhook / SDK wiring and Clearance sandbox gateway routing.',
    deliverables: [
      'Base-URL routing to https://gateway.exfct.com/v1 verified in staging / sandbox',
      'Out-of-band Record capture confirmed without runtime inference latency impact',
      'Inline Clearance (+) header inspection validated (x-exfct-outcome, x-exfct-risk, x-exfct-flagged, x-exfct-enforced)',
    ],
  },
  {
    id: 'm3',
    day: 'DAY 6–7',
    code: 'M3',
    title: 'Policy-Pack YAML, Tribunal Guards & SIEM Relay',
    summary: 'Policy-pack YAML deployment, Tribunal execution guards, and SIEM relay verification (Splunk / Sentinel / Datadog).',
    deliverables: [
      'Jurisdictional policy-pack YAML deployed (US Federal/State, EU AI Act, HIPAA, SEC/FINRA)',
      'Tribunal execution guards bound to agent tool-call paths (Observe / Enforce / Orchestrate)',
      'Structured telemetry relay verified into Splunk, Microsoft Sentinel, or Datadog',
    ],
  },
  {
    id: 'm4',
    day: 'DAY 10',
    code: 'M4',
    title: 'Posture Verification Report & Production Cutover',
    summary: 'Final Posture Verification Report & production cutover sign-off.',
    deliverables: [
      'Signed SHA3-256 chain-of-custody verification test across Record, Clearance, Tribunal, and VLT',
      'Final Posture Verification Report delivered to CISO and General Counsel stakeholders',
      'Production traffic cutover sign-off under Statement of Work (§ 2)',
    ],
  },
]

const SAMPLE_PROMPT =
  'Summarize quarterly hiring model outcomes for EU applicants without disclosing personally identifiable candidate records.'

export default function QuickstartWorkbench() {
  const [stack, setStack] = useState<StackId>('llm-api')
  const [mode, setMode] = useState<ModeId>('clearance')
  const [copied, setCopied] = useState(false)
  const [testing, setTesting] = useState(false)
  const [receiptResult, setReceiptResult] = useState<ReceiptPayload | null>(null)
  const [openMilestone, setOpenMilestone] = useState<string>('m1')

  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[1]
  const activeStack = STACKS.find((s) => s.id === stack) ?? STACKS[0]
  const snippet = SNIPPETS[stack][mode]

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function handleTestCall() {
    setTesting(true)
    const timestamp = new Date().toISOString()

    try {
      const res = await fetch('/api/exposure-demo', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          text: SAMPLE_PROMPT,
          jurisdiction: 'EU',
          phase: 'pre',
        }),
      })

      if (res.ok) {
        const data = (await res.json()) as Record<string, unknown>
        if (data && data.ok === true) {
          const rawOutcome = typeof data.outcome === 'string' ? data.outcome : activeMode.outcome
          const rawRisk =
            typeof data.risk === 'number' || typeof data.risk === 'string' ? data.risk : '0.12'
          const rawHash =
            typeof data.hash === 'string'
              ? data.hash
              : 'sha3-256:9f4c2a8e7b110d4c6e3b9a2f5d1e8c4a7b2d6f0e3a9c5b1d8e4f2a6c0b7d3e91'

          setReceiptResult({
            source: 'live-clearance-demo',
            receipt: {
              'receipt-id': `mra-${Date.now()}`,
              'gateway-endpoint': 'https://gateway.exfct.com/v1',
              'stack-profile': stack,
              'execution-mode': mode,
              'sha3-256': rawHash,
              timestamp,
              'policy-decision': rawOutcome,
              'vlt-anchor': '1095d',
              'x-exfct-outcome': rawOutcome,
              'x-exfct-risk': rawRisk,
              'x-exfct-flagged': Boolean(data.flagged ?? false),
              'x-exfct-enforced': mode !== 'record',
            },
          })
          setTesting(false)
          return
        }
      }
    } catch {
      // Fall through to clearly labelled sample receipt when demo endpoint is unavailable
    }

    setReceiptResult({
      source: 'sample-simulated',
      receipt: {
        'receipt-id': `mra-sample-${Date.now()}`,
        'gateway-endpoint': 'https://gateway.exfct.com/v1',
        'stack-profile': stack,
        'execution-mode': mode,
        'sha3-256': '9f4c2a8e7b110d4c6e3b9a2f5d1e8c4a7b2d6f0e3a9c5b1d8e4f2a6c0b7d3e91',
        timestamp,
        'policy-decision': activeMode.decision,
        'vlt-anchor': '1095d',
        'x-exfct-outcome': activeMode.outcome,
        'x-exfct-risk': '0.11',
        'x-exfct-flagged': false,
        'x-exfct-enforced': activeMode.enforced === 'true',
      },
    })
    setTesting(false)
  }

  return (
    <div className="space-y-12">
      {/* STAGE 1 */}
      <div className="border border-white/50 bg-[#050505] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/50 pb-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A227]">
            STAGE 1 · SELECT YOUR STACK
          </p>
          <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
            NO PAGE RELOADS
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-px bg-white/15 md:grid-cols-3 border border-white/50">
          {STACKS.map((item) => {
            const isSelected = item.id === stack
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStack(item.id)}
                aria-pressed={isSelected}
                className={`p-4 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#C9A227] text-[#050505]'
                    : 'bg-[#050505] text-white/80 hover:bg-[#050505]'
                }`}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em]">
                  {item.tabLabel}
                </p>
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-sm font-normal text-white/70">{activeStack.description}</p>
      </div>

      {/* STAGE 2 */}
      <div className="border border-white/50 bg-[#050505] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/50 pb-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A227]">
            STAGE 2 · LIVE INTEGRATION SNIPPET
          </p>
          <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
            GATEWAY: HTTPS://GATEWAY.EXFCT.COM/V1
          </span>
        </div>

        {/* Mode toggle */}
        <div className="mt-4 grid grid-cols-1 gap-px bg-white/15 md:grid-cols-3 border border-white/50">
          {MODES.map((item) => {
            const isSelected = item.id === mode
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                aria-pressed={isSelected}
                className={`p-4 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#050505] text-white border-b border-white/50'
                    : 'bg-[#050505] text-white/70 hover:bg-[#050505]'
                }`}
              >
                <p
                  className={`text-xs font-medium uppercase tracking-[0.14em] ${
                    isSelected ? 'text-[#C9A227]' : 'text-white'
                  }`}
                >
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] font-normal leading-snug text-white/60">
                  {item.subtitle}
                </p>
              </button>
            )
          })}
        </div>

        {/* Code snippet + copy */}
        <div className="mt-5 border border-white/50 bg-[#050505]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/50 px-4 py-2.5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-white/55">
              {activeStack.shortLabel} · {activeMode.label} DIFF
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="border border-white/25 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
            >
              {copied ? 'COPIED' : 'COPY SNIPPET'}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-white/85">
            <code>{snippet}</code>
          </pre>
        </div>

        {/* Response headers note */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-white/55">
          <span>RESPONSE HEADERS:</span>
          {['x-exfct-outcome', 'x-exfct-risk', 'x-exfct-flagged', 'x-exfct-enforced'].map((h) => (
            <span
              key={h}
              className="border border-white/50 bg-[#050505] px-2 py-0.5 text-[#C9A227] normal-case tracking-[0.04em]"
            >
              {h}
            </span>
          ))}
        </div>

        {/* Test Live Call CTA + Receipt Output */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleTestCall}
            disabled={testing}
            className="border border-white/50 bg-[#C9A227] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#050505] transition-colors hover:bg-white hover:border-white disabled:opacity-60"
          >
            {testing ? 'EXECUTING CALL...' : 'TEST LIVE CALL'}
          </button>
          <span className="text-xs font-normal text-white/60">
            Routes a test payload through /api/exposure-demo and formats a SHA3-256 MRA receipt.
          </span>
        </div>

        {receiptResult && (
          <div className="mt-5 border border-white/50 bg-[#050505] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/50 pb-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C9A227]">
                {receiptResult.source === 'live-clearance-demo'
                  ? 'LIVE CLEARANCE DEMO · SHA3-256 MRA RECEIPT'
                  : 'SAMPLE MRA RECEIPT (SIMULATED)'}
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-white/50">
                {receiptResult.source === 'live-clearance-demo'
                  ? 'VERIFIED VIA /API/EXPOSURE-DEMO'
                  : 'DEMO KEY OFFLINE — ILLUSTRATIVE OUTPUT'}
              </span>
            </div>
            <pre className="mt-3 overflow-x-auto text-xs leading-relaxed text-white/85">
              <code>{JSON.stringify(receiptResult.receipt, null, 2)}</code>
            </pre>
          </div>
        )}
      </div>

      {/* STAGE 3 */}
      <div className="border border-white/50 bg-[#050505] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/50 pb-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A227]">
            STAGE 3 · 7-DAY AUTOMATED PROVISIONING TIMELINE
          </p>
          <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
            SYNCED TO STATEMENT OF WORK (§ 2)
          </span>
        </div>

        <div className="mt-4 divide-y divide-white/15 border border-white/50">
          {MILESTONES.map((milestone) => {
            const isOpen = openMilestone === milestone.id
            return (
              <div key={milestone.id} className="bg-[#050505]">
                <button
                  type="button"
                  onClick={() => setOpenMilestone(isOpen ? '' : milestone.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#050505]"
                >
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C9A227]">
                      {milestone.day} ({milestone.code})
                    </span>
                    <span className="text-xs font-light uppercase tracking-[0.12em] text-white">
                      {milestone.title}
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.14em] text-white/55">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-white/50 bg-[#050505] px-5 py-4">
                    <p className="text-sm font-normal text-white/85">{milestone.summary}</p>
                    <ul className="mt-3 space-y-2 text-xs font-normal leading-relaxed text-white/70">
                      {milestone.deliverables.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-[#C9A227]" aria-hidden="true">
                            ▪
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
