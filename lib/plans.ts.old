// Canonical RTFCT plan data (spec §III / §XI). The frontend must reference
// these exact Lago plan codes when calling checkout / provisioning APIs.

export type BillingInterval = 'monthly' | 'yearly'

// localStorage keys (spec §XIII.7).
export const LS_SELECTED_PLAN = 'rtfct_selected_plan'
export const LS_BILLING_INTERVAL = 'rtfct_billing_interval'
export const LS_BILLING_PREFERENCE = 'rtfct_billing_preference'
export const LS_PARTNER_REF = 'rtfct_partner_ref'
/** Provisioned tenant ID, written by the portal once an operator is signed in. */
export const LS_TENANT_ID = 'rtfct_tenant_id'

export interface RecordTier {
  /** Base code without interval suffix, e.g. `practice` or `practice-plus`. */
  base: string
  name: string
  monthly: number
  yearly: number
  /** One-line description of who the tier is for. */
  fit: string
  /** Includes the Clearance enforcement layer (the "+" track). */
  interceptor: boolean
  /** Sizing guide for recommendations only — not a contractual limit. */
  suggestedSystems: number
  suggestedRecords: number
  /** Included usage per month (Pricing Schedule 2026.1); null on Sovereign means custom. */
  includedRequests: number | null
  includedTokens: number | null
  /** Record request overage, USD per 1,000 requests; null means custom. */
  overagePer1k: number | null
  highlighted?: boolean
}

/** Version of the published price list that every RTFCT agreement incorporates by reference. */
export const PRICING_SCHEDULE_VERSION = '2026.1'

/** Included usage and overage per tier base (Record and Clearance share them). */
const QUOTAS: Record<string, { requests: number | null; tokens: number | null; overagePer1k: number | null }> = {
  emergent: { requests: 250_000, tokens: 500_000_000, overagePer1k: 0.35 },
  practice: { requests: 1_000_000, tokens: 2_000_000_000, overagePer1k: 0.25 },
  firm: { requests: 3_500_000, tokens: 7_000_000_000, overagePer1k: 0.15 },
  enterprise: { requests: 10_000_000, tokens: 20_000_000_000, overagePer1k: 0.08 },
  sovereign: { requests: null, tokens: null, overagePer1k: null },
}

// Monthly billing is the yearly price divided by twelve, rounded to the dollar.
const tier = (
  base: string,
  name: string,
  yearly: number,
  fit: string,
  interceptor: boolean,
  suggestedSystems: number,
  suggestedRecords: number,
): RecordTier => {
  const q = QUOTAS[base.replace(/-plus$/, '')]
  return {
    base,
    name,
    yearly,
    monthly: Math.round(yearly / 12),
    fit,
    interceptor,
    suggestedSystems,
    suggestedRecords,
    includedRequests: q?.requests ?? null,
    includedTokens: q?.tokens ?? null,
    overagePer1k: q?.overagePer1k ?? null,
  }
}

// RECORD — every customer starts here. Core rtfct + VLT.
export const RECORD_TIERS: RecordTier[] = [
  tier('emergent', 'Emergent', 24000, 'Small organisations: a basic, tamper-evident audit trail.', false, 1, 250000),
  tier('practice', 'Practice', 48000, 'Growing organisations: full VLT access.', false, 3, 1000000),
  tier('firm', 'Firm', 96000, 'Mid-market: gap analysis for one regulation; forensic module available.', false, 5, 3500000),
  tier('enterprise', 'Enterprise', 180000, 'Enterprise security: custom rule corpus for one vertical; dedicated infrastructure option.', false, 10, 10000000),
  tier('sovereign', 'Sovereign', 250000, 'Maximum sovereignty: single-tenant isolation, air-gapped and on-premise options.', false, Infinity, Infinity),
]

// RECORD + CLEARANCE — the same tiers with inference-time enforcement added.
export const RECORD_PLUS_TIERS: RecordTier[] = [
  tier('emergent-plus', 'Emergent+', 44000, 'Entry enforcement: real-time checks for a small AI footprint.', true, 1, 250000),
  tier('practice-plus', 'Practice+', 83000, 'Full enforcement on your primary AI systems.', true, 3, 1000000),
  tier('firm-plus', 'Firm+', 161000, 'Mid-market enforcement with incident reconstruction; forensic module available.', true, 5, 3500000),
  tier('enterprise-plus', 'Enterprise+', 300000, 'Enterprise enforcement: custom rule corpus, priority enforcement, dedicated infrastructure.', true, 10, 10000000),
  tier('sovereign-plus', 'Sovereign+', 400000, 'Maximum sovereignty plus enforcement: air-gapped, on-premise enforcement engine.', true, Infinity, Infinity),
]

export const ALL_TIERS: RecordTier[] = [...RECORD_TIERS, ...RECORD_PLUS_TIERS]

export const planCode = (base: string, interval: BillingInterval) => `${base}-${interval}`

// Valid /commit plan codes (spec §II State Rules / §XIII.6).
export const VALID_COMMIT_CODES = new Set<string>(
  ALL_TIERS.flatMap((t) => [planCode(t.base, 'monthly'), planCode(t.base, 'yearly')])
)

export interface ResolvedPlan {
  code: string
  base: string
  name: string
  interval: BillingInterval
  amount: number
  fit: string
  interceptor: boolean
}

export function resolvePlan(code: string | null | undefined): ResolvedPlan | null {
  if (!code || !VALID_COMMIT_CODES.has(code)) return null
  const interval: BillingInterval = code.endsWith('-yearly') ? 'yearly' : 'monthly'
  const base = code.replace(/-(monthly|yearly)$/, '')
  const t = ALL_TIERS.find((x) => x.base === base)
  if (!t) return null
  return {
    code,
    base,
    name: t.name,
    interval,
    amount: interval === 'yearly' ? t.yearly : t.monthly,
    fit: t.fit,
    interceptor: t.interceptor,
  }
}

// Tribunal: the agent-runtime layer. Sold as an add-on on Firm and Enterprise
// plans (Record or Clearance), billed as its own Lago subscription
// (tribunal-monthly / tribunal-yearly), and included with Sovereign.
// Priced per month by tier (Firm / Enterprise); yearly is twelve months.
export const TRIBUNAL_ADDON: {
  base: 'tribunal'
  name: string
  fit: string
  monthlyByBase: Readonly<Record<string, number>>
  eligible: readonly string[]
  included: readonly string[]
} = {
  base: 'tribunal',
  name: 'Tribunal',
  fit: 'Governs what your AI agents do: every tool call, data access and autonomous action is sealed into Record with its full causal chain.',
  monthlyByBase: { firm: 3500, enterprise: 5000 },
  eligible: ['firm', 'firm-plus', 'enterprise', 'enterprise-plus'],
  included: ['sovereign', 'sovereign-plus'],
}

const tribunalMonthly = (base: string): number | null => TRIBUNAL_ADDON.monthlyByBase[base.replace(/-plus$/, '')] ?? null

/** Lowest TRIBUNAL price ("from"), for listings that are not tied to one tier. */
export function tribunalPrice(interval: BillingInterval): { code: string; amount: number } | null {
  const m = Math.min(...Object.values(TRIBUNAL_ADDON.monthlyByBase))
  if (!Number.isFinite(m)) return null
  return { code: planCode(TRIBUNAL_ADDON.base, interval), amount: interval === 'yearly' ? m * 12 : m }
}

/** The add-on price for this base plan, or null when it cannot be added to it. */
export function tribunalOffer(base: string, interval: BillingInterval): { code: string; amount: number } | null {
  const m = TRIBUNAL_ADDON.eligible.includes(base) ? tribunalMonthly(base) : null
  if (m === null) return null
  return { code: planCode(TRIBUNAL_ADDON.base, interval), amount: interval === 'yearly' ? m * 12 : m }
}

/** Yearly-priced modules; `included` tiers get them at no charge. Monthly is yearly / 12. */
export const MODULE_ADDONS = [
  {
    base: 'forensic',
    name: 'Forensic Module',
    fit: 'Incident reconstruction and chain-of-custody tooling.',
    yearly: 20000,
    eligible: ['firm', 'firm-plus'],
    included: ['enterprise', 'enterprise-plus', 'sovereign', 'sovereign-plus'],
  },
  {
    base: 'dedicated-infra',
    name: 'Dedicated Infrastructure',
    fit: 'Your Record service on infrastructure no other customer shares.',
    yearly: 45000,
    eligible: ['enterprise', 'enterprise-plus'],
    included: ['sovereign', 'sovereign-plus'],
  },
] as const

/** Usage-priced terms that apply to every tier. */
export const USAGE_TERMS = {
  tokenOveragePer1m: 0.02,
  retentionExtensionPer1mTokensPerYear: 0.005,
  annualBucketEligible: ['enterprise', 'enterprise-plus', 'sovereign', 'sovereign-plus'],
  warningPercent: 80,
  suspensionPercent: 150,
  suspensionGraceDays: 30,
} as const

export const tribunalIncluded = (base: string) => TRIBUNAL_ADDON.included.includes(base)

export const formatUSD = (n: number) => `$${n.toLocaleString('en-US')}`

// Yearly-vs-monthly discount math (spec §III pricing). The `yearly` figure is the
// discounted annual commitment; monthly billed 12× is the un-discounted baseline.
export interface YearlyDiscount {
  /** Effective per-month cost when billed yearly (yearly / 12). */
  monthlyEquivalent: number
  /** Total charged once per year. */
  yearlyTotal: number
  /** What 12 months at the monthly rate would cost (the baseline). */
  monthlyAnnualized: number
  /** Absolute dollars saved by choosing yearly over monthly. */
  savings: number
  /** Savings as a whole-number percentage of the monthly baseline. */
  savingsPct: number
}

export function yearlyDiscount(tier: { monthly: number; yearly: number }): YearlyDiscount {
  const monthlyAnnualized = tier.monthly * 12
  const savings = Math.max(0, monthlyAnnualized - tier.yearly)
  const savingsPct = monthlyAnnualized > 0 ? Math.round((savings / monthlyAnnualized) * 100) : 0
  return {
    monthlyEquivalent: Math.round(tier.yearly / 12),
    yearlyTotal: tier.yearly,
    monthlyAnnualized,
    savings,
    savingsPct,
  }
}
