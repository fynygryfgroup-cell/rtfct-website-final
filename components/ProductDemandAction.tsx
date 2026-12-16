"use client"

import { useState } from "react"

const GOLD = "#C9A227"
const ORANGE = "#CC5500"

export type DemandAction =
  | { kind: "preorder"; label: string; code: string }
  | { kind: "notify"; label: string; product: string; thanks: string }

// Demand capture on the product dossiers (pre-order / waitlist). These are the
// only actions on those pages — navigation CTAs were removed by request.
export default function ProductDemandAction({ action }: { action: DemandAction }) {
  const [state, setState] = useState<"idle" | "done">("idle")
  const [email, setEmail] = useState("")
  const [open, setOpen] = useState(false)

  if (action.kind === "preorder") {
    const code = action.code
    async function preorder() {
      const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
      if (webhook) {
        try {
          await fetch(`${webhook}/clearance-preorder`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ plan_code: code, amount: 0, timestamp: new Date().toISOString() }),
          })
        } catch {
          /* optimistic */
        }
      }
      setState("done")
    }
    return state === "done" ? (
      <p className="text-sm" style={{ color: ORANGE }}>
        Clearance reserved. You are in the activation queue. No charge until go-live.
      </p>
    ) : (
      <button
        type="button"
        onClick={preorder}
        className="prague-btn"
      >
        <span className="a-btn-line" />
        {action.label}
      </button>
    )
  }

  const product = action.product
  const thanks = action.thanks
  async function notify(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(`${webhook}/product-waitlist`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, product, timestamp: new Date().toISOString() }),
        })
      } catch {
        /* optimistic */
      }
    }
    setState("done")
  }

  if (state === "done") {
    return (
      <p className="text-sm" style={{ color: GOLD }}>
        {thanks}
      </p>
    )
  }

  return open ? (
    <form onSubmit={notify} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        placeholder="Work email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-3 bg-transparent text-white text-sm"
        style={{ border: "1px solid rgba(255,255,255,0.5)" }}
      />
      <button
        type="submit"
        className="prague-btn"
      >
        <span className="a-btn-line" />
        {action.label}
      </button>
    </form>
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="prague-btn"
    >
      <span className="a-btn-line" />
      {action.label}
    </button>
  )
}
