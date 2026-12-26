"use client"
import { PageBanner } from '@/components/templates'

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  resolvePlan,
  tribunalIncluded,
  tribunalOffer,
  TRIBUNAL_ADDON,
  formatUSD,
  LS_SELECTED_PLAN,
  LS_BILLING_INTERVAL,
  type ResolvedPlan,
} from "@/lib/plans"

const GOLD = "#C9A227"

const JOB_TITLES = ["Legal", "Compliance", "Engineering", "Executive", "Other"]
const USE_CASES = ["AI Governance", "Regulatory Compliance", "Risk Management", "Other"]
const JURISDICTIONS = ["United States", "European Union", "United Kingdom", "Global"]

const inputClass = "w-full px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
const inputStyle = { border: "1px solid #1A1A1A" }
const labelClass = "block text-[12px] uppercase tracking-[0.1em] mb-2"

function commitErrorMessage(reason: string | null): string {
  switch (reason) {
    case "corporate_email_required":
      return "Please use your work email address. Nothing has been invoiced."
    case "missing_fields":
    case "validation_failed":
      return "Some details are missing or invalid. Please check the form and try again."
    case "plan_not_billable":
    case "plan_price_mismatch":
    case "addon_unavailable":
      return "This plan cannot be bought online right now. Nothing has been invoiced. Please email ops@exfct.com and we will set it up for you."
    default:
      return "We could not start your onboarding. Nothing has been invoiced. Please try again, or email ops@exfct.com."
  }
}

function CommitFlow() {
  const router = useRouter()
  const params = useSearchParams()
  const [plan, setPlan] = useState<ResolvedPlan | null>(null)
  const [ready, setReady] = useState(false)

  // Resolve the plan from ?plan= or localStorage, applying the spec state rules.
  useEffect(() => {
    const urlCode = params.get("plan")
    if (urlCode) {
      const resolved = resolvePlan(urlCode)
      if (!resolved) {
        router.replace("/plans")
        return
      }
      try {
        localStorage.setItem(LS_SELECTED_PLAN, resolved.code)
        localStorage.setItem(LS_BILLING_INTERVAL, resolved.interval)
      } catch {
        /* ignore */
      }
      setPlan(resolved)
      setReady(true)
      return
    }
    let stored: string | null = null
    try {
      stored = localStorage.getItem(LS_SELECTED_PLAN)
    } catch {
      /* ignore */
    }
    const resolved = resolvePlan(stored)
    if (!resolved) {
      router.replace("/plans")
      return
    }
    setPlan(resolved)
    setReady(true)
  }, [params, router])

  const [form, setForm] = useState({
    company: "",
    email: "",
    firstName: "",
    lastName: "",
    jobTitle: "",
    useCase: "",
    teamSize: "",
    jurisdiction: "",
  })

  const [tribunal, setTribunal] = useState(params.get("addon") === "tribunal")
  const addon = plan ? tribunalOffer(plan.base, plan.interval) : null
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!plan || submitting) return
    setSubmitting(true)
    setSubmitError(null)

    // Same-origin checkout API (CSP `connect-src 'self'`). It opens the
    // onboarding record and sends the agreements for signature; the returned
    // deal id is what the status page tracks. A failure here is a real failure —
    // the customer is not told onboarding started when it did not.
    let dealId: string | null = null
    let reason: string | null = null
    try {
      const res = await fetch("/api/commit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan_code: plan.code, ...form, tribunal: tribunal && addon !== null }),
      })
      const payload = (await res.json().catch(() => null)) as { dealId?: string; error?: string } | null
      if (res.ok && payload?.dealId) dealId = payload.dealId
      else reason = payload?.error ?? null
    } catch {
      /* handled below via the null dealId */
    }

    if (!dealId) {
      setSubmitting(false)
      setSubmitError(commitErrorMessage(reason))
      return
    }

    try {
      localStorage.removeItem(LS_SELECTED_PLAN)
      localStorage.removeItem(LS_BILLING_INTERVAL)
    } catch {
      /* ignore */
    }
    router.push(`/commit/processing?deal=${encodeURIComponent(dealId)}`)
  }

  if (!ready || !plan) return <CommitSkeleton />

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow={"Onboarding"} title={"Commit"} />
      <section className="px-6 lg:px-20 pt-16 pb-8 max-w-3xl mx-auto">
        

        {/* Plan summary card (locked at top). */}
        <div className="p-6 mb-12" style={{ background: "#0A0A1A", border: "1px solid #1A1A1A" }}>
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-xl uppercase tracking-[0.05em]">{plan.name}</span>
            <span className="text-2xl" style={{ color: GOLD }}>
              {formatUSD(plan.amount)}
              <span className="text-sm text-[#F0F0F0]/60 ml-1">/{plan.interval === "yearly" ? "yr" : "mo"}</span>
            </span>
          </div>
          <p className="mx-auto text-center text-sm text-[#F0F0F0]/70">{plan.fit}</p>
          <p className="text-xs text-[#F0F0F0]/50 mt-1">Lago plan code: {plan.code}</p>
          <Link href="/plans" className="inline-block mt-4 text-sm underline" style={{ color: GOLD }}>
            Change plan
          </Link>
        </div>

        {addon ? (
          <label className="flex items-start gap-4 p-6 mb-12 cursor-pointer" style={{ background: "#0A0A1A", border: `1px solid ${tribunal ? GOLD : "#1A1A1A"}` }}>
            <input type="checkbox" className="mt-1" checked={tribunal} onChange={(e) => setTribunal(e.target.checked)} />
            <span className="flex-1">
              <span className="flex items-baseline justify-between">
                <span className="uppercase tracking-[0.05em]">Add Tribunal</span>
                <span style={{ color: GOLD }}>
                  +{formatUSD(addon.amount)}
                  <span className="text-sm text-[#F0F0F0]/60 ml-1">/{plan.interval === "yearly" ? "yr" : "mo"}</span>
                </span>
              </span>
              <span className="block text-sm text-[#F0F0F0]/70 mt-2">{TRIBUNAL_ADDON.fit}</span>
              <span className="block text-xs text-[#F0F0F0]/50 mt-1">Billed separately. Lago plan code: {addon.code}</span>
            </span>
          </label>
        ) : plan && tribunalIncluded(plan.base) ? (
          <div className="p-6 mb-12" style={{ background: "#0A0A1A", border: `1px solid ${GOLD}` }}>
            <span className="flex items-baseline justify-between">
              <span className="uppercase tracking-[0.05em]">Tribunal</span>
              <span className="uppercase text-sm" style={{ color: GOLD }}>Included</span>
            </span>
            <span className="block text-sm text-[#F0F0F0]/70 mt-2">{TRIBUNAL_ADDON.fit}</span>
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Company Name</label>
              <input name="company" required value={form.company} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Work Email</label>
              <input type="email" name="email" required value={form.email} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>First Name</label>
              <input name="firstName" required value={form.firstName} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Last Name</label>
              <input name="lastName" required value={form.lastName} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Job Title</label>
              <select name="jobTitle" value={form.jobTitle} onChange={onChange} className={inputClass} style={inputStyle}>
                <option value="" className="bg-[#050505]">Select</option>
                {JOB_TITLES.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Use Case</label>
              <select name="useCase" value={form.useCase} onChange={onChange} className={inputClass} style={inputStyle}>
                <option value="" className="bg-[#050505]">Select</option>
                {USE_CASES.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Team Size</label>
              <input type="number" name="teamSize" value={form.teamSize} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Jurisdiction</label>
              <select name="jurisdiction" value={form.jurisdiction} onChange={onChange} className={inputClass} style={inputStyle}>
                <option value="" className="bg-[#050505]">Select</option>
                {JURISDICTIONS.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
              </select>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={submitting}
              className="prague-btn w-full md:max-w-[320px]"
              style={submitting ? { opacity: 0.6, cursor: "wait" } : undefined}
            >
              <span className="a-btn-line" />
              {submitting ? "Preparing your agreements\u2026" : "Commit"}
            </button>
            {submitError ? (
              <p role="alert" className="text-[12px] mt-4" style={{ color: "#CC5500" }}>
                {submitError}
              </p>
            ) : null}
            <p className="text-[12px] text-[#F0F0F0] mt-4">
              You will receive the Master Services Agreement and your Order Form by email for
              signature. Nothing is invoiced until they are signed.
            </p>
            <p className="text-[12px] text-[#F0F0F0] mt-4">
              By committing, you agree to our{" "}
              <Link href="/legal/terms" className="underline" style={{ color: GOLD }}>Terms</Link> and{" "}
              <Link href="/legal/cancellation" className="underline" style={{ color: GOLD }}>Cancellation</Link> policies.
            </p>
          </div>
        </form>
      </section>
      <div className="h-16" />
    </main>
  )
}

function CommitSkeleton() {
  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat" aria-busy="true">
      <section className="px-6 lg:px-20 pt-16 pb-8 max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <span
            className="inline-block w-6 h-6 rounded-full animate-spin"
            style={{ border: "2px solid #1A1A1A", borderTopColor: GOLD }}
          />
          <span className="exfct-display uppercase tracking-[0.35em] text-2xl" style={{ color: GOLD }}>
            EXFCT
          </span>
        </div>

        {/* Plan summary placeholder */}
        <div className="p-6 mb-12 animate-pulse" style={{ background: "#0A0A1A", border: "1px solid #1A1A1A" }}>
          <div className="flex items-baseline justify-between mb-3">
            <span className="h-5 w-40 inline-block" style={{ background: "#1A1A1A" }} />
            <span className="h-6 w-28 inline-block" style={{ background: "#1A1A1A" }} />
          </div>
          <span className="h-3 w-52 inline-block mt-2" style={{ background: "#1A1A1A" }} />
        </div>

        {/* Form field placeholders */}
        <div className="grid md:grid-cols-2 gap-6 animate-pulse">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <span className="h-3 w-24 inline-block mb-2" style={{ background: "#1A1A1A" }} />
              <div className="h-11 w-full" style={{ border: "1px solid #1A1A1A" }} />
            </div>
          ))}
        </div>
        <div className="h-11 w-full md:max-w-[320px] mt-6 animate-pulse" style={{ background: "#1A1A1A" }} />
      </section>
    </main>
  )
}

export default function CommitPage() {
  return (
    <Suspense fallback={<CommitSkeleton />}>
      <CommitFlow />
    </Suspense>
  )
}
