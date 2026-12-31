import { hasRequiredLeadFields, type LeadBody } from "@/lib/provisioning"
import { moduleIncluded, moduleOffer, resolvePlan, tribunalOffer } from "@/lib/plans"
import { connectFetch, onboardingConfig } from "@/lib/onboarding"

// Same-origin checkout endpoint for the /commit funnel.
//
// Contract-first: this only opens an onboarding record and sends the customer
// the MSA + Order Form to sign. Billing (Lago) and tenant provisioning happen
// in Connect, and only after the signature is verified complete — nothing is
// invoiced here.
export const runtime = "edge"

const MODULE_FIELDS = {
  forensic: "forensic",
  dedicated: "dedicated-infra",
  branding: "internal-branding",
} as const

export async function POST(request: Request) {
  let body: LeadBody
  try {
    body = (await request.json()) as LeadBody
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const planCode = typeof body.plan_code === "string" ? body.plan_code : ""
  const plan = resolvePlan(planCode)
  if (!plan || !hasRequiredLeadFields(body)) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 })
  }

  const cfg = onboardingConfig()
  if (!cfg) {
    return Response.json({ ok: false, error: "onboarding_not_configured" }, { status: 501 })
  }

  const wantsTribunal = (body as { tribunal?: unknown }).tribunal === true
  const tribunal = wantsTribunal ? tribunalOffer(plan.base, plan.interval) : null
  if (wantsTribunal && !tribunal) {
    return Response.json({ error: "addon_unavailable" }, { status: 400 })
  }

  const addons = tribunal ? [tribunal] : []
  for (const [field, base] of Object.entries(MODULE_FIELDS)) {
    if ((body as Record<string, unknown>)[field] !== true || moduleIncluded(base, plan.base)) continue
    const offer = moduleOffer(base, plan.base, plan.interval)
    if (!offer) return Response.json({ ok: false, error: "addon_unavailable" }, { status: 400 })
    addons.push(offer)
  }

  const promoCode = (body as { promoCode?: unknown }).promoCode
  const promotionCode = typeof promoCode === "string" ? promoCode.trim() : ""

  const contactName = `${body.firstName as string} ${body.lastName as string}`.trim()
  let res: Response
  try {
    res = await connectFetch(cfg, "/api/onboarding/initiate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        planCode: plan.code,
        planName: plan.name,
        amountCents: Math.round(plan.amount * 100),
        interval: plan.interval,
        addons: addons.map((a) => ({ code: a.code, amountCents: Math.round(a.amount * 100) })),
        company: body.company,
        contactName,
        contactEmail: body.email,
        ...(promotionCode ? { promotionCode } : {}),
        lead: body,
      }),
    })
  } catch {
    return Response.json({ ok: false, error: "onboarding_unreachable" }, { status: 502 })
  }

  const payload = (await res.json().catch(() => null)) as { dealId?: string; error?: string } | null
  if (!res.ok || !payload?.dealId) {
    // Connect's 4xx are refusals with a reason (plan not billable, work email
    // required); only its 5xx or a malformed reply is an upstream failure.
    const refused = res.status >= 400 && res.status < 500
    return Response.json(
      { ok: false, error: payload?.error ?? "onboarding_failed" },
      { status: refused ? res.status : 502 }
    )
  }

  return Response.json({ ok: true, dealId: payload.dealId, state: "signature_pending" })
}
