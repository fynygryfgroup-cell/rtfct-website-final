"use client"
import { PageBanner } from '@/components/templates'

import { Suspense, useCallback, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

const GOLD = "#C9A227"
const ORANGE = "#CC5500"
const INACTIVE = "#1A1A1A"

// Where a provisioned customer continues. Only ever offered once Connect
// reports the tenant as actually provisioned.
const CONNECT_URL = process.env.NEXT_PUBLIC_CONNECT_START_URL || "https://connect.exfct.com"

const POLL_INTERVAL_MS = 5000

type OnboardingState =
  | "lead_received"
  | "signature_pending"
  | "signature_complete"
  | "invoice_created"
  | "provisioning_pending"
  | "provisioned"
  | "failed"

interface StatusPayload {
  state?: OnboardingState
  error?: string | null
}

// Each stage is complete only when Connect reports a state at or past it.
const STAGES: { label: string; reachedAt: OnboardingState[] }[] = [
  {
    label: "Agreements sent for signature",
    reachedAt: [
      "signature_pending",
      "signature_complete",
      "invoice_created",
      "provisioning_pending",
      "provisioned",
    ],
  },
  {
    label: "Contract signed",
    reachedAt: ["signature_complete", "invoice_created", "provisioning_pending", "provisioned"],
  },
  { label: "Invoice issued", reachedAt: ["invoice_created", "provisioning_pending", "provisioned"] },
  { label: "Environment provisioned", reachedAt: ["provisioned"] },
]

const HEADLINES: Record<OnboardingState, { title: string; body: string }> = {
  lead_received: {
    title: "Preparing your agreements.",
    body: "We are assembling your Master Services Agreement and Order Form.",
  },
  signature_pending: {
    title: "Your agreements are waiting for signature.",
    body: "Check your inbox for the Master Services Agreement and Order Form. Nothing is invoiced until they are signed.",
  },
  signature_complete: {
    title: "Contract signed. Thank you.",
    body: "We are issuing your first invoice now.",
  },
  invoice_created: {
    title: "Invoice issued.",
    body: "Your invoice and wire instructions are on their way. We are building your environment.",
  },
  provisioning_pending: {
    title: "Building your environment.",
    body: "Your dedicated vault is being provisioned.",
  },
  provisioned: {
    title: "Your environment is ready.",
    body: "Your vault is provisioned and your invoice has been issued.",
  },
  failed: {
    title: "Onboarding needs our attention.",
    body: "Something did not complete. Our team has the record and will follow up.",
  },
}

function OnboardingStatus() {
  const dealId = useSearchParams().get("deal")
  const [state, setState] = useState<OnboardingState | null>(null)
  const [unreachable, setUnreachable] = useState(false)

  const poll = useCallback(async () => {
    if (!dealId) return
    try {
      const res = await fetch(`/api/onboarding/status?dealId=${encodeURIComponent(dealId)}`, {
        cache: "no-store",
      })
      const payload = (await res.json().catch(() => null)) as StatusPayload | null
      if (res.ok && payload?.state) {
        setState(payload.state)
        setUnreachable(false)
      } else {
        setUnreachable(true)
      }
    } catch {
      setUnreachable(true)
    }
  }, [dealId])

  const terminal = state === "provisioned" || state === "failed"

  useEffect(() => {
    if (!dealId || terminal) return
    void poll()
    const id = setInterval(() => {
      void poll()
    }, POLL_INTERVAL_MS)
    return () => clearInterval(id)
  }, [dealId, poll, terminal])

  if (!dealId) {
    return (
      <Shell
        title="We do not have an onboarding reference for this session."
        body="If you submitted the commit form, your agreements are on their way by email. Otherwise, please start again from the plans page."
      >
        <a href="/plans" className="text-sm underline" style={{ color: GOLD }}>
          Back to plans
        </a>
      </Shell>
    )
  }

  const current = state ?? "lead_received"
  const copy = HEADLINES[current]

  return (
    <Shell title={copy.title} body={copy.body}>
      <ol className="text-left inline-block mb-10 space-y-3">
        {STAGES.map((stage) => {
          const done = state !== null && stage.reachedAt.includes(state)
          return (
            <li key={stage.label} className="flex items-center gap-3 text-sm">
              <span
                aria-hidden
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: done ? ORANGE : INACTIVE,
                  flex: "0 0 auto",
                }}
              />
              <span style={{ color: done ? "#F0F0F0" : "rgba(240,240,240,0.45)" }}>
                {stage.label}
              </span>
            </li>
          )
        })}
      </ol>

      {state === "provisioned" ? (
        <div>
          <a href={CONNECT_URL} className="text-sm underline" style={{ color: GOLD }}>
            Continue to EXFCT Connect
          </a>
        </div>
      ) : null}

      {unreachable ? (
        <p className="text-[12px] mt-6" style={{ color: ORANGE }}>
          We cannot reach the onboarding service right now. Your record is safe; this page will keep
          retrying.
        </p>
      ) : null}

      <p className="text-[12px] text-[#F0F0F0]/40 mt-8">Reference {dealId}</p>
    </Shell>
  )
}

function Shell({
  title,
  body,
  children,
}: {
  title: string
  body: string
  children?: React.ReactNode
}) {
  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow="Onboarding" title={title} />
      <div className="mx-auto text-center max-w-xl px-6 pt-12 pb-24">
        <p className="text-sm text-[#F0F0F0]/70 mb-10">{body}</p>
        {children}
      </div>
    </main>
  )
}

export default function ProcessingPage() {
  return (
    <Suspense
      fallback={
        <Shell title="Loading your onboarding status." body="One moment." />
      }
    >
      <OnboardingStatus />
    </Suspense>
  )
}
