import {
  BUILDER_PLAN,
  MODULE_ADDONS,
  PRICING_SCHEDULE_VERSION,
  RECORD_PLUS_TIERS,
  RECORD_TIERS,
  SANDBOX_PLAN,
  moduleOffer,
  resolvePlan,
  tribunalIncluded,
  tribunalOffer,
} from '@/lib/plans'

describe('Pricing Schedule 2027.1', () => {
  it('is the published version', () => {
    expect(PRICING_SCHEDULE_VERSION).toBe('2027.1')
  })

  it('prices the five institutional tiers per month, annual at ten months', () => {
    expect(RECORD_TIERS.map((t) => [t.base, t.monthly, t.yearly])).toEqual([
      ['emergent', 2400, 24000],
      ['practice', 4800, 48000],
      ['firm', 9600, 96000],
      ['enterprise', 18000, 180000],
      ['sovereign', 25000, 250000],
    ])
  })

  it('prices each "+" plan as the tier plus Clearance (+)', () => {
    expect(RECORD_PLUS_TIERS.map((t) => [t.base, t.monthly, t.yearly])).toEqual([
      ['emergent-plus', 4400, 44000],
      ['practice-plus', 8300, 83000],
      ['firm-plus', 16100, 161000],
      ['enterprise-plus', 30000, 300000],
      ['sovereign-plus', 40000, 400000],
    ])
  })

  it('uses whole-dollar prices with no rounding artefacts', () => {
    for (const t of [...RECORD_TIERS, ...RECORD_PLUS_TIERS]) {
      expect(t.monthly % 100).toBe(0)
      expect(t.yearly).toBe(t.monthly * 10)
    }
  })

  it('leaves Sovereign usage custom rather than unlimited', () => {
    const s = RECORD_TIERS.find((t) => t.base === 'sovereign')!
    expect(s.includedRequests).toBeNull()
    expect(s.includedTokens).toBeNull()
    expect(s.includedRegistryChecks).toBeNull()
  })

  it('sells Tribunal Observe on Firm and Enforce on Enterprise, included on Sovereign', () => {
    expect(tribunalOffer('firm', 'monthly')).toEqual({ code: 'tribunal-std-monthly', amount: 3500 })
    expect(tribunalOffer('firm-plus', 'yearly')).toEqual({ code: 'tribunal-std-yearly', amount: 35000 })
    expect(tribunalOffer('enterprise', 'monthly')).toEqual({ code: 'tribunal-deep-monthly', amount: 5000 })
    expect(tribunalOffer('practice', 'monthly')).toBeNull()
    expect(tribunalOffer('sovereign', 'monthly')).toBeNull()
    expect(tribunalIncluded('sovereign-plus')).toBe(true)
  })

  it('prices modules per month with Internal Branding from Practice up', () => {
    const byBase = Object.fromEntries(MODULE_ADDONS.map((m) => [m.base, m]))
    expect([byBase.forensic.monthly, byBase.forensic.yearly]).toEqual([2000, 20000])
    expect([byBase['dedicated-infra'].monthly, byBase['dedicated-infra'].yearly]).toEqual([4500, 45000])
    expect([byBase['internal-branding'].monthly, byBase['internal-branding'].yearly]).toEqual([2000, 20000])
    expect(byBase['internal-branding'].eligible).toContain('practice')
    expect(byBase['internal-branding'].eligible).not.toContain('emergent')
  })

  it('defines Builder and the 10-day Sandbox', () => {
    expect([BUILDER_PLAN.monthly, BUILDER_PLAN.yearly]).toEqual([299, 2990])
    expect(SANDBOX_PLAN.hours).toBe(240)
    expect(SANDBOX_PLAN.amount).toBe(0)
  })

  it('resolves commit codes to the new amounts', () => {
    expect(resolvePlan('practice-monthly')?.amount).toBe(4800)
    expect(resolvePlan('firm-plus-yearly')?.amount).toBe(161000)
    expect(resolvePlan('builder-monthly')?.amount).toBe(299)
  })

  it('normalises older code spellings to the Stripe lookup key', () => {
    for (const code of ['firm-plus-yearly', 'firm_clearance-yearly', 'exfct_firm_clearance_yearly', 'exfct_firm-plus_yearly']) {
      expect(resolvePlan(code)?.code).toBe('firm-plus-yearly')
    }
  })

  it('bills modules only where they are sold and not already included', () => {
    expect(moduleOffer('forensic', 'firm-plus', 'yearly')).toEqual({ code: 'forensic-yearly', amount: 20000 })
    expect(moduleOffer('dedicated-infra', 'enterprise', 'monthly')).toEqual({ code: 'dedicated-infra-monthly', amount: 4500 })
    expect(moduleOffer('internal-branding', 'practice', 'monthly')).toEqual({ code: 'internal-branding-monthly', amount: 2000 })
    expect(moduleOffer('forensic', 'enterprise', 'monthly')).toBeNull()
    expect(moduleOffer('dedicated-infra', 'firm', 'monthly')).toBeNull()
  })
})
