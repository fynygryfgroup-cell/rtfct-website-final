"use client"

import { useState, useRef } from "react"

const comparisonRows = [
  {
    capability: "Inference-time enforcement",
    exfct: "Inline policy evaluation (Clearance) + runtime agent gating (Tribunal)",
    oneTrust: "Governance workflow",
    normAi: "Regulatory analysis",
    credoAi: "Governance controls",
    ibm: "Risk and controls management",
  },
  {
    capability: "Cryptographic evidence chain",
    exfct: "SHA3-256 Cryptographic Attestation Records (CARs) at inference",
    oneTrust: "Documented records",
    normAi: "Mapped requirements",
    credoAi: "Assessment records",
    ibm: "Operational audit trail",
  },
  {
    capability: "Retention anchor",
    exfct: "1,095-day VLT statutory floor (1,460-day employment option)",
    oneTrust: "Policy configured",
    normAi: "Not core",
    credoAi: "Policy configured",
    ibm: "Repository configured",
  },
  {
    capability: "Deployment posture",
    exfct: "Single-tenant VLT deployment with BYOK / HSM custody",
    oneTrust: "Cloud platform",
    normAi: "Cloud platform",
    credoAi: "Cloud platform",
    ibm: "Enterprise platform",
  },
]

const v1ReferenceDocs = [
  {
    category: "V1 REFERENCE SPEC · ARCHITECTURE",
    title: "Architecture Topology",
    summary:
      "Four-layer execution pipeline connecting client inference traffic and autonomous agent loops to VLT cryptographic storage.",
    details: [
      "Record captures prompts, completions, and model metadata asynchronously without runtime inference latency impact.",
      "Clearance operates inline as a reverse-proxy perimeter gateway enforcing jurisdictional policy packs prior to delivery.",
      "Tribunal evaluates stateful agent tool calls, memory mutations, and sub-agent delegations before execution.",
      "VLT seals every Cryptographic Attestation Record (CAR) into an append-only SHA3-256 hash chain with Merkle attestation.",
    ],
    code: `Client App / Agent Runtime
  ├─► Record (Async Capture · no runtime inference latency impact) ─► VLT Ledger (SHA3-256)
  ├─► Clearance (+) (Inline Perimeter Proxy · YAML/JSON policy packs) ─► VLT Ledger
  └─► Tribunal (Observe / Enforce / Orchestrate · pre-execution gate) ─► VLT Ledger`,
  },
  {
    category: "V1 REFERENCE SPEC · INTEGRATION",
    title: "Base-URL Clearance Gateway Integration",
    summary:
      "Drop-in reverse-proxy integration for OpenAI-compatible SDKs using the canonical EXFCT gateway endpoint and standard x-exfct-* response telemetry headers.",
    details: [
      "Point existing SDK baseURL configuration to https://gateway.exfct.com/v1 without rewriting application logic.",
      "Inspect x-exfct-outcome, x-exfct-risk, x-exfct-flagged, and x-exfct-enforced headers returned on every proxied response.",
      "Route asynchronous telemetry webhooks or SIEM exports (Splunk, Sentinel, Datadog) directly from tenant control plane.",
    ],
    code: `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://gateway.exfct.com/v1",
});

// Response headers emitted by Clearance:
// x-exfct-outcome: ALLOWED | REDACTED | HELD | BLOCKED
// x-exfct-risk: low | medium | high | critical
// x-exfct-flagged: true | false
// x-exfct-enforced: true | false`,
  },
  {
    category: "V1 REFERENCE SPEC · CRYPTOGRAPHY",
    title: "SHA3-256 Chain-of-Custody Verification",
    summary:
      "Independent verification procedure for Cryptographic Attestation Records (CARs) sealed in the VLT append-only ledger.",
    details: [
      "Each CAR JSON-LD payload binds UTC timestamp, model identifier, policy decision matrix, and previous ledger hash.",
      "Recompute SHA3-256 over the canonicalized payload and verify inclusion against the signed Merkle root.",
      "Verification runs offline without calling EXFCT infrastructure, supporting FRE 902(13)/(14) authentication workflows.",
    ],
    code: `{
  "schema": "exfct.car.v1",
  "utc_timestamp": "2026-12-08T14:23:09.412Z",
  "prev_hash": "sha3-256:9f84c2...1e7a",
  "payload_hash": "sha3-256:a8f2c1...d4e9",
  "merkle_root": "sha3-256:4b11e0...8c3f",
  "vlt_retention_days": 1095
}`,
  },
]

export default function ResourcesPageBody() {
  const [email, setEmail] = useState("")
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "submitting" | "success" | "error" | "disabled">("idle")
  const [openDocIndex, setOpenDocIndex] = useState<number>(0)
  const abortRef = useRef<AbortController | null>(null)

  const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!webhookUrl) {
      setSubscribeStatus("disabled")
      return
    }
    setSubscribeStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 10000)
    try {
      const res = await fetch(`${webhookUrl}/exfct-subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        signal: abortRef.current.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      clearTimeout(timeout)
      setSubscribeStatus("success")
      setEmail("")
    } catch {
      clearTimeout(timeout)
      setSubscribeStatus("error")
    }
  }

  return (
    <div className="bg-prague-obsidian text-prague-bone font-montserrat">
      <section className="std-band">
        <div className="mx-auto max-w-7xl">
          <p className="std-eyebrow mb-8">
            COMPETITIVE COMPARISON
          </p>
          <h2 className="std-h2 mb-14">
            EVIDENCE INFRASTRUCTURE VS. GOVERNANCE PLATFORMS
          </h2>
          <p className="mt-6 max-w-3xl font-montserrat text-sm font-light leading-relaxed text-prague-bone/60">
            The distinction is architectural: EXFCT evaluates and records at inference time and agent tool execution.
            Conventional governance platforms organize policy, risk, and assessment work around the system.
          </p>

          <div className="mt-12 overflow-x-auto">
            <table className="min-w-[1000px] w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/50">
                  {[
                    "CAPABILITY",
                    "EXFCT",
                    "ONETRUST",
                    "NORM AI",
                    "CREDO AI",
                    "IBM OPENPAGES",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="p-4 font-montserrat text-[10px] font-light uppercase tracking-[0.15em] text-prague-gold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.capability}
                    className="border-b border-white/50"
                  >
                    <th className="p-4 font-montserrat text-sm font-light text-white">
                      {row.capability}
                    </th>
                    <td className="border-x border-white/50 p-4 font-montserrat text-sm font-light text-prague-gold">
                      {row.exfct}
                    </td>
                    <td className="p-4 font-montserrat text-sm font-light text-prague-bone/60">
                      {row.oneTrust}
                    </td>
                    <td className="p-4 font-montserrat text-sm font-light text-prague-bone/60">
                      {row.normAi}
                    </td>
                    <td className="p-4 font-montserrat text-sm font-light text-prague-bone/60">
                      {row.credoAi}
                    </td>
                    <td className="p-4 font-montserrat text-sm font-light text-prague-bone/60">
                      {row.ibm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 2: V1 TECHNICAL REFERENCE DOCS (ZERO COMING SOON) */}
      <section id="architecture-deep-dives" className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="std-eyebrow mb-8">
            TECHNICAL SPECIFICATIONS · V1
          </p>
          <h2 className="std-h2 mb-14">
            ARCHITECTURE AND IMPLEMENTATION
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-3xl text-sm leading-relaxed">
            Concise V1 reference specifications for EXFCT Record, Clearance, Tribunal, and VLT chain-of-custody verification.
          </p>

          <div className="grid md:grid-cols-3 gap-px bg-white/15 mb-8">
            {v1ReferenceDocs.map((doc, i) => {
              const active = openDocIndex === i
              return (
                <button
                  key={doc.title}
                  type="button"
                  onClick={() => setOpenDocIndex(i)}
                  className={`text-left p-6 transition-colors ${
                    active ? "bg-[#050505] border border-white/50" : "bg-[#050505] hover:bg-[#050505]"
                  }`}
                >
                  <p className="text-prague-gold font-montserrat text-[10px] tracking-[0.16em] uppercase mb-3">
                    {doc.category}
                  </p>
                  <h3 className="font-montserrat text-base font-light uppercase text-white mb-3">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-prague-bone/65 leading-relaxed">{doc.summary}</p>
                </button>
              )
            })}
          </div>

          <div className="border border-white/50 bg-[#050505] p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/50 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-prague-gold">
                  {v1ReferenceDocs[openDocIndex].category}
                </p>
                <h3 className="text-xl font-light uppercase text-white mt-1">
                  {v1ReferenceDocs[openDocIndex].title}
                </h3>
              </div>
              <span className="border border-white/50 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-prague-gold">
                PUBLISHED · V1
              </span>
            </div>
            <ul className="space-y-2 text-sm text-prague-bone/80 list-disc pl-5">
              {v1ReferenceDocs[openDocIndex].details.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <pre className="overflow-x-auto border border-white/50 bg-[#050505] p-5 text-xs leading-relaxed text-prague-bone/85 font-montserrat">
              <code>{v1ReferenceDocs[openDocIndex].code}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* SECTION 3: REFERENCE DEPLOYMENT ARCHITECTURES */}
      <section id="reference-architectures" className="border-t border-white/50 py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="std-eyebrow mb-8">
            REFERENCE DEPLOYMENT ARCHITECTURES
          </p>
          <h2 className="std-h2 mb-14">
            DEPLOYMENT BENCHMARKS
          </h2>
          <p className="text-prague-bone/60 mb-14 max-w-3xl text-sm leading-relaxed">
            Illustrative architectural throughput and isolation benchmarks across regulated enterprise environments.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                vertical: "HEALTHCARE",
                title: "Multi-facility clinical AI reference topology",
                outcome:
                  "Illustrative HIPAA-aligned deployment topology modeling inline PHI redaction via Clearance and immutable 1,095-day VLT logging across 12 clinical facilities.",
                metrics: ["12-facility topology", "1.2M inferences/mo benchmark", "Inline PHI redaction"],
              },
              {
                vertical: "LEGAL",
                title: "Multi-matter legal research isolation topology",
                outcome:
                  "Illustrative matter-segregated AI research deployment combining Record capture, Clearance matter-boundary rules, and verifiable CAR audit exports.",
                metrics: ["4,200+ matter namespaces", "SHA3-256 CAR export", "BYOK key isolation"],
              },
              {
                vertical: "FINANCIAL SERVICES",
                title: "Institutional advisory & trading oversight topology",
                outcome:
                  "Illustrative SEC Rule 17a-4 and FINRA 3110/4511 deployment topology pairing Clearance inline gating with Tribunal execution controls and VLT retention.",
                metrics: ["1,095-day VLT floor", "Inline MNPI policy packs", "Tribunal execution guard"],
              },
            ].map((item, i) => (
              <div key={i} className="border border-white/50 bg-[#050505] p-6 flex flex-col">
                <p className="text-prague-gold font-montserrat text-xs tracking-wider uppercase mb-3">
                  {item.vertical}
                </p>
                <h3 className="font-montserrat text-lg font-light uppercase mb-3 text-white">{item.title}</h3>
                <p className="text-sm text-prague-bone/65 mb-6 flex-grow leading-relaxed">{item.outcome}</p>
                <div className="border-t border-white/50 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.metrics.map((metric, j) => (
                      <span
                        key={j}
                        className="font-montserrat text-[10px] text-prague-bone/60 tracking-wider uppercase border border-white/50 px-2 py-1"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: NEWSLETTER SIGNUP */}
      <section className="border-t border-white/50 py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="std-eyebrow mb-8">
            INTELLIGENCE DISPATCH
          </p>
          <h2 className="std-h2 mb-14">
            STAY AHEAD OF ENFORCEMENT
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto text-sm leading-relaxed">
            Regulatory updates, technical briefings, and enforcement timeline analysis. Delivered when it matters.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center gap-4 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full flex-1 px-4 py-3 bg-transparent border border-white/50 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={subscribeStatus === "submitting" || !webhookUrl}
              title={!webhookUrl ? "Factory relay not configured" : undefined}
              className="prague-btn whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="a-btn-line" />
              {subscribeStatus === "submitting" ? "TRANSMITTING..." : "SUBSCRIBE"}
            </button>
          </form>

          {subscribeStatus === "success" && (
            <p className="font-montserrat text-sm text-prague-gold mt-4">Encrypted to the wire.</p>
          )}
          {subscribeStatus === "error" && (
            <p className="mt-4 border-l border-white/50 pl-3 font-montserrat text-sm text-prague-bone">ERROR · Relay offline. Try again.</p>
          )}
          {subscribeStatus === "disabled" && (
            <p className="font-montserrat text-sm text-prague-bone/40 mt-4">Factory relay not configured.</p>
          )}
        </div>
      </section>
    </div>
  )
}
