"use client"
import { PageBanner } from '@/components/templates'

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { LS_PARTNER_REF } from "@/lib/plans"
import { ARR_BANDS, FOUNDER_USE_CASES, FUNDING_BANDS, GRANT_ADDENDUM, founderEligibility } from "@/lib/founders-pass"

const GOLD = "#C9A227"

const inputClass = "w-full px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
const inputStyle = { border: "1px solid rgba(255,255,255,0.5)" }
const labelClass = "block text-[12px] uppercase tracking-[0.1em] mb-2"

const NOT_ELIGIBLE: Record<string, string> = {
  too_old: "The Founder's Pass is for companies incorporated less than 24 months ago.",
  over_funding: "The Founder's Pass is for startups that have raised less than $1M.",
  over_revenue: "The Founder's Pass is for startups with less than $1M in annual revenue.",
  bad_date: "Enter your date of incorporation.",
}

function FoundersPassForm() {
  const params = useSearchParams()
  const [ref, setRef] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ineligible, setIneligible] = useState<string | null>(null)
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    jurisdiction: "",
    incorporatedOn: "",
    website: "",
    funding: "",
    arr: "",
    useCase: "",
    addendumAccepted: false,
  })

  useEffect(() => {
    const urlRef = params.get("ref")
    let stored: string | null = null
    try {
      if (urlRef) localStorage.setItem(LS_PARTNER_REF, urlRef)
      stored = localStorage.getItem(LS_PARTNER_REF)
    } catch {
      /* ignore */
    }
    setRef(urlRef ?? stored)
  }, [params])

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const t = e.target
    const value = t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value
    setForm((prev) => ({ ...prev, [t.name]: value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFailed(false)
    const eligibility = founderEligibility(form)
    if (!eligibility.ok) {
      setIneligible(NOT_ELIGIBLE[eligibility.reason])
      return
    }
    setIneligible(null)
    try {
      const res = await fetch("/api/founder-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, ...form }),
      })
      const result = (await res.json().catch(() => null)) as { captured?: boolean; reason?: string } | null
      if (res.status === 422 && result?.reason) {
        setIneligible(NOT_ELIGIBLE[result.reason] ?? NOT_ELIGIBLE.too_old)
        return
      }
      if (res.ok && result?.captured) {
        setDone(true)
        return
      }
    } catch {
      /* network error: report below */
    }
    setFailed(true)
  }

  const select = (name: keyof typeof form, options: readonly string[]) => (
    <select name={name} required value={form[name] as string} onChange={onChange} className={inputClass} style={inputStyle}>
      <option value="" className="bg-[#050505]">Select</option>
      {options.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
    </select>
  )

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow={"Licensing & Plans"} title={"EXFCT Founder's Pass"} tagline={"12 months of Record + VLT at $0 for qualifying early-stage AI startups."} />
      <section className="px-6 lg:px-20 pt-16 pb-8 max-w-3xl mx-auto">
        <p className="text-sm text-[#F0F0F0]/70 mb-10">
          For pre-seed and seed startups incorporated less than 24 months ago, with under $1M in funding and under $1M in
          revenue.{ref ? ` Referral: ${ref}.` : ""}
        </p>

        {done ? (
          <div className="p-8" style={{ background: "#050505", border: `1px solid ${GOLD}` }}>
            <p className="text-lg uppercase" style={{ color: GOLD }}>Application received</p>
            <p className="text-sm text-[#F0F0F0]/80 mt-3">
              We review every application against the Grant Addendum and reply by email.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {([
                ["firstName", "Founder first name", "text"],
                ["lastName", "Founder last name", "text"],
                ["email", "Work email", "email"],
                ["company", "Company legal name", "text"],
                ["jurisdiction", "Jurisdiction of incorporation", "text"],
                ["incorporatedOn", "Date of incorporation", "date"],
                ["website", "Website / product URL", "url"],
              ] as [keyof typeof form, string, string][]).map(([name, label, type]) => (
                <div key={name}>
                  <label className={labelClass} style={{ color: GOLD }}>{label}</label>
                  <input name={name} type={type} required value={form[name] as string} onChange={onChange} className={inputClass} style={inputStyle} />
                </div>
              ))}
              <div>
                <label className={labelClass} style={{ color: GOLD }}>External funding raised to date</label>
                {select("funding", FUNDING_BANDS)}
              </div>
              <div>
                <label className={labelClass} style={{ color: GOLD }}>Current annual recurring revenue</label>
                {select("arr", ARR_BANDS)}
              </div>
              <div>
                <label className={labelClass} style={{ color: GOLD }}>Primary regulated use case</label>
                {select("useCase", FOUNDER_USE_CASES)}
              </div>
            </div>

            <div className="p-6 text-sm text-[#F0F0F0]/80 space-y-3 max-h-80 overflow-y-auto" style={{ border: "1px solid rgba(255,255,255,0.5)" }}>
              <p className="uppercase tracking-[0.1em]" style={{ color: GOLD }}>{GRANT_ADDENDUM.title}</p>
              <p>{GRANT_ADDENDUM.intro}</p>
              {GRANT_ADDENDUM.clauses.map(([heading, text], i) => (
                <p key={heading}>
                  {i + 1}. <span className="uppercase">{heading}:</span> {text}
                </p>
              ))}
            </div>

            <label className="flex items-start gap-3 cursor-pointer select-none text-sm">
              <input type="checkbox" name="addendumAccepted" required checked={form.addendumAccepted} onChange={onChange} className="h-4 w-4 mt-1" style={{ accentColor: GOLD }} />
              I accept the EXFCT Founder&apos;s Pass Grant Addendum on behalf of the company named above.
            </label>

            <button type="submit" className="prague-btn w-full md:max-w-[320px]">
              <span className="a-btn-line" />
              Apply for Founder&apos;s Pass
            </button>
            {ineligible ? (
              <p className="text-sm" role="alert" style={{ color: GOLD }}>
                {ineligible} The <Link href="/plans?tier=emergent" className="underline">Emergent plan</Link> or the{" "}
                <Link href="/plans" className="underline">10-day sandbox</Link> is the place to start.
              </p>
            ) : null}
            {failed ? (
              <p className="text-sm" role="alert" style={{ color: GOLD }}>
                Your application was not received. Please try again.
              </p>
            ) : null}
          </form>
        )}
      </section>
      <div className="h-16" />
    </main>
  )
}

export default function FoundersPassPage() {
  return (
    <Suspense fallback={null}>
      <FoundersPassForm />
    </Suspense>
  )
}
