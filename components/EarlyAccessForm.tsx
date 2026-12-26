"use client"

import { useState } from "react"

const PRODUCTS = [
  { value: "record", label: "Record" },
  { value: "clearance", label: "Clearance + Record" },
  { value: "tribunal", label: "Tribunal (private preview)" },
  { value: "white-label", label: "White-label partnership" },
]

const field = "w-full px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
const border = { border: "1px solid rgba(255,255,255,0.5)" }

export function EarlyAccessForm(): JSX.Element {
  const [form, setForm] = useState({ name: "", email: "", company: "", product: "record", message: "" })
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [failed, setFailed] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setFailed(false)
    try {
      const res = await fetch("/api/webhook-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: "exfct-early-access", ...form, source: "early-access" }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setDone(true)
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return <p className="text-sm text-white">Thank you. We will be in touch shortly.</p>
  }

  return (
    <form onSubmit={submit} className="grid gap-3 text-left">
      <input required value={form.name} onChange={set("name")} placeholder="Full name" className={field} style={border} />
      <input required type="email" value={form.email} onChange={set("email")} placeholder="Work email" className={field} style={border} />
      <input required value={form.company} onChange={set("company")} placeholder="Organisation" className={field} style={border} />
      <select value={form.product} onChange={set("product")} className={`${field} bg-[#050505]`} style={border} aria-label="Product">
        {PRODUCTS.map((p) => (
          <option key={p.value} value={p.value}>{p.label}</option>
        ))}
      </select>
      <textarea value={form.message} onChange={set("message")} rows={4} placeholder="Your AI systems and timeline (optional)" className={field} style={border} />
      <div className="pt-2 text-center">
        <button type="submit" className="prague-btn" disabled={sending}>
          <span className="a-btn-line" />
          {sending ? "SENDING" : "REQUEST EARLY ACCESS →"}
        </button>
      </div>
      {failed && (
        <p className="pt-2 text-center text-sm text-white">
          We could not send your request. Email{" "}
          <a className="underline" href="mailto:info@exfct.com?subject=Early%20access%20request">info@exfct.com</a>{" "}
          and we will reply directly.
        </p>
      )}
    </form>
  )
}
