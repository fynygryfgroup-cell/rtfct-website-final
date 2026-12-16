// Indicative local-currency estimates for USD prices. Contracts, invoices and
// payments stay in USD; these figures are for evaluation only.

export const FX_CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF', 'SGD'] as const
export type FxCurrency = (typeof FX_CURRENCIES)[number]
export type FxRates = Partial<Record<FxCurrency, number>>

export const USD_ONLY_DISCLAIMER =
  'All contracts, invoices, and payments are denominated and settled exclusively in United States Dollars (USD).'

const EURO_AREA = new Set(['AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK'])
const BY_COUNTRY: Readonly<Record<string, FxCurrency>> = {
  GB: 'GBP', CA: 'CAD', AU: 'AUD', JP: 'JPY', CH: 'CHF', LI: 'CHF', SG: 'SGD', US: 'USD',
}

/** Currency for an ISO country code (CF-IPCountry) or a locale such as `en-GB`. */
export function currencyFor(countryOrLocale: string | null | undefined): FxCurrency {
  if (!countryOrLocale) return 'USD'
  const region = (countryOrLocale.includes('-') ? countryOrLocale.split('-').pop() : countryOrLocale)?.toUpperCase() ?? ''
  if (EURO_AREA.has(region)) return 'EUR'
  return BY_COUNTRY[region] ?? 'USD'
}

/** Rounded estimate: nearest 1,000 for JPY, nearest 10 otherwise. Null when no rate. */
export function estimate(usd: number, currency: FxCurrency, rates: FxRates): number | null {
  if (currency === 'USD') return usd
  const rate = rates[currency]
  if (!rate) return null
  const step = currency === 'JPY' ? 1000 : 10
  return Math.round((usd * rate) / step) * step
}

export function formatMoney(amount: number, currency: FxCurrency): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}
