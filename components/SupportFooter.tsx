"use client"

import { useState } from "react"

const GOLD = "#C9A227"
const HAIRLINE = "rgba(255,255,255,0.15)"
const FALLBACK_EMAIL = "info@exfct.com"

// Required disclosure footer on every HOW TO page: an email + technical issue
// form only. No phone, no sales calls, no demos.
export default function SupportFooter({ source }: { source: string }) {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    try {
      const res = await fetch("/api/webhook-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: "rtfct-vanguard", source, email, message }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus("success")
      setEmail("")
      setMessage("")
    } catch {
      setStatus("error")
    }
  }

  const mailto = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
    "EXFCT — Technical Inquiry",
  )}&body=${encodeURIComponent(`Email: ${email}\n\n${message}`)}`

  return (
    <section className="px-8 lg:px-20 pb-24 max-w-5xl">
      <div className="max-w-3xl p-8" style={{ border: `1px solid ${HAIRLINE}` }}>
        <h2 className="text-[13px] uppercase tracking-[0.12em] mb-4" style={{ color: GOLD }}>
          Support &amp; Technical Inquiries
        </h2>
        <p className="text-sm font-normal text-white/70 leading-relaxed mb-6">
          Submit technical inquiries directly to the engineering team using the form below.
          Inquiries are processed in the order received with priority SLA routing for active
          enterprise tenants.
        </p>

        {status === "success" ? (
          <p className="text-sm" style={{ color: GOLD }}>
            Inquiry received. Engineering will respond to the address provided.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              name="email"
              required
              aria-label="Email address"
              placeholder="EMAIL ADDRESS"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 bg-transparent text-white text-sm placeholder:text-white/40"
              style={{ border: `1px solid ${HAIRLINE}` }}
            />
            <textarea
              name="message"
              required
              rows={4}
              aria-label="Technical issue description"
              placeholder="TECHNICAL ISSUE DESCRIPTION"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="px-4 py-3 bg-transparent text-white text-sm placeholder:text-white/40"
              style={{ border: `1px solid ${HAIRLINE}` }}
            />
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="prague-btn disabled:opacity-60"
              >
                <span className="a-btn-line" />
                {status === "submitting" ? "Submitting" : "Submit Inquiry"}
              </button>
              {status === "error" && (
                <a href={mailto} className="text-sm underline" style={{ color: GOLD }}>
                  Relay unavailable — email {FALLBACK_EMAIL}
                </a>
              )}
            </div>
          </form>
        )}

        <p className="text-xs font-normal text-white/50 leading-relaxed mt-8">
          * OPERATIONAL DISCLOSURE: Direct telephone support, sales calls, and scheduled demos are
          strictly not offered. All technical support is executed asynchronously by engineering
          personnel.
        </p>
      </div>
    </section>
  )
}
