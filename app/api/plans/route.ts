import {
  BUILDER_PLAN,
  MODULE_ADDONS,
  PRICING_SCHEDULE_VERSION,
  RECORD_PLUS_TIERS,
  RECORD_TIERS,
  TRIBUNAL_ADDON,
  USAGE_TERMS,
  planCode,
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
  const firmMonthly = TRIBUNAL_ADDON.monthlyByBase.firm
  const entMonthly = TRIBUNAL_ADDON.monthlyByBase.enterprise
  const out = []
  if (typeof firmMonthly === "number") {
    out.push({
      base: "tribunal-std",
      name: "Tribunal — Observe",
      fit: TRIBUNAL_ADDON.fit,
      yearly: { code: planCode("tribunal-std", "yearly"), amount: firmMonthly * 10 },
      monthly: { code: planCode("tribunal-std", "monthly"), amount: firmMonthly },
      eligible: expandWithPlus(["firm"]),
      included: [],
    })
  }
  if (typeof entMonthly === "number") {
    out.push({
      base: "tribunal-deep",
      name: "Tribunal — Enforce",
      fit: TRIBUNAL_ADDON.fit,
      yearly: { code: planCode("tribunal-deep", "yearly"), amount: entMonthly * 10 },
      monthly: { code: planCode("tribunal-deep", "monthly"), amount: entMonthly },
      eligible: expandWithPlus(["enterprise"]),
      included: expandWithPlus(TRIBUNAL_ADDON.included),
    })
  }
  return out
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
