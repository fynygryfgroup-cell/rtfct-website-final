import {
  BUILDER_PLAN,
  MODULE_ADDONS,
  PRICING_SCHEDULE_VERSION,
  RECORD_PLUS_TIERS,
  RECORD_TIERS,
  TRIBUNAL_ADDON,
  USAGE_TERMS,
  planCode,
  tribunalPrice,
  type RecordTier,
} from "@/lib/plans"

// Public plan catalogue for other EXFCT surfaces (Connect's order configurator),
// so lib/plans.ts stays the single price list.
export const runtime = "edge"

const normalizeBase = (base: string) => base.replace(/_clearance$/, "-plus")

const expandWithPlus = (bases: string[]) => {
  const out = new Set<string>()
  for (const b of bases) {
    const clean = b.replace(/_clearance$/, "")
    out.add(clean)
    out.add(`${clean}-plus`)
  }
  return Array.from(out)
}

const toPlan = (t: RecordTier) => {
  const base = normalizeBase(t.base)
  return {
    base,
    name: t.name,
    fit: t.fit,
    clearance: t.clearance,
    yearly: { code: planCode(base, "yearly"), amount: t.yearly },
    monthly: { code: planCode(base, "monthly"), amount: t.monthly },
    quotas: { recordRequests: t.includedRequests, tokens: t.includedTokens, recordOveragePer1k: t.overagePer1k },
  }
}

const excludeIncluded = (eligible: string[], included: string[]) => {
  const inc = new Set(included)
  return eligible.filter((b) => !inc.has(b))
}

function tribunal() {
  const yearly = tribunalPrice("yearly")
  const monthly = tribunalPrice("monthly")
  if (!yearly || !monthly) return []
  const monthlyByBase: Record<string, number> = {}
  for (const [base, price] of Object.entries(TRIBUNAL_ADDON.monthlyByBase)) {
    const clean = base.replace(/_clearance$/, "")
    monthlyByBase[clean] = price
    monthlyByBase[`${clean}-plus`] = price
  }
  const included = expandWithPlus(TRIBUNAL_ADDON.included)
  const eligible = excludeIncluded(expandWithPlus(TRIBUNAL_ADDON.eligible), included)
  return [
    {
      base: "tribunal-std",
      name: "Tribunal — Observe",
      fit: TRIBUNAL_ADDON.fit,
      yearly: { code: planCode("tribunal-std", "yearly"), amount: yearly.amount },
      monthly: { code: planCode("tribunal-std", "monthly"), amount: monthly.amount },
      monthlyByBase,
      eligible,
      included,
    },
  ]
}

const modules = () =>
  MODULE_ADDONS.map((m) => {
    const included = expandWithPlus(m.included)
    const eligible = excludeIncluded(expandWithPlus(m.eligible), included)
    return {
      base: m.base,
      name: m.name,
      fit: m.fit,
      yearly: { code: planCode(m.base, "yearly"), amount: m.yearly },
      monthly: { code: planCode(m.base, "monthly"), amount: m.monthly },
      eligible,
      included,
    }
  })

export function GET() {
  return Response.json(
    {
      currency: "USD",
      record: [BUILDER_PLAN, ...RECORD_TIERS].map(toPlan),
      clearance: RECORD_PLUS_TIERS.map(toPlan),
      addons: [...tribunal(), ...modules()],
      usage: USAGE_TERMS,
      scheduleVersion: PRICING_SCHEDULE_VERSION,
    },
    { headers: { "Cache-Control": "public, max-age=300" } }
  )
}
