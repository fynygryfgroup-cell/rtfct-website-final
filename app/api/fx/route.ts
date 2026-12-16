import { FX_CURRENCIES, type FxRates } from "@/lib/fx"

// ECB reference rates (via Frankfurter) for the indicative currency estimator on
// /plans, plus the visitor's country so the page can preselect a currency.
export const runtime = "edge"

const SOURCE = `https://api.frankfurter.dev/v1/latest?base=USD&symbols=${FX_CURRENCIES.filter((c) => c !== "USD").join(",")}`

export async function GET(request: Request) {
  const country = request.headers.get("cf-ipcountry")
  let rates: FxRates = {}
  let date: string | null = null
  try {
    const res = await fetch(SOURCE, { cf: { cacheTtl: 21600, cacheEverything: true } } as RequestInit)
    if (res.ok) {
      const body = (await res.json()) as { date?: string; rates?: Record<string, number> }
      date = body.date ?? null
      for (const c of FX_CURRENCIES) if (typeof body.rates?.[c] === "number") rates[c] = body.rates[c]
    }
  } catch {
    rates = {}
  }
  return Response.json(
    { base: "USD", date, rates, country },
    { headers: { "Cache-Control": "private, max-age=3600" } }
  )
}
