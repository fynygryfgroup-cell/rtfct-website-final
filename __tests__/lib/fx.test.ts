import { currencyFor, estimate, formatMoney } from '@/lib/fx'

describe('indicative currency estimates', () => {
  it('picks a currency from country or locale', () => {
    expect(currencyFor('DE')).toBe('EUR')
    expect(currencyFor('en-GB')).toBe('GBP')
    expect(currencyFor('ja-JP')).toBe('JPY')
    expect(currencyFor('BR')).toBe('USD')
    expect(currencyFor(null)).toBe('USD')
  })

  it('rounds to 10, or 1,000 for JPY, and needs a rate', () => {
    expect(estimate(9600, 'EUR', { EUR: 0.92039 })).toBe(8840)
    expect(estimate(2400, 'JPY', { JPY: 160.43 })).toBe(385000)
    expect(estimate(2400, 'GBP', {})).toBeNull()
    expect(estimate(2400, 'USD', {})).toBe(2400)
  })

  it('formats without decimals', () => {
    expect(formatMoney(8840, 'EUR')).toBe('€8,840')
  })
})
