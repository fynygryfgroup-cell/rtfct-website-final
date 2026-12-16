"use client"
import { PageBanner } from '@/components/templates'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  RECORD_TIERS,
  RECORD_PLUS_TIERS,
  type RecordTier,
  planCode,
  formatUSD,
  TRIBUNAL_ADDON,
  tribunalPrice,
  yearlyDiscount,
  LS_SELECTED_PLAN,
  LS_BILLING_INTERVAL,
  LS_BILLING_PREFERENCE,
  type BillingInterval,
} from "@/lib/plans"

const GOLD = "#C9A227"

type Track = "record" | "clearance" | "tribunal"

const TRACKS: { id: Track; label: string }[] = [
  { id: "record", label: "Record" },
  { id: "clearance", label: "Clearance + Record" },
  { id: "tribunal", label: "Tribunal" },
]

export default function PlansPage() {
  const router = useRouter()
  const [interval, setInterval] = useState<BillingInterval>("yearly")
  const [track, setTrack] = useState<Track>("record")
  const [storedCode, setStoredCode] = useState<string | null>(null)

  // Restore toggle preference and highlight any previously-selected plan.
  useEffect(() => {
    try {
      const pref = localStorage.getItem(LS_BILLING_PREFERENCE)
      if (pref === "monthly" || pref === "yearly") setInterval(pref)
      setStoredCode(localStorage.getItem(LS_SELECTED_PLAN))
    } catch {
      /* localStorage unavailable */
    }
  }, [])

  function chooseInterval(next: BillingInterval) {
    setInterval(next)
    try {
      localStorage.setItem(LS_BILLING_PREFERENCE, next)
    } catch {
      /* ignore */
    }
  }

  function selectTier(base: string) {
    const code = planCode(base, interval)
    try {
      localStorage.setItem(LS_SELECTED_PLAN, code)
      localStorage.setItem(LS_BILLING_INTERVAL, interval)
    } catch {
      /* ignore */
    }
    router.push(`/commit?plan=${code}`)
  }

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow={"Pricing"} title={"Plans"} tagline={"Select your tier. Commit when ready."} />

      {/* PRODUCT + BILLING SELECTORS */}
      <div className="px-6 lg:px-20 max-w-6xl mx-auto pt-10 flex flex-col items-center gap-4">
        <div className="flex flex-col sm:flex-row" style={{ border: "1px solid #1A1A1A" }}>
          {TRACKS.map((t) => {
            const active = track === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTrack(t.id)}
                className="px-8 py-4 text-[13px] uppercase tracking-[0.15em]"
                style={{ background: active ? GOLD : "transparent", color: active ? "#050505" : "#FFFFFF" }}
              >
                {t.label}
              </button>
            )
          })}
        </div>
        {track !== "tribunal" && (
          <div className="inline-flex" style={{ background: "#1A1A1A" }}>
            {(["monthly", "yearly"] as BillingInterval[]).map((opt) => {
              const active = interval === opt
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => chooseInterval(opt)}
                  className="px-6 py-2 text-[12px] uppercase tracking-[0.1em]"
                  style={{ background: active ? "#F0F0F0" : "transparent", color: active ? "#050505" : "#FFFFFF" }}
                >
                  {opt}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {track === "record" && (
        <TierZone
          id="record"
          label="Record"
          intro="Every customer starts here. Cryptographically verified, tamper-evident evidence of every AI interaction, with policy packs for every jurisdiction we cover."
          tiers={RECORD_TIERS}
          interval={interval}
          storedCode={storedCode}
          onSelect={selectTier}
        />
      )}

      {track === "clearance" && (
        <TierZone
          id="clearance"
          label="Clearance + Record"
          intro="The same tiers with inference-time enforcement added. Every deployment starts in Watch mode, then you switch rules to Review or Block when you are ready."
          tiers={RECORD_PLUS_TIERS}
          interval={interval}
          storedCode={storedCode}
          onSelect={selectTier}
        />
      )}

      {track === "tribunal" && <TribunalZone />}

      <section className="px-6 lg:px-20 max-w-6xl mx-auto py-16 mt-8 text-center" style={{ borderTop: "1px solid #1A1A1A" }}>
        <p className="text-[13px] uppercase tracking-[0.2em] mb-3" style={{ color: GOLD }}>White label</p>
        <h2 className="uppercase font-light text-2xl mb-4">Do you want to offer EXFCT to your own clients?</h2>
        <p className="text-sm text-[#F0F0F0]/70 max-w-2xl mx-auto mb-8">
          Partner terms are set privately, based on your client base and delivery model.
        </p>
        <Link href="/white-label" className="prague-btn inline-flex">
          <span className="a-btn-line" />
          Apply to partner
        </Link>
      </section>

      <p className="px-6 lg:px-20 max-w-6xl mx-auto text-sm text-[#F0F0F0]/70 text-center">
        Building for the future? If you are a pre-revenue startup or FynyGryf portfolio company,{" "}
        <Link href="/founder-pass" className="underline" style={{ color: GOLD }}>
          apply for the Founder Pass
        </Link>
        .
      </p>

      <div className="h-16" />
    </main>
  )
}

function TierZone({
  id,
  label,
  intro,
  tiers,
  interval,
  storedCode,
  onSelect,
}: {
  id: string
  label: string
  intro: string
  tiers: RecordTier[]
  interval: BillingInterval
  storedCode: string | null
  onSelect: (base: string) => void
}) {
  return (
    <section id={id} className="px-6 lg:px-20 max-w-6xl mx-auto py-10 text-center">
      <p className="text-[13px] uppercase tracking-[0.2em] mb-2" style={{ color: GOLD }}>
        {label} — Available now
      </p>
      <p className="text-sm text-[#F0F0F0]/70 max-w-3xl mx-auto">{intro}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
        {tiers.map((tier) => {
          const code = planCode(tier.base, interval)
          const isStored = storedCode === code
          const disc = yearlyDiscount(tier)
          return (
            <div
              key={tier.base}
              data-plan-code={code}
              className="p-6 flex flex-col"
              style={{ background: "#0A0A1A", border: `1px solid ${isStored ? GOLD : "#1A1A1A"}` }}
            >
              <div className="flex flex-col items-center gap-1 mb-4">
                <h2 className="text-lg uppercase tracking-[0.05em]">{tier.name}</h2>
                {isStored && (
                  <span className="text-[10px] uppercase tracking-[0.15em]" style={{ color: GOLD }}>
                    Selected
                  </span>
                )}
              </div>
              {interval === "yearly" ? (
                <>
                  <p className="text-2xl mb-1">
                    {formatUSD(disc.yearlyTotal)}
                    <span className="text-sm text-[#F0F0F0]/60 ml-1">/year</span>
                  </p>
                  {disc.savings > 0 && (
                    <span className="self-center mt-2 text-[11px] uppercase tracking-[0.15em] text-[#F0F0F0]/70">
                      Two months free
                    </span>
                  )}
                </>
              ) : (
                <p className="text-2xl mb-1">
                  {formatUSD(tier.monthly)}
                  <span className="text-sm text-[#F0F0F0]/60 ml-1">/mo</span>
                </p>
              )}
              <p className="text-sm text-[#F0F0F0]/70 my-6 flex-grow">{tier.fit}</p>
              <button type="button" onClick={() => onSelect(tier.base)} className="prague-btn w-full">
                <span className="a-btn-line" />
                Select
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function TribunalZone() {
  const priced = tribunalPrice("yearly")
  if (priced) {
    return (
      <section className="px-6 lg:px-20 max-w-6xl mx-auto py-10 text-center">
        <p className="text-[13px] uppercase tracking-[0.2em] mb-3" style={{ color: GOLD }}>Add-on</p>
        <h2 className="uppercase font-light text-2xl mb-4">{TRIBUNAL_ADDON.name}</h2>
        <p className="text-sm text-[#F0F0F0]/70 max-w-2xl mx-auto mb-6">{TRIBUNAL_ADDON.fit}</p>
        <p className="text-2xl mb-2" style={{ color: GOLD }}>
          From {formatUSD(tribunalPrice("monthly")!.amount)}<span className="text-sm text-[#F0F0F0]/60 ml-1">/mo</span>
        </p>
        <p className="text-sm text-[#F0F0F0]/70">
          {Object.entries(TRIBUNAL_ADDON.monthlyByBase).map(([b, m]) => `${b[0].toUpperCase()}${b.slice(1)} ${formatUSD(m)}/mo`).join(" · ")}. Add it at checkout to any Firm or Enterprise plan, Record or Clearance. Included with Sovereign.
        </p>
      </section>
    )
  }

  const [done, setDone] = useState(false)
  const [failed, setFailed] = useState(false)
  const [sending, setSending] = useState(false)
  const [email, setEmail] = useState("")

  async function notify(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setFailed(false)
    try {
      const res = await fetch("/api/webhook-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: "rtfct-tribunal-pilot", email, product: "tribunal", source: "plans" }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setDone(true)
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="px-6 lg:px-20 max-w-6xl mx-auto py-10 text-center">
      <p className="text-[13px] uppercase tracking-[0.2em] mb-3" style={{ color: GOLD }}>Tribunal — Private preview</p>
      <h2 className="uppercase font-light text-2xl mb-4">Clearance + Record + Tribunal</h2>
      <p className="text-sm text-[#F0F0F0]/70 max-w-2xl mx-auto mb-8">
        Tribunal governs what your AI agents do: it checks each tool call, data access and autonomous action
        before it runs, and approves, holds for review or denies it. It is in private preview with design
        partners. Request pilot access to discuss your agent architecture.
      </p>
      {done ? (
        <p className="text-sm text-white">Thank you. We will be in touch about the Tribunal pilot.</p>
      ) : (
        <form onSubmit={notify} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work email"
            className="flex-1 px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
            style={{ border: "1px solid #1A1A1A" }}
          />
          <button type="submit" className="prague-btn" disabled={sending}>
            <span className="a-btn-line" />
            {sending ? "Sending" : "Request pilot access"}
          </button>
        </form>
      )}
      {failed && (
        <p className="text-sm text-white mt-4">
          We could not send your request. Email{" "}
          <a className="underline" href="mailto:info@exfct.com?subject=Tribunal%20pilot%20request">info@exfct.com</a>{" "}
          and we will reply directly.
        </p>
      )}
    </section>
  )
}
