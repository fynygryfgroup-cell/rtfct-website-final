"use client"
import { PageBanner } from '@/components/templates'

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"

/** Grace period on the transmitted confirmation before the plans handoff. */
const REDIRECT_DELAY_MS = 1800

// Tertiary fallback when the same-origin webhook proxy (and thus the n8n
// Factory Relay) is unreachable. Configurable inbox — see PR notes.
const FALLBACK_EMAIL = "info@exfct.com"

const PLAN_LABELS: Record<string, string> = {
  emergent: "Emergent",
  practice: "Practice",
  firm: "Firm",
  enterprise: "Enterprise",
  sovereign: "Sovereign",
}

export default function ContactPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [interest, setInterest] = useState<"partner" | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("interest") === "partner") {
      setInterest("partner")
      setFormData((prev) =>
        prev.message
          ? prev
          : { ...prev, message: "I'd like to apply as a White-Label Partner." }
      )
      return
    }
    const plan = params.get("plan")
    if (!plan) return
    const label = PLAN_LABELS[plan]
    if (!label) return
    setFormData((prev) =>
      prev.message
        ? prev
        : { ...prev, message: `I'd like to begin onboarding for the ${label} tier.` }
    )
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 10000)
    try {
      const res = await fetch("/api/webhook-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: "rtfct-vanguard",
          source: interest ? `/contact?interest=${interest}` : "/contact",
          ...(interest ? { interest } : {}),
          ...formData,
        }),
        signal: abortRef.current.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      clearTimeout(timeout)
      setStatus("success")
      setFormData({ name: "", email: "", org: "", message: "" })
      setTimeout(() => router.push(interest === "partner" ? "/licensing" : "/plans"), REDIRECT_DELAY_MS)
    } catch {
      clearTimeout(timeout)
      setStatus("error")
    }
  }

  const fallbackMailto = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
    "EXFCT — Contact",
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nOrganization: ${formData.org}\nEmail: ${formData.email}\n\n${formData.message}`,
  )}`

  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="section" eyebrow={"Contact"} title={"Begin the conversation."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <div className="mx-auto max-w-3xl [&_p]:mx-auto">
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            EXFCT is not for everyone. If you believe your organization needs structural AI coverage, we want to hear from you.
          </p>
        
        </div>
      </section>

      {/* SECTION 2: CONTACT FORM */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                SEND A MESSAGE
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                Direct transmission
              </h2>
              <p className="text-prague-bone/60 mb-8">
                We do not have a sales team. We do not do demos. We have conversations about mutual fit and shared commitment to structural AI coverage.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Organization
                  </label>
                  <input
                    type="text"
                    name="org"
                    required
                    value={formData.org}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="prague-btn disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="a-btn-line" />
                  {status === "submitting" ? "TRANSMITTING..." : "SEND MESSAGE"}
                </button>

                {status === "success" && (
                  <p className="font-montserrat text-sm text-prague-gold">
                    Message transmitted. Taking you to the plans.
                  </p>
                )}
                {status === "error" && (
                  <div className="border-l border-prague-gold pl-3 space-y-1">
                    <p className="font-montserrat text-sm text-prague-bone">
                      Relay unreachable — your message was not sent automatically.
                    </p>
                    <p className="font-montserrat text-sm text-prague-bone/60">
                      Please try again, or email us directly at{" "}
                      <a href={fallbackMailto} className="text-prague-gold underline underline-offset-4 hover:brightness-110">
                        {FALLBACK_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>

            <div className="space-y-8">
              {/* SOVEREIGN VAULT ONBOARDING */}
              <div className="border border-prague-gold p-8">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                  PRIMARY CONTACT
                </p>
                <h2 className="font-montserrat text-2xl font-light mb-4">Begin onboarding</h2>
                <p className="text-prague-bone/60 mb-6">
                  Every tier onboards directly through pricing — no sales call required. Community and Forensic are self-service. Sovereign and Fortress include an architecture review. The Clearance is available as an enforcement overlay on any Record tier; contact us to add it.
                </p>
                <a href="/plans" className="prague-btn">
                  <span className="a-btn-line" />
                  BEGIN ONBOARDING
                </a>
              </div>

              {/* VANGUARD APPLICATION */}
              <div className="border border-prague-slate p-8">
                <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                  VANGUARD PROGRAM
                </p>
                <h2 className="font-montserrat text-2xl font-light mb-4">Vanguard Cohort application</h2>
                <p className="text-prague-bone/60 mb-6">
                  The Vanguard Cohort is a closed consortium of seven General Counsels and CISOs who co-develop the Clearance roadmap. Five seats remain.
                </p>
                <a href="/vanguard" className="prague-btn">
                  <span className="a-btn-line" />
                  APPLY FOR VANGUARD
                </a>
              </div>

              {/* GENERAL INQUIRIES */}
              <div className="grid grid-cols-1 gap-4">
                {[
                  { label: "PRESS", email: "press@exfct.com" },
                  { label: "PARTNERSHIPS", email: "partners@exfct.com" },
                  { label: "GENERAL", email: "info@exfct.com" },
                ].map((item, i) => (
                  <div key={i} className="border border-prague-slate/40 p-4 flex items-center justify-between">
                    <span className="text-prague-gold font-montserrat text-xs tracking-wider uppercase">
                      {item.label}
                    </span>
                    <span className="font-montserrat text-sm text-prague-bone/40">{item.email}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            READY TO BEGIN
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            The conversation starts here.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether you are ready for Sovereign onboarding, interested in the Vanguard Cohort, or just have questions, we are ready to talk.
          </p>
          <a href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            VIEW PRICING
          </a>
        </div>
      </section>
    </main>
  )
}
