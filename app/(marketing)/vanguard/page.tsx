"use client"
import { PageBanner } from '@/components/templates'

import { useRef, useState } from "react"

const NEXTCLOUD_FORM_URL =
  "https://cloud.rtfct.net/apps/forms/s/R8r7mc2rNiDTz3gwXPpAGodW"

// Same-origin proxy — forwards server-side to the n8n Factory Relay
// (rtfct-vanguard). Avoids mixed-content / CSP `connect-src` blocking (RFT-95).
const PROXY_URL = "/api/webhook-proxy"

// Tertiary fallback inbox when both the proxy and the secure form are
// unreachable. Configurable — see PR notes.
const FALLBACK_EMAIL = "info@exfct.com"
const FALLBACK_MAILTO = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
  "EXFCT Vanguard Application",
)}`

const FRAMEWORKS = ["FINRA", "SEC", "FTC Safeguards", "HIPAA", "GDPR", "None/Other"]
const BUDGETS = ["<$50k", "$50k-$250k", "$250k-$1M", "$1M+"]
const VERTICALS = [
  "Financial services",
  "Healthcare",
  "Legal",
  "Government",
  "Enterprise/SMB",
  "Non-Profit",
]
const RETENTIONS = ["3 years", "7 years", "11 years/Permanent"]

const inputClass =
  "w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
const labelClass =
  "block font-montserrat text-xs text-prague-gold tracking-wider uppercase mb-2"
const selectClass = `${inputClass} appearance-none cursor-pointer`

const initialForm = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  regulatoryFrameworks: [] as string[],
  budget: "",
  vertical: "",
  retention: "",
  referral: "",
}

export default function VanguardPage() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const abortRef = useRef<AbortController | null>(null)

  function clearError() {
    if (status === "error") {
      setStatus("idle")
      setErrorMsg("")
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    clearError()
  }

  function toggleFramework(value: string) {
    setForm((prev) => ({
      ...prev,
      regulatoryFrameworks: prev.regulatoryFrameworks.includes(value)
        ? prev.regulatoryFrameworks.filter((f) => f !== value)
        : [...prev.regulatoryFrameworks, value],
    }))
    clearError()
  }

  function fail(message: string) {
    setErrorMsg(message)
    setStatus("error")
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === "submitting") return
    const requiredText: [keyof typeof form, string][] = [
      ["fullName", "Full Name"],
      ["organization", "Organization"],
      ["email", "Email"],
      ["phone", "Phone"],
      ["budget", "budget range"],
      ["vertical", "primary vertical"],
      ["retention", "evidence retention period"],
    ]
    const missing = requiredText.find(([key]) => !String(form[key]).trim())
    if (missing) {
      fail(`Please complete the ${missing[1]} field.`)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      fail("Please enter a valid email address.")
      return
    }
    if (form.regulatoryFrameworks.length === 0) {
      fail("Select at least one regulatory framework.")
      return
    }
    setStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 15000)
    try {
      const res = await fetch(PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: "rtfct-vanguard",
          source: "/vanguard",
          form_data: form,
        }),
        signal: abortRef.current.signal,
      })
      clearTimeout(timeout)
      if (!res.ok) {
        fail("Submission failed. Please verify your information.")
        return
      }
      setStatus("success")
      setForm(initialForm)
    } catch {
      clearTimeout(timeout)
      fail("Transmission failed. Use the secure form below or try again.")
    }
  }

  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="section" eyebrow={"The Vanguard"} title={"Seven seats. Direct influence. Closed application."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <div className="mx-auto max-w-3xl [&_p]:mx-auto">
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            The Vanguard Cohort is not an early access program. It is a governing consortium that actively co-develops the Clearance roadmap.
          </p>
        
        </div>
      </section>

      {/* SECTION 2: WHAT IS THE VANGUARD */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                WHAT IS THE VANGUARD
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                A governing consortium, not an early access program.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                The Vanguard Cohort consists of seven General Counsels and CISOs from organizations that understand the existential stakes of AI coverage. They are not beta testers. They are co-architects.
              </p>
            </div>
            <div className="space-y-8">
              {[
                {
                  label: "DIRECT ROADMAP INFLUENCE",
                  desc: "Vanguard members don't just provide feedback. They actively shape the Clearance roadmap based on their front-line experience with enterprise AI breach attempts and regulatory exposure.",
                },
                {
                  label: "INTELLIGENCE EXCHANGE",
                  desc: "Anonymized cross-industry threat briefings every four months. Members brief us on emerging threats. We brief members on how we're addressing them. The loop is closed.",
                },
                {
                  label: "DESIGN PARTNERSHIPS",
                  desc: "Select members co-develop custom evaluation logic: sector-specific demographic bias rulesets, proprietary risk matrix alignment, and evaluation criteria built to your jurisdiction and tolerance thresholds.",
                },
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">
                    {item.label}
                  </p>
                  <p className="text-prague-bone/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VANGUARD STRUCTURE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            CONSORTIUM STRUCTURE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            How the Vanguard operates.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "07", label: "FOUNDING SEATS", desc: "Maximum of seven General Counsels and CISOs. Each seat represents one organization. No more will be added." },
              { num: "SV", label: "SOVEREIGN VAULT REQUIRED", desc: "Vanguard membership requires the Sovereign tier. This ensures dedicated infrastructure and the highest level of isolation." },
              { num: "00", label: "NO ADDITIONAL COST", desc: "Vanguard membership is included with Sovereign. There are no additional fees, no premium pricing, no upsells." },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <p className="text-prague-gold font-montserrat text-4xl font-light mb-4">{item.num}</p>
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">
                  {item.label}
                </p>
                <p className="text-sm text-prague-bone/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MEMBER BENEFITS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            MEMBER BENEFITS
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 leading-tight">
            What Vanguard members receive.
          </h2>

          <div className="space-y-6">
            {[
              { num: "01", title: "ROADMAP CO-DEVELOPMENT", desc: "Direct input into the Clearance roadmap. Your regulatory exposure becomes our development priority. Quarterly roadmap review sessions with the EXFCT engineering team." },
              { num: "02", title: "CUSTOM EVALUATION LOGIC", desc: "Co-develop proprietary evaluation criteria tailored to your industry, jurisdiction, and risk tolerance." },
              { num: "03", title: "INTELLIGENCE BRIEFINGS", desc: "Quarterly anonymized cross-industry threat briefings. Learn how other Vanguard members are addressing similar regulatory challenges." },
              { num: "04", title: "PRIORITY ACCESS", desc: "First access to new Clearance verticals, features, and enforcement capabilities. Priority support with 2-hour SLA for critical issues." },
              { num: "05", title: "DESIGN PARTNERSHIP OPPORTUNITIES", desc: "Eligibility for paid design partnerships to co-develop custom Clearance capabilities that benefit your specific use case." },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <div className="flex items-start gap-6">
                  <span className="text-prague-gold font-montserrat text-2xl font-light flex-shrink-0">{item.num}</span>
                  <div>
                    <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">{item.title}</p>
                    <p className="text-prague-bone/60">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CURRENT STATUS */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                CURRENT STATUS
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                Five seats remaining.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                Current as of July 2026, two of the seven Vanguard seats have been filled. Five seats remain available for qualifying organizations.
              </p>
              <p className="text-prague-gold font-montserrat text-xl font-light tracking-wider uppercase">
                WAVE 2 CLOSES AUGUST 2, 2026
              </p>
            </div>
            <div>
              <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                QUALIFICATION CRITERIA
              </p>
              <div className="space-y-6">
                {[
                  { label: "ORGANIZATION TYPE", desc: "Enterprise organizations with 500+ employees, or organizations in regulated industries (healthcare, legal, finance, government) regardless of size." },
                  { label: "AI MATURITY", desc: "Must have AI systems in production or planning to deploy within 6 months." },
                  { label: "REGULATORY EXPOSURE", desc: "Must face significant regulatory coverage obligations (EU AI Act, US State AI Laws, HIPAA, SEC/FINRA, FedRAMP, etc.)." },
                  { label: "COMMITMENT", desc: "Must commit to Sovereign tier for minimum 12 months. Must participate in quarterly roadmap reviews." },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">
                      {item.label}
                    </p>
                    <p className="text-prague-bone/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: APPLICATION FORM */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            APPLICATION
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 text-center leading-tight">
            Apply for the Vanguard cohort
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-2xl mx-auto text-center">
            Submit your organization details below. We review applications within five business days.
          </p>

          {status === "success" ? (
            <div className="border border-prague-gold p-10 text-center">
              <p className="text-prague-gold font-montserrat text-2xl font-light tracking-wider uppercase mb-4">
                APPLICATION RECEIVED.
              </p>
              <p className="text-prague-bone/60 mb-8">
                Your application is in review. The EXFCT team will respond within five business days at the email you provided with the next step for Vanguard evaluation. No further action is required from you now.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="prague-btn">
                  <span className="a-btn-line" />
                  CONTACT THE TEAM
                </a>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="prague-btn-bone"
                >
                  <span className="a-btn-line" />
                  SUBMIT ANOTHER APPLICATION
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className={labelClass}>Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="organization" className={labelClass}>Organization</label>
                  <input
                    id="organization"
                    type="text"
                    name="organization"
                    required
                    value={form.organization}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <fieldset>
                <legend className={labelClass}>
                  Which regulatory frameworks apply to you?
                </legend>
                <div className="grid sm:grid-cols-2 gap-3 mt-2">
                  {FRAMEWORKS.map((fw) => {
                    const checked = form.regulatoryFrameworks.includes(fw)
                    return (
                      <label
                        key={fw}
                        className={`flex items-center gap-3 px-4 py-3 border cursor-pointer transition-colors font-montserrat text-sm tracking-wider uppercase ${checked
                          ? "border-prague-gold text-prague-gold"
                          : "border-prague-slate/40 text-prague-bone/70 hover:border-prague-slate"
                          }`}
                      >
                        <input
                          type="checkbox"
                          name="regulatoryFrameworks"
                          value={fw}
                          checked={checked}
                          onChange={() => toggleFramework(fw)}
                          className="accent-prague-gold h-4 w-4"
                        />
                        {fw}
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className={labelClass}>
                    Annual technology/coverage budget range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    required
                    value={form.budget}
                    onChange={handleChange}
                    className={selectClass}
                  >
                    <option value="" disabled className="bg-prague-obsidian">Select a range</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b} className="bg-prague-obsidian">{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="vertical" className={labelClass}>
                    Primary vertical
                  </label>
                  <select
                    id="vertical"
                    name="vertical"
                    required
                    value={form.vertical}
                    onChange={handleChange}
                    className={selectClass}
                  >
                    <option value="" disabled className="bg-prague-obsidian">Select a vertical</option>
                    {VERTICALS.map((v) => (
                      <option key={v} value={v} className="bg-prague-obsidian">{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="retention" className={labelClass}>
                    What evidence retention period do you require?
                  </label>
                  <select
                    id="retention"
                    name="retention"
                    required
                    value={form.retention}
                    onChange={handleChange}
                    className={selectClass}
                  >
                    <option value="" disabled className="bg-prague-obsidian">Select a period</option>
                    {RETENTIONS.map((r) => (
                      <option key={r} value={r} className="bg-prague-obsidian">{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="referral" className={labelClass}>
                    How did you hear about EXFCT?
                  </label>
                  <input
                    id="referral"
                    type="text"
                    name="referral"
                    value={form.referral}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="prague-btn w-full disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="a-btn-line" />
                  {status === "submitting" ? "SUBMITTING..." : "SUBMIT APPLICATION"}
                </button>

                {status === "error" && errorMsg && (
                  <div className="mt-4 border-l border-prague-gold pl-3 space-y-2">
                    <p className="text-center font-montserrat text-sm uppercase tracking-[0.15em] text-prague-bone">
                      ERROR · {errorMsg}
                    </p>
                    <p className="text-center font-montserrat text-sm text-prague-bone/60">
                      Still stuck? Email your application to{" "}
                      <a href={FALLBACK_MAILTO} className="text-prague-gold underline underline-offset-4 hover:brightness-110">
                        {FALLBACK_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            </form>
          )}

          <p className="font-montserrat text-sm text-prague-bone/40 mt-8 text-center">
            Prefer the secure form?{" "}
            <a
              href={NEXTCLOUD_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-prague-gold hover:brightness-110 transition-all underline underline-offset-4"
            >
              Open directly
            </a>
          </p>
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            JOIN THE CONSORTIUM
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Shape the future of AI coverage.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Five seats remain. Wave 2 closes August 2, 2026. The organizations that join the Vanguard will not just survive the coverage storm - they will define how it is weathered.
          </p>
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            SPEAK WITH THE TEAM
          </a>
          <p className="font-montserrat text-sm text-prague-bone/40 mt-6">
            Vanguard seats are confirmed directly with the EXFCT team. Five seats remaining.
          </p>
        </div>
      </section>
    </main>
  )
}
