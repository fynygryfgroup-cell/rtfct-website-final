import { founderEligibility } from '@/lib/founders-pass'

const now = new Date('2026-12-08T00:00:00Z')
const ok = { incorporatedOn: '2025-06-01', funding: '< $250k', arr: '< $250k' }

describe("Founder's Pass eligibility", () => {
  it('accepts a young, small startup', () => {
    expect(founderEligibility(ok, now)).toEqual({ ok: true })
  })

  it('refuses companies 24 months or older', () => {
    expect(founderEligibility({ ...ok, incorporatedOn: '2024-12-08' }, now)).toEqual({ ok: false, reason: 'too_old' })
  })

  it('refuses over $1M funding or revenue, and bad dates', () => {
    expect(founderEligibility({ ...ok, funding: '> $1M' }, now)).toMatchObject({ reason: 'over_funding' })
    expect(founderEligibility({ ...ok, arr: '> $1M' }, now)).toMatchObject({ reason: 'over_revenue' })
    expect(founderEligibility({ ...ok, incorporatedOn: '' }, now)).toMatchObject({ reason: 'bad_date' })
    expect(founderEligibility({ ...ok, incorporatedOn: '2027-01-01' }, now)).toMatchObject({ reason: 'bad_date' })
  })
})
