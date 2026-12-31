/** @jest-environment node */
import { POST } from '@/app/api/commit/route'

const lead = { firstName: 'Ada', lastName: 'Lovelace', company: 'Acme', email: 'ada@acme.com' }

async function submit(body: Record<string, unknown>) {
  const fetchMock = jest.fn(async (_url: string, _init: RequestInit) => Response.json({ dealId: 'd1' }))
  global.fetch = fetchMock as unknown as typeof fetch
  const res = await POST(new Request('https://exfct.com/api/commit', { method: 'POST', body: JSON.stringify({ ...lead, ...body }) }))
  const call = fetchMock.mock.calls[0]
  return { status: res.status, sent: call ? JSON.parse(String(call[1].body)) : null }
}

describe('POST /api/commit', () => {
  beforeEach(() => {
    process.env.CONNECT_BEARER_TOKEN = 'test'
  })

  it('sends Clearance plans under the code Stripe and Connect use', async () => {
    const { status, sent } = await submit({ plan_code: 'firm-plus-yearly' })
    expect(status).toBe(200)
    expect(sent).toMatchObject({ planCode: 'firm-plus-yearly', amountCents: 16100000, addons: [] })
  })

  it('sends every selected add-on for billing', async () => {
    const { sent } = await submit({ plan_code: 'firm-monthly', tribunal: true, forensic: true, branding: true })
    expect(sent.addons).toEqual([
      { code: 'tribunal-std-monthly', amountCents: 350000 },
      { code: 'forensic-monthly', amountCents: 200000 },
      { code: 'internal-branding-monthly', amountCents: 200000 },
    ])
  })

  it('does not bill modules the tier includes', async () => {
    const { sent } = await submit({ plan_code: 'enterprise-monthly', forensic: true, dedicated: true })
    expect(sent.addons).toEqual([{ code: 'dedicated-infra-monthly', amountCents: 450000 }])
  })

  it('passes a promotion code to Connect, and omits an empty one', async () => {
    const withCode = await submit({ plan_code: 'firm-monthly', promoCode: ' LAUNCH10 ' })
    expect(withCode.sent.promotionCode).toBe('LAUNCH10')
    const blank = await submit({ plan_code: 'firm-monthly', promoCode: '  ' })
    expect(blank.sent).not.toHaveProperty('promotionCode')
  })

  it('refuses a module the tier cannot buy', async () => {
    const { status, sent } = await submit({ plan_code: 'emergent-monthly', forensic: true })
    expect(status).toBe(400)
    expect(sent).toBeNull()
  })
})
