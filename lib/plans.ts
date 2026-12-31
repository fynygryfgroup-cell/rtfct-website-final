export type BillingCadence = 'monthly' | 'annual';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'JPY' | 'CHF' | 'SGD';
export type PlanTierId = 'builder' | 'emergent' | 'practice' | 'firm' | 'enterprise' | 'sovereign';

export interface PlanTierSpec {
  id: PlanTierId;
  name: string;
  tagline: string;
  monthlyUsd: number;
  annualUsd: number;
  isSelfServe: boolean;
  requestsPerMo: string;
  tokensPerMo: string;
  registryChecksPerMo: string;
  retentionLabel: string;
  defaultRetentionDays: number;
  wormLocked: boolean;
  vltLevel: string;
  slaLevel: string;
  lessThanRule: string;
  moreThanRule: string;
  clearanceMonthlyUsd: number | null;
  tribunalNote: string;
  forensicMode: 'unavailable' | 'addon' | 'included';
  forensicMonthlyUsd?: number;
  dedicatedMode: 'unavailable' | 'addon' | 'included';
  dedicatedMonthlyUsd?: number;
  brandingMode: 'unavailable' | 'addon' | 'included';
  brandingMonthlyUsd?: number;
}

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  CAD: { symbol: 'CA$', rate: 1.38 },
  AUD: { symbol: 'A$', rate: 1.54 },
  JPY: { symbol: '¥', rate: 153 },
  CHF: { symbol: 'CHF ', rate: 0.88 },
  SGD: { symbol: 'S$', rate: 1.34 },
};

export const PLAN_TIERS: PlanTierSpec[] = [
  {
    id: 'builder',
    name: 'BUILDER',
    tagline: 'Self-serve logging floor for early prototypes and internal sandboxes.',
    monthlyUsd: 299,
    annualUsd: 2990,
    isSelfServe: true,
    requestsPerMo: '50,000',
    tokensPerMo: '5M',
    registryChecksPerMo: '5,000 (US-Fed)',
    retentionLabel: '30-day rolling (no WORM)',
    defaultRetentionDays: 30,
    wormLocked: false,
    vltLevel: 'Logging only',
    slaLevel: 'Documentation support',
    lessThanRule: 'Under 50K requests/mo and testing without statutory WORM retention.',
    moreThanRule: 'Need immutable 1,095-day WORM storage or multi-jurisdiction checks → move to Emergent.',
    clearanceMonthlyUsd: null,
    tribunalNote: 'Unavailable',
    forensicMode: 'unavailable',
    dedicatedMode: 'unavailable',
    brandingMode: 'unavailable',
  },
  {
    id: 'emergent',
    name: 'EMERGENT',
    tagline: 'Small organisations establishing a tamper-evident audit trail.',
    monthlyUsd: 2400,
    annualUsd: 24000,
    isSelfServe: false,
    requestsPerMo: '250,000',
    tokensPerMo: '500M',
    registryChecksPerMo: '250,000',
    retentionLabel: '1,095-day WORM-locked',
    defaultRetentionDays: 1095,
    wormLocked: true,
    vltLevel: 'Basic tamper-evident VLT',
    slaLevel: 'Contractual SLA',
    lessThanRule: 'Under 250K inference events/mo across a focused internal AI workflow.',
    moreThanRule: 'Exceeding 250K requests/mo or 500M tokens/mo → step up to Practice.',
    clearanceMonthlyUsd: 2000,
    tribunalNote: 'Unavailable',
    forensicMode: 'unavailable',
    dedicatedMode: 'unavailable',
    brandingMode: 'unavailable',
  },
  {
    id: 'practice',
    name: 'PRACTICE',
    tagline: 'Growing organisations requiring full VLT evidentiary dossiers.',
    monthlyUsd: 4800,
    annualUsd: 48000,
    isSelfServe: false,
    requestsPerMo: '1,000,000',
    tokensPerMo: '2B',
    registryChecksPerMo: '1,000,000',
    retentionLabel: '1,095-day WORM-locked',
    defaultRetentionDays: 1095,
    wormLocked: true,
    vltLevel: 'Full VLT access',
    slaLevel: 'Contractual SLA',
    lessThanRule: 'Between 250K and 1M requests/mo with standard statutory packs.',
    moreThanRule: 'Need regulatory gap analysis or autonomous agent gating (Tribunal 1) → move to Firm.',
    clearanceMonthlyUsd: 3500,
    tribunalNote: 'Unavailable',
    forensicMode: 'unavailable',
    dedicatedMode: 'unavailable',
    brandingMode: 'addon',
    brandingMonthlyUsd: 2000,
  },
  {
    id: 'firm',
    name: 'FIRM',
    tagline: 'Mid-market compliance with regulatory gap analysis and Tribunal 1 access.',
    monthlyUsd: 9600,
    annualUsd: 96000,
    isSelfServe: false,
    requestsPerMo: '3,500,000',
    tokensPerMo: '7B',
    registryChecksPerMo: '3,500,000',
    retentionLabel: '1,095-day WORM-locked',
    defaultRetentionDays: 1095,
    wormLocked: true,
    vltLevel: 'Full VLT + 1 Reg Gap Analysis',
    slaLevel: 'Contractual SLA',
    lessThanRule: 'Under 3.5M requests/mo operating within a primary regulated vertical.',
    moreThanRule: 'Need custom vertical rule-corpuses or dedicated single-tenant nodes → move to Enterprise.',
    clearanceMonthlyUsd: 6500,
    tribunalNote: 'Tribunal 1 (Observe) add-on',
    forensicMode: 'addon',
    forensicMonthlyUsd: 2000,
    dedicatedMode: 'unavailable',
    brandingMode: 'addon',
    brandingMonthlyUsd: 2000,
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    tagline: 'Custom vertical rule-corpus, included Forensics, and dedicated node options.',
    monthlyUsd: 18000,
    annualUsd: 180000,
    isSelfServe: false,
    requestsPerMo: '10,000,000',
    tokensPerMo: '20B',
    registryChecksPerMo: '10,000,000',
    retentionLabel: '1,095-day WORM-locked',
    defaultRetentionDays: 1095,
    wormLocked: true,
    vltLevel: 'Full VLT + Custom Vertical Corpus',
    slaLevel: 'Contractual SLA',
    lessThanRule: 'Up to 10M requests/mo with single-vertical custom policy packs.',
    moreThanRule: 'Require air-gapped, on-premise, or multi-region sovereign pools → move to Sovereign.',
    clearanceMonthlyUsd: 12000,
    tribunalNote: 'Tribunal 2 (Enforce) Beta',
    forensicMode: 'included',
    dedicatedMode: 'addon',
    dedicatedMonthlyUsd: 4500,
    brandingMode: 'addon',
    brandingMonthlyUsd: 2000,
  },
  {
    id: 'sovereign',
    name: 'SOVEREIGN',
    tagline: 'Maximum isolation, dedicated pools, and included Tribunal 3 orchestration.',
    monthlyUsd: 25000,
    annualUsd: 250000,
    isSelfServe: false,
    requestsPerMo: 'Unlimited',
    tokensPerMo: 'Unlimited',
    registryChecksPerMo: 'Unlimited',
    retentionLabel: '1,095–1,460-day Sovereign WORM',
    defaultRetentionDays: 1460,
    wormLocked: true,
    vltLevel: 'Sovereign VLT + Full Corpus',
    slaLevel: 'Contractual SLA',
    lessThanRule: 'High-volume or sovereign mandates requiring dedicated pools.',
    moreThanRule: 'Custom multi-region sovereign architecture negotiated directly with CIVITAS GROUP LLC.',
    clearanceMonthlyUsd: 15000,
    tribunalNote: 'Tribunal 3 (Orchestrate) included',
    forensicMode: 'included',
    dedicatedMode: 'included',
    brandingMode: 'addon',
    brandingMonthlyUsd: 2000,
  },
];

export interface TribunalTierSpec {
  id: 'tribunal_1' | 'tribunal_2' | 'tribunal_3';
  code: string;
  name: string;
  status: 'ga' | 'beta_preorder';
  monthlyUsd: number;
  includedSteps: string;
  evalMode: string;
  overageRate: string;
  minTier: PlanTierId;
  summary: string;
  whenToUse: string;
}

export const TRIBUNAL_TIERS: TribunalTierSpec[] = [
  {
    id: 'tribunal_1',
    code: 'TRIBUNAL 1 — OBSERVE',
    name: 'Observe (GA)',
    status: 'ga',
    monthlyUsd: 3500,
    includedSteps: '5M executed steps / mo',
    evalMode: 'Deterministic async',
    overageRate: '$0.25 / 1,000 steps',
    minTier: 'firm',
    summary: 'Logs and verifies every autonomous tool call, database write, and memory mutation into the VLT causal chain without blocking execution.',
    whenToUse: 'Use when auditing agent tool loops before enabling hard pre-execution halts.',
  },
  {
    id: 'tribunal_2',
    code: 'TRIBUNAL 2 — ENFORCE',
    name: 'Enforce (Late-Stage Beta Pre-Order)',
    status: 'beta_preorder',
    monthlyUsd: 5000,
    includedSteps: '3M executed steps / mo',
    evalMode: 'Deterministic inline + up to 5% LLM judge',
    overageRate: '$0.70 / 1,000 steps',
    minTier: 'enterprise',
    summary: 'Inline runtime guard halting non-compliant tool calls and database mutations before execution, outside the model context window.',
    whenToUse: 'Express interest to join late-stage beta testing for production agents with write access.',
  },
  {
    id: 'tribunal_3',
    code: 'TRIBUNAL 3 — ORCHESTRATE',
    name: 'Orchestrate (Late-Stage Beta Pre-Order)',
    status: 'beta_preorder',
    monthlyUsd: 12000,
    includedSteps: '10M executed steps / mo (Included in Sovereign)',
    evalMode: 'Dedicated low-latency pool + human-in-the-loop gates',
    overageRate: '$0.70 / 1,000 steps',
    minTier: 'sovereign',
    summary: 'Multi-agent orchestration guard with pre-execution human approval gates and dedicated 15ms-class evaluation pools.',
    whenToUse: 'Express interest for high-consequence multi-agent workflows requiring human sign-off gates.',
  },
];

export type EarlyStageCategory = 'startup' | 'solopreneur' | 'small_team';

export interface EarlyStageOption {
  id: EarlyStageCategory;
  title: string;
  criteria: string;
  cooperativeNote: string;
}

export const EARLY_STAGE_OPTIONS: EarlyStageOption[] = [
  {
    id: 'startup',
    title: 'Startup?',
    criteria: 'Incorporated under 24 months, under $1M in funding or revenue.',
    cooperativeNote: 'Eligible for Founder’s Pass review, 10%–50% cooperative relief, or sponsored Tribunal 1 access for qualifying research.',
  },
  {
    id: 'solopreneur',
    title: 'Solopreneur?',
    criteria: 'Independent practitioner, solo researcher, or single-founder build.',
    cooperativeNote: 'Includes random cooperative lottery selection for 3 months free, or 10%–50% early-stage fee adjustment.',
  },
  {
    id: 'small_team',
    title: 'Small Team? (Max 5)',
    criteria: '5 or fewer total team members building verifiable AI workflows.',
    cooperativeNote: 'Eligible for cooperative fee relief (10%–50%) or a complimentary year of Tribunal 1 for qualifying frontier research.',
  },
];

export function formatMoney(usdAmount: number, currency: CurrencyCode, cadence: BillingCadence): string {
  const effectiveUsd = cadence === 'annual' ? usdAmount * 10 : usdAmount;
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = Math.round(effectiveUsd * rate);
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

export function getTierById(id: string | null | undefined): PlanTierSpec {
  return PLAN_TIERS.find((t) => t.id === id) || PLAN_TIERS[1];
}

// --- Legacy & Edge API Compatibility Exports (for app/api/plans/route.ts, app/api/commit/route.ts, app/founder-pass/page.tsx, components/marketing/*, lib/exposure.ts, Lago & Jest) ---

export const PRICING_SCHEDULE_VERSION = '2027.1';
export const LS_PARTNER_REF = 'exfct_partner_ref';

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export interface RecordTier {
  base: string;
  name: string;
  fit: string;
  clearance: boolean;
  yearly: number;
  monthly: number;
  includedRequests: number | null;
  includedTokens: number | null;
  includedRegistryChecks: number | null;
  overagePer1k: number | null;
  suggestedSystems: number;
  suggestedRecords: number;
}

export function planCode(base: string, interval: 'yearly' | 'monthly'): string {
  return `${base.toLowerCase()}-${interval}`;
}

export const SANDBOX_PLAN = {
  base: 'sandbox',
  name: '10-Day Isolated Sandbox',
  fit: 'Corporate email required, no credit card upfront, 240 hours.',
  hours: 240,
  amount: 0,
  yearly: 0,
  monthly: 0,
  includedRequests: 50000,
  includedTokens: 5000000,
  includedRegistryChecks: 10000,
};

export const BUILDER_PLAN: RecordTier = {
  base: 'builder',
  name: 'Builder',
  fit: 'Self-serve card checkout. Record logging only, 30-day rolling retention.',
  clearance: false,
  yearly: 2990,
  monthly: 299,
  includedRequests: 50000,
  includedTokens: 5000000,
  includedRegistryChecks: 5000,
  overagePer1k: 0,
  suggestedSystems: 1,
  suggestedRecords: 50000,
};

export const RECORD_TIERS: RecordTier[] = [
  {
    base: 'emergent',
    name: 'Emergent',
    fit: 'Small organisations: a basic, tamper-evident audit trail.',
    clearance: false,
    yearly: 24000,
    monthly: 2400,
    includedRequests: 250000,
    includedTokens: 500000000,
    includedRegistryChecks: 250000,
    overagePer1k: 0.35,
    suggestedSystems: 1,
    suggestedRecords: 250000,
  },
  {
    base: 'practice',
    name: 'Practice',
    fit: 'Growing organisations: full VLT access.',
    clearance: false,
    yearly: 48000,
    monthly: 4800,
    includedRequests: 1000000,
    includedTokens: 2000000000,
    includedRegistryChecks: 1000000,
    overagePer1k: 0.25,
    suggestedSystems: 2,
    suggestedRecords: 1000000,
  },
  {
    base: 'firm',
    name: 'Firm',
    fit: 'Mid-market: gap analysis for one regulation; forensic module available.',
    clearance: false,
    yearly: 96000,
    monthly: 9600,
    includedRequests: 3500000,
    includedTokens: 7000000000,
    includedRegistryChecks: 3500000,
    overagePer1k: 0.15,
    suggestedSystems: 5,
    suggestedRecords: 3500000,
  },
  {
    base: 'enterprise',
    name: 'Enterprise',
    fit: 'Enterprise security: custom rule corpus for one vertical; dedicated infrastructure option.',
    clearance: false,
    yearly: 180000,
    monthly: 18000,
    includedRequests: 10000000,
    includedTokens: 20000000000,
    includedRegistryChecks: 10000000,
    overagePer1k: 0.08,
    suggestedSystems: 15,
    suggestedRecords: 10000000,
  },
  {
    base: 'sovereign',
    name: 'Sovereign',
    fit: 'Maximum sovereignty: single-tenant isolation, air-gapped and on-premise options.',
    clearance: false,
    yearly: 250000,
    monthly: 25000,
    includedRequests: null,
    includedTokens: null,
    includedRegistryChecks: null,
    overagePer1k: null,
    suggestedSystems: 999,
    suggestedRecords: Number.MAX_SAFE_INTEGER,
  },
];

export const RECORD_PLUS_TIERS: RecordTier[] = [
  {
    base: 'emergent-plus',
    name: 'Emergent + Clearance',
    fit: 'Small organisations with real-time perimeter gateway enforcement.',
    clearance: true,
    yearly: 44000,
    monthly: 4400,
    includedRequests: 250000,
    includedTokens: 500000000,
    includedRegistryChecks: 250000,
    overagePer1k: 0.35,
    suggestedSystems: 1,
    suggestedRecords: 250000,
  },
  {
    base: 'practice-plus',
    name: 'Practice + Clearance',
    fit: 'Growing organisations with full VLT and inline Clearance enforcement.',
    clearance: true,
    yearly: 83000,
    monthly: 8300,
    includedRequests: 1000000,
    includedTokens: 2000000000,
    includedRegistryChecks: 1000000,
    overagePer1k: 0.25,
    suggestedSystems: 2,
    suggestedRecords: 1000000,
  },
  {
    base: 'firm-plus',
    name: 'Firm + Clearance',
    fit: 'Mid-market enforcement with gap analysis and forensic option.',
    clearance: true,
    yearly: 161000,
    monthly: 16100,
    includedRequests: 3500000,
    includedTokens: 7000000000,
    includedRegistryChecks: 3500000,
    overagePer1k: 0.15,
    suggestedSystems: 5,
    suggestedRecords: 3500000,
  },
  {
    base: 'enterprise-plus',
    name: 'Enterprise + Clearance',
    fit: 'Enterprise enforcement with custom rule corpus and dedicated infrastructure option.',
    clearance: true,
    yearly: 300000,
    monthly: 30000,
    includedRequests: 10000000,
    includedTokens: 20000000000,
    includedRegistryChecks: 10000000,
    overagePer1k: 0.08,
    suggestedSystems: 15,
    suggestedRecords: 10000000,
  },
  {
    base: 'sovereign-plus',
    name: 'Sovereign + Clearance',
    fit: 'Maximum sovereignty and real-time enforcement with Tribunal Orchestrate included.',
    clearance: true,
    yearly: 400000,
    monthly: 40000,
    includedRequests: null,
    includedTokens: null,
    includedRegistryChecks: null,
    overagePer1k: null,
    suggestedSystems: 999,
    suggestedRecords: Number.MAX_SAFE_INTEGER,
  },
];

export const ALL_TIERS: RecordTier[] = [
  BUILDER_PLAN,
  ...RECORD_TIERS,
  ...RECORD_PLUS_TIERS,
];

export const TRIBUNAL_ADDON = {
  base: 'tribunal',
  name: 'Tribunal',
  fit: 'Embedded runtime guard for autonomous agent loops.',
  monthlyByBase: {
    firm: 3500,
    enterprise: 5000,
    sovereign: 0,
  } as Record<string, number>,
  layerByBase: { firm: 'Observe', enterprise: 'Enforce', sovereign: 'Orchestrate' } as Record<string, string>,
  eligible: ['firm', 'enterprise', 'sovereign'],
  included: ['sovereign'],
};

export function tribunalIncluded(base: string): boolean {
  const normalizedBase = base.replace(/(_clearance|-plus)$/, '');
  return TRIBUNAL_ADDON.included.includes(normalizedBase);
}

export function tribunalPrice(interval: 'yearly' | 'monthly') {
  const multiplier = interval === 'yearly' ? 10 : 1;
  return {
    code: planCode('tribunal-std', interval),
    amount: 3500 * multiplier,
  };
}

export interface ResolvedPlan {
  code: string;
  base: string;
  name: string;
  amount: number;
  interval: 'yearly' | 'monthly';
  clearance: boolean;
}

export function resolvePlan(code: string): ResolvedPlan | null {
  const normalizedCode = code.replace(/^exfct_/, '').replace(/_(monthly|yearly)$/, '-$1').replace(/_clearance-(monthly|yearly)$/, '-plus-$1');
  for (const t of ALL_TIERS) {
    if (planCode(t.base, 'monthly') === normalizedCode) {
      return {
        code: normalizedCode,
        base: t.base,
        name: t.name,
        amount: t.monthly,
        interval: 'monthly',
        clearance: t.clearance,
      };
    }
    if (planCode(t.base, 'yearly') === normalizedCode) {
      return {
        code: normalizedCode,
        base: t.base,
        name: t.name,
        amount: t.yearly,
        interval: 'yearly',
        clearance: t.clearance,
      };
    }
  }
  return null;
}

export function tribunalOffer(
  base: string,
  interval: 'yearly' | 'monthly'
): { code: string; amount: number } | null {
  const normalizedBase = base.replace(/(_clearance|-plus)$/, '');
  const monthlyRate = TRIBUNAL_ADDON.monthlyByBase[normalizedBase];
  if (!monthlyRate) return null;
  const multiplier = interval === 'yearly' ? 10 : 1;
  const sku = normalizedBase === 'enterprise' ? 'tribunal-deep' : 'tribunal-std';
  return {
    code: planCode(sku, interval),
    amount: monthlyRate * multiplier,
  };
}

export const MODULE_ADDONS = [
  {
    base: 'forensic',
    name: 'Forensic Discovery Module',
    fit: 'Incident reconstruction and chain-of-custody tooling.',
    monthly: 2000,
    yearly: 20000,
    eligible: ['firm', 'enterprise', 'sovereign'],
    included: ['enterprise', 'sovereign'],
  },
  {
    base: 'dedicated-infra',
    name: 'Dedicated Single-Tenant Infrastructure',
    fit: 'Your Record service on infrastructure no other customer shares.',
    monthly: 4500,
    yearly: 45000,
    eligible: ['enterprise', 'sovereign'],
    included: ['sovereign'],
  },
  {
    base: 'internal-branding',
    name: 'Custom Internal Branding',
    fit: 'Your internal domain and logo on the EXFCT portal and exports. Not for resale.',
    monthly: 2000,
    yearly: 20000,
    eligible: ['practice', 'firm', 'enterprise', 'sovereign'],
    included: [],
  },
];

/** A separately billed module on this plan; null when it is included or not sold on the tier. */
export function moduleOffer(
  moduleBase: string,
  planBase: string,
  interval: 'yearly' | 'monthly'
): { code: string; amount: number } | null {
  const addon = MODULE_ADDONS.find((m) => m.base === moduleBase);
  if (!addon || !addon.eligible.includes(tierBase(planBase)) || moduleIncluded(moduleBase, planBase)) return null;
  return { code: planCode(addon.base, interval), amount: addon[interval] };
}

export function moduleIncluded(moduleBase: string, planBase: string): boolean {
  const included: string[] = MODULE_ADDONS.find((m) => m.base === moduleBase)?.included ?? [];
  return included.includes(tierBase(planBase));
}

const tierBase = (planBase: string) => planBase.replace(/-plus$/, '');

export const USAGE_TERMS = {
  tokenOveragePer1m: 0.02,
  activeStorageOveragePerGbMonth: 5,
  extendedRetentionPerMillionTokensYear: 0.005,
  postTerminationEscrowPerGbYear: 5,
  postTerminationEscrowMinYearly: 2500,
  alertThresholdPercent: 80,
  pauseThresholdPercent: 150,
  gracePeriodDays: 30,
  zeroDeletionPolicy: true,
  defaultRetentionDays: 1095,
  employmentRetentionDays: 1460,
  annualBucketEligible: ['enterprise', 'sovereign'],
};

export const CLEARANCE_ADDON = {
  base: 'clearance',
  name: 'Clearance',
  fit: 'Real-time perimeter gateway enforcement.',
  monthlyByBase: {
    emergent: 2000,
    practice: 3500,
    firm: 6500,
    enterprise: 12000,
    sovereign: 15000,
  } as Record<string, number>,
};

export function yearlyOf(monthly: number): number {
  return monthly * 10;
}