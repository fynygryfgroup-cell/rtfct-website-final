"use client"
import { PageBanner } from '@/components/templates'
import { ContextRule } from '@/components/standard'

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"

/** Grace period on the transmitted confirmation before the plans handoff. */
const REDIRECT_DELAY_MS = 1800

type RoutingOption = {
  value: string
  label: string
  desk: string
}

const ROUTING_OPTIONS: RoutingOption[] = [
  {
    value: "enterprise-sovereign-licensing",
    label: "Enterprise / Sovereign Licensing",
    desk: "sales@exfct.com",
  },
  {
    value: "partner-inquiry",
    label: "Referral or White-Label Partner Inquiry",
    desk: "partners@exfct.com",
  },
  {
    value: "security-legal-subpoena",
    label: "Security / Legal / Subpoena Notice",
    desk: "legal@exfct.com",
  },
  {
    value: "general-inquiry",
    label: "General Inquiry",
    desk: "info@exfct.com",
  },
]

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
    routing: "general-inquiry",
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
      setFormData((prev) => ({
        ...prev,
        routing: "partner-inquiry",
        message: prev.message || "I'd like to apply as a White-Label Partner.",
      }))
      return
    }
    const plan = params.get("plan")
    if (!plan) return
    const label = PLAN_LABELS[plan]
    if (!label) return
    setFormData((prev) => ({
      ...prev,
      routing: "enterprise-sovereign-licensing",
      message: prev.message || `I'd like to begin onboarding for the ${label} tier.`,
    }))
  }, [])

  const activeRoute =
    ROUTING_OPTIONS.find((opt) => opt.value === formData.routing) ?? ROUTING_OPTIONS[3]

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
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
          path: "exfct-contact",
          source: interest ? `/contact?interest=${interest}` : "/contact",
          ...(interest ? { interest } : {}),
          routing: formData.routing,
          desk: activeRoute.desk,
          name: formData.name,
          email: formData.email,
          org: formData.org,
          message: formData.message,
        }),
        signal: abortRef.current.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      clearTimeout(timeout)
      setStatus("success")
      setFormData({ routing: "general-inquiry", name: "", email: "", org: "", message: "" })
      setTimeout(() => router.push(interest === "partner" ? "/partners" : "/plans"), REDIRECT_DELAY_MS)
    } catch {
      clearTimeout(timeout)
      setStatus("error")
    }
  }

  const fallbackEmail =
    formData.routing === "security-legal-subpoena" ? "legal@exfct.com" : activeRoute.desk

  const fallbackMailto = `mailto:${fallbackEmail}?subject=${encodeURIComponent(
    `EXFCT — ${activeRoute.label}`,
  )}&body=${encodeURIComponent(
    `Routing: ${activeRoute.label}\nName: ${formData.name}\nOrganization: ${formData.org}\nEmail: ${formData.email}\n\n${formData.message}`,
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
      <section className="std-band">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="std-eyebrow mb-8">
                SEND A MESSAGE
              </p>
              <h2 className="std-h2 mb-14">
                Direct transmission
              </h2>
              <p className="text-prague-bone/60 mb-8">
                We do not have a sales team. We do not do demos. Select your inquiry desk below so your transmission routes directly to the responsible team.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-routing"
                    className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2"
                  >
                    Inquiry Routing
                  </label>
                  <select
                    id="contact-routing"
                    name="routing"
                    value={formData.routing}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#050505] border border-white/50 text-prague-bone font-montserrat text-sm focus:border-prague-gold focus:outline-none transition-colors"
                  >
                    {ROUTING_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-[#050505] text-prague-bone">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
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
                    className="w-full px-4 py-3 bg-transparent border border-white/50 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 bg-transparent border border-white/50 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 bg-transparent border border-white/50 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 bg-transparent border border-white/50 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors resize-none"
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
                    Message transmitted. Taking you to Licensing &amp; Plans.
                  </p>
                )}
                {status === "error" && (
                  <div className="border-l border-white/50 pl-3 space-y-1">
                    <p className="font-montserrat text-sm text-prague-bone">
                      Relay unreachable — your message was not sent automatically.
                    </p>
                    <p className="font-montserrat text-sm text-prague-bone/60">
                      Please try again, or email us directly at{" "}
                      <a href={fallbackMailto} className="text-prague-gold underline underline-offset-4 hover:brightness-110">
                        {fallbackEmail}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>

            <div className="space-y-8">
              {/* COMMERCIAL LICENSING */}
              <div className="border border-white/50 p-8">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                  PRIMARY CONTACT
                </p>
                <h2 className="font-montserrat text-2xl font-light mb-4">Begin onboarding</h2>
                <p className="text-prague-bone/60 mb-6">
                  Every commercial tier—Emergent, Practice, Firm, Enterprise, and Sovereign—provisions directly through Licensing &amp; Plans. Add Clearance (+) inline perimeter enforcement or Tribunal runtime agent gating on any qualifying tier.
                </p>
                <a href="/plans" className="prague-btn">
                  <span className="a-btn-line" />
                  LICENSING &amp; PLANS
                </a>
              </div>

              {/* DESK DIRECTORY */}
              <div className="grid grid-cols-1 gap-4">
                {[
                  { label: "LICENSING", email: "sales@exfct.com" },
                  { label: "PARTNERSHIPS", email: "partners@exfct.com" },
                  { label: "LEGAL / SECURITY / SUBPOENA", email: "legal@exfct.com" },
                  { label: "PRESS", email: "press@exfct.com" },
                  { label: "GENERAL", email: "info@exfct.com" },
                ].map((item, i) => (
                  <div key={i} className="border border-white/50 p-4 flex items-center justify-between">
                    <span className="text-prague-gold font-montserrat text-xs tracking-wider uppercase">
                      {item.label}
                    </span>
                    <span className="font-montserrat text-sm text-prague-bone/60">{item.email}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CTA */}
      <section className="std-band">
        <div className="max-w-4xl mx-auto text-center">
          <ContextRule className="mb-16" />
          <p className="std-eyebrow mb-8">
            READY TO BEGIN
          </p>
          <h2 className="std-h2 mb-14">
            The conversation starts here.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether you are scoping Enterprise or Sovereign licensing, exploring a partner track, or routing a security or legal notice, we are ready to respond.
          </p>
          <a href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            LICENSING &amp; PLANS
          </a>
        </div>
      </section>
    </main>
  )
}
