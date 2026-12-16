// EXFCT Founder's Pass: eligibility rules shared by the application form and its API route.

export const FUNDING_BANDS = ['$0 / Bootstrapped', '< $250k', '$250k – $1M', '> $1M'] as const
export const ARR_BANDS = ['< $250k', '$250k – $1M', '> $1M'] as const
export const FOUNDER_USE_CASES = ['Healthcare', 'Financial Services', 'Legal / Gov', 'HR / Employment', 'Other'] as const

export const MAX_COMPANY_AGE_MONTHS = 24

export type FounderEligibility = { ok: true } | { ok: false; reason: 'too_old' | 'over_funding' | 'over_revenue' | 'bad_date' }

/** Incorporated under 24 months ago, and funding and revenue each under $1M. */
export function founderEligibility(input: { incorporatedOn: string; funding: string; arr: string }, now = new Date()): FounderEligibility {
  const formed = new Date(`${input.incorporatedOn}T00:00:00Z`)
  if (Number.isNaN(formed.getTime()) || formed > now) return { ok: false, reason: 'bad_date' }
  const cutoff = new Date(now)
  cutoff.setUTCMonth(cutoff.getUTCMonth() - MAX_COMPANY_AGE_MONTHS)
  if (formed <= cutoff) return { ok: false, reason: 'too_old' }
  if (input.funding === '> $1M') return { ok: false, reason: 'over_funding' }
  if (input.arr === '> $1M') return { ok: false, reason: 'over_revenue' }
  return { ok: true }
}

export const GRANT_ADDENDUM = {
  title: 'EXFCT Founder’s Pass Grant Addendum',
  intro:
    'This Founder’s Pass Grant Addendum ("Addendum") supplements the EXFCT Master Services Agreement ("MSA") between CIVITAS GROUP LLC d/b/a EXFCT ("CIVITAS") and Applicant ("Startup").',
  clauses: [
    [
      'Eligibility',
      'Startup represents and warrants that as of the Effective Date: (a) it is an independent, unaffiliated legal entity formed less than twenty-four (24) months prior to application; and (b) its cumulative external equity/debt funding and trailing twelve-month gross revenue are each less than One Million U.S. Dollars ($1,000,000 USD).',
    ],
    [
      'Grant Scope & Allowances',
      'Upon approval, CIVITAS grants Startup a twelve (12) month non-transferable license to VLT and Record capped at 50,000 API requests per month, 100,000,000 tokens (~400 MB) per month, and a rolling thirty (30) day VLT retention window at $0.00 fee ("Grant Period"). Standard SLA uptime commitments do not apply during the Grant Period.',
    ],
    [
      'Automatic Graduation Triggers',
      'The Grant Period terminates immediately upon the earliest of: (a) expiration of twelve (12) months; (b) Startup closing cumulative funding or reaching annualized revenue of $1,000,000 USD or more; or (c) Startup exceeding monthly usage caps for two (2) consecutive calendar months. Upon any Graduation Trigger, Startup must transition to a standard paid Emergent ($2,400/mo or $24,000/yr) or higher Order Form (which upgrades VLT retention to the standard 1,095-day statutory floor) or export its data within thirty (30) days prior to sandbox deprovisioning.',
    ],
  ] as [string, string][],
}
