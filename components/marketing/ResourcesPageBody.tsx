"use client"

import { useState, useRef } from "react"

function ComingSoonBadge() {
  return (
    <span className="inline-flex items-center gap-2 border border-prague-slate/60 px-2 py-1 font-montserrat text-[9px] font-light uppercase tracking-[0.15em] text-prague-bone/50">
      <span className="h-1.5 w-1.5 rounded-full bg-prague-slate" />
      Coming Soon
    </span>
  )
}

const comparisonRows = [
  {
    capability: "Inference-time enforcement",
    exfct: "Inference-time policy evaluation and logging",
    oneTrust: "Governance workflow",
    normAi: "Regulatory analysis",
    credoAi: "Governance controls",
    ibm: "Risk and controls management",
  },
  {
    capability: "Cryptographic evidence chain",
    exfct: "SHA3-256 at inference",
    oneTrust: "Documented records",
    normAi: "Mapped requirements",
    credoAi: "Assessment records",
    ibm: "Operational audit trail",
  },
  {
    capability: "Retention anchor",
    exfct: "1,095-day VLT minimum",
    oneTrust: "Policy configured",
    normAi: "Not core",
    credoAi: "Policy configured",
    ibm: "Repository configured",
  },
  {
    capability: "Deployment posture",
    exfct: "Single-tenant VLT deployment",
    oneTrust: "Cloud platform",
    normAi: "Cloud platform",
    credoAi: "Cloud platform",
    ibm: "Enterprise platform",
  },
]

export default function ResourcesPageBody() {
  const [email, setEmail] = useState("")
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "submitting" | "success" | "error" | "disabled">("idle")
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
      const res = await fetch(`${webhookUrl}/rtfct-subscribe`, {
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
      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-montserrat text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            COMPETITIVE COMPARISON
          </p>
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            Evidence infrastructure compared with governance platforms.
          </h2>
          <p className="mt-6 max-w-3xl font-montserrat text-sm font-light leading-relaxed text-prague-bone/60">
            The distinction is architectural: EXFCT evaluates and records at
            inference time. Conventional governance platforms organize policy,
            risk, and assessment work around the system.
          </p>

          <div className="mt-12 overflow-x-auto">
            <table className="min-w-[1000px] w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-prague-gold/40">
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
                    className="border-b border-prague-slate/30"
                  >
                    <th className="p-4 font-montserrat text-sm font-light text-white">
                      {row.capability}
                    </th>
                    <td className="border-x border-prague-gold/30 p-4 font-montserrat text-sm font-light text-prague-gold">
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

      {/* SECTION 2: DOCUMENTATION */}
      <section id="architecture-deep-dives" className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            DOCUMENTATION
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 leading-tight">
            Architecture and implementation
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl">
            Deep technical resources for understanding how EXFCT Clearance enforces coverage at the infrastructure level.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "ARCHITECTURE",
                title: "Clearance technical architecture",
                desc: "How inference-time enforcement works at the infrastructure level. Gateway topology, signing flow, and vault integration.",
                type: "WHITEPAPER",
                href: null,
              },
              {
                category: "INTEGRATION",
                title: "Deployment and Integration Guide",
                desc: "Step-by-step technical guide for deploying Clearance alongside existing AI systems. Zero-downtime integration patterns.",
                type: "TECHNICAL GUIDE",
                href: null,
              },
              {
                category: "CRYPTOGRAPHY",
                title: "Evidentiary chain specification",
                desc: "SHA3-256 signing methodology, chain of custody protocol, and cryptographic verification procedures for tamper-evident artifacts.",
                type: "SPECIFICATION",
                href: null,
              },
            ].map((item, i) => {
              const cardClass =
                "border border-prague-slate/40 p-6 flex flex-col"
              const body = (
                <>
                  <p className="text-prague-bronze font-montserrat text-xs tracking-wider uppercase mb-3">
                    {item.category}
                  </p>
                  <h2 className="font-montserrat text-lg font-light mb-3">{item.title}</h2>
                  <p className="text-sm text-prague-bone/60 mb-6 flex-grow">{item.desc}</p>
                  <div className="flex items-center justify-between gap-3 border-t border-prague-slate/20 pt-4">
                    <span className="font-montserrat text-xs text-prague-gold tracking-wider uppercase">
                      {item.type}
                    </span>
                    {!item.href && <ComingSoonBadge />}
                  </div>
                </>
              )
              return item.href ? (
                <a
                  key={i}
                  href={item.href}
                  className={`${cardClass} hover:border-prague-gold/50 transition-colors duration-200`}
                >
                  {body}
                </a>
              ) : (
                <div key={i} className={cardClass} aria-disabled="true">
                  {body}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: API REFERENCE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            API REFERENCE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 leading-tight">
            Build with structural coverage
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl">
            Technical resources for engineering teams integrating EXFCT Clearance into existing AI infrastructure.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Clearance API reference",
                desc: "Complete API documentation for programmatic interaction with the Clearance enforcement gateway and VLT storage layer.",
                label: "API DOCS",
                href: null,
              },
              {
                title: "SDK documentation",
                desc: "Use the standard OpenAI SDKs (Python, Node.js, Go) with the Clearance base URL.",
                label: "SDK",
                href: null,
              },
              {
                title: "Webhook configuration",
                desc: "Configure real-time event notifications for policy violations, evaluation decisions, and coverage alerts.",
                label: "WEBHOOKS",
                href: null,
              },
              {
                title: "Terraform provider",
                desc: "Infrastructure-as-code provider for declarative Clearance deployment and policy management.",
                label: "IAC",
                href: null,
              },
            ].map((item, i) => {
              const cardClass =
                "border border-prague-slate/40 p-4 flex items-start gap-4"
              const body = (
                <>
                  <span className="font-montserrat text-xs text-prague-gold tracking-wider uppercase flex-shrink-0 border border-prague-gold/30 px-2 py-1">
                    {item.label}
                  </span>
                  <div className="flex-1">
                    <p className="font-montserrat text-sm font-light mb-1">{item.title}</p>
                    <p className="text-sm text-prague-bone/60">{item.desc}</p>
                    {!item.href && (
                      <div className="mt-3">
                        <ComingSoonBadge />
                      </div>
                    )}
                  </div>
                </>
              )
              return item.href ? (
                <a
                  key={i}
                  href={item.href}
                  className={`${cardClass} hover:border-prague-gold/50 transition-colors duration-200`}
                >
                  {body}
                </a>
              ) : (
                <div key={i} className={cardClass} aria-disabled="true">
                  {body}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: CASE STUDIES */}
      <section id="case-studies" className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            CASE STUDIES
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 leading-tight">
            Structural coverage in practice
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl">
            How organizations use EXFCT Clearance to achieve structural coverage before enforcement begins.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                vertical: "HEALTHCARE",
                title: "Regional health system: HIPAA-covered AI deployment",
                outcome: "Achieved structural HIPAA coverage for AI-assisted clinical documentation across 12 facilities. Zero PHI exposure incidents.",
                metrics: ["12 facilities covered", "1.2M inferences/month", "0 PHI exposures"],
              },
              {
                vertical: "LEGAL",
                title: "AM Law 100 firm: client confidentiality at scale",
                outcome: "Deployed inference-time enforcement for AI legal research tools. Complete client matter isolation with cryptographic proof.",
                metrics: ["4,200+ matters isolated", "98% faster coverage audit", "Tamper-evident artifacts"],
              },
              {
                vertical: "FINANCIAL SERVICES",
                title: "Regional bank: SEC/FINRA coverage for AI advisory",
                outcome: "Structural coverage for AI-powered investment advisory tools. Automated regulatory reporting and market abuse detection.",
                metrics: ["$2.4B AUM covered", "Real-time MNPI protection", "Automated 4511 coverage"],
              },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <p className="text-prague-gold font-montserrat text-xs tracking-wider uppercase mb-3">
                  {item.vertical}
                </p>
                <h2 className="font-montserrat text-lg font-light mb-3">{item.title}</h2>
                <p className="text-sm text-prague-bone/60 mb-6">{item.outcome}</p>
                <div className="border-t border-prague-slate/20 pt-4">
                  <div className="flex flex-wrap gap-3">
                    {item.metrics.map((metric, j) => (
                      <span key={j} className="font-montserrat text-[10px] text-prague-bone/50 tracking-wider uppercase border border-prague-slate/30 px-2 py-1">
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

      {/* SECTION 6: NEWSLETTER SIGNUP */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            INTELLIGENCE DISPATCH
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Stay ahead of enforcement
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Regulatory updates, technical briefings, and enforcement timeline analysis. Delivered when it matters.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center gap-4 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full flex-1 px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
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
            <p className="mt-4 border-l border-prague-gold pl-3 font-montserrat text-sm text-prague-bone">ERROR · Relay offline. Try again.</p>
          )}
          {subscribeStatus === "disabled" && (
            <p className="font-montserrat text-sm text-prague-bone/40 mt-4">Factory relay not configured.</p>
          )}
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            GET STARTED
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Ready to build structural coverage?
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Access full documentation and begin your Architecture Review. Sovereign onboarding includes dedicated technical support for integration.
          </p>
          <a href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            VIEW PRICING →
          </a>
        </div>
      </section>
    </div>
  )
}
