"use client"

import { useEffect, useState } from "react"

const FALLBACK_EMAIL = "partners@exfct.com"

const TRACK_OPTIONS = [
  { value: "referral", label: "Track 1 — Referral & Co-Sell" },
  { value: "reseller", label: "Track 2 — Authorized Reseller / Managed Compliance" },
] as const

type Track = (typeof TRACK_OPTIONS)[number]["value"]

const EMPTY = { name: "", email: "", org: "", vertical: "", clientProfile: "", message: "" }

const input =
  "w-full px-4 py-3 bg-transparent border border-white/50 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
const label = "block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2"

/** Partner intake: posts to the n8n lead relay with source /partners; mailto fallback if the relay is down. */
export function PartnerApplicationForm(): JSX.Element {
  const [form, setForm] = useState(EMPTY)
  const [track, setTrack] = useState<Track>("referral")
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("track")
    if (t === "referral" || t === "reseller") setTrack(t)
  }, [])

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const trackLabel = TRACK_OPTIONS.find((o) => o.value === track)?.label ?? track
  const summary = `Partner application — ${trackLabel}\nPractice vertical: ${form.vertical}\nTarget client profile: ${form.clientProfile}\n\n${form.message}`

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    const ctrl = new AbortController()
    const timeout = setTimeout(() => ctrl.abort(), 10000)
    try {
      const res = await fetch("/api/webhook-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: "exfct-contact",
          source: "/partners",
          interest: "partner",
          track,
          vertical: form.vertical,
          clientProfile: form.clientProfile,
          name: form.name,
          email: form.email,
          org: form.org,
          message: summary,
        }),
        signal: ctrl.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus("success")
      setForm(EMPTY)
    } catch {
      setStatus("error")
    } finally {
      clearTimeout(timeout)
    }
  }

  if (status === "success") {
    return (
      <p className="font-montserrat text-sm text-prague-gold">
        Application received. The Civitas Group partner desk will reply from {FALLBACK_EMAIL} with next steps and the Partner
        Agreement.
      </p>
    )
  }

  const mailto = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent("EXFCT — Partner application")}&body=${encodeURIComponent(
    `Name: ${form.name}\nOrganization: ${form.org}\nEmail: ${form.email}\n\n${summary}`,
  )}`

  return (
    <form onSubmit={submit} className="space-y-6">
      <fieldset>
        <legend className={label}>Partner track</legend>
        <div className="flex flex-col gap-2">
          {TRACK_OPTIONS.map((o) => (
            <label key={o.value} className="flex items-center gap-3 text-sm text-prague-bone/80">
              <input type="radio" name="track" value={o.value} checked={track === o.value} onChange={() => setTrack(o.value)} />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className={label} htmlFor="p-name">Name</label>
        <input id="p-name" required className={input} value={form.name} onChange={set("name")} autoComplete="name" />
      </div>
      <div>
        <label className={label} htmlFor="p-email">Work email</label>
        <input id="p-email" type="email" required className={input} value={form.email} onChange={set("email")} autoComplete="email" />
      </div>
      <div>
        <label className={label} htmlFor="p-org">Organization</label>
        <input id="p-org" required className={input} value={form.org} onChange={set("org")} autoComplete="organization" />
      </div>
      <div>
        <label className={label} htmlFor="p-vertical">Primary practice vertical</label>
        <input id="p-vertical" required className={input} value={form.vertical} onChange={set("vertical")} placeholder="e.g. Employment law, healthcare compliance, MSSP" />
      </div>
      <div>
        <label className={label} htmlFor="p-profile">Target client profile</label>
        <input id="p-profile" required className={input} value={form.clientProfile} onChange={set("clientProfile")} placeholder="e.g. Mid-market lenders deploying AI underwriting" />
      </div>
      <div>
        <label className={label} htmlFor="p-message">Anything else</label>
        <textarea id="p-message" rows={4} className={input} value={form.message} onChange={set("message")} />
      </div>
      <button type="submit" disabled={status === "submitting"} className="prague-btn disabled:cursor-not-allowed disabled:opacity-50">
        <span className="a-btn-line" />
        {status === "submitting" ? "SUBMITTING..." : "SUBMIT PARTNER APPLICATION"}
      </button>
      {status === "error" ? (
        <p className="font-montserrat text-sm text-prague-bone/70">
          The application could not be sent automatically. Email it to{" "}
          <a href={mailto} className="text-prague-gold underline underline-offset-4">
            {FALLBACK_EMAIL}
          </a>
          .
        </p>
      ) : null}
    </form>
  )
}
