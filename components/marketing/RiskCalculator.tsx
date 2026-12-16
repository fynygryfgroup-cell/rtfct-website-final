"use client"

import { useState, useMemo } from "react"
import { RECORD_TIERS, planCode, type RecordTier } from "@/lib/plans"

function recommendPlan(records: number): RecordTier {
  return RECORD_TIERS.find((tier) => records <= tier.suggestedRecords) ?? RECORD_TIERS[RECORD_TIERS.length - 1]
}

const LOG_MIN = Math.log10(10000)
const LOG_MAX = Math.log10(10000000)

function sliderToRecords(value: number): number {
  const logValue = LOG_MIN + (value / 100) * (LOG_MAX - LOG_MIN)
  return Math.round(Math.pow(10, logValue))
}

function recordsToSlider(records: number): number {
  const logValue = Math.log10(records)
  return ((logValue - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100
}

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`
  return n.toString()
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

export default function RiskCalculator() {
  const [recordSlider, setRecordSlider] = useState(0)
  const [billingInterval, setBillingInterval] = useState<"monthly" | "yearly">("yearly")

  const records = useMemo(() => sliderToRecords(recordSlider), [recordSlider])
  const plan = useMemo(() => recommendPlan(records), [records])

  const result = useMemo(
    () => ({
      planName: plan.name,
      planCode: planCode(plan.base, billingInterval),
      recordMonthly: plan.monthly,
      recordYearly: plan.yearly,
      totalMonthly: plan.monthly,
      totalYearly: plan.yearly,
    }),
    [plan, billingInterval],
  )

  const savingsPercent = useMemo(() => {
    if (result.totalMonthly === 0) return 17
    return Math.round(((result.totalMonthly * 12 - result.totalYearly) / (result.totalMonthly * 12)) * 100)
  }, [result.totalMonthly, result.totalYearly])

  const isSovereign = plan.base === "sovereign"

  return (
    <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
      <div className="max-w-4xl mx-auto">
        <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
          CONFIGURATION TOOL
        </p>
        <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 text-center leading-tight">
          Risk / Pricing Calculator
        </h2>
        <p className="text-prague-bone/60 mb-16 max-w-2xl mx-auto text-center">
          Estimate your infrastructure commitment based on record volume and billing preference.
        </p>

        <div className="space-y-10">
          {/* Slider: Monthly Records */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase">
                Estimated Monthly Records
              </label>
              <span className="font-montserrat text-sm text-prague-gold tracking-wider">
                {formatNumber(records)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={recordSlider}
              onChange={(e) => setRecordSlider(Number(e.target.value))}
              className="w-full h-1 bg-prague-slate/30 appearance-none cursor-pointer accent-prague-gold [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-prague-gold [&::-webkit-slider-thumb]:rounded-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-prague-gold [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-none"
            />
            <div className="flex justify-between mt-1">
              <span className="font-montserrat text-[10px] text-prague-bone/30">10k</span>
              <span className="font-montserrat text-[10px] text-prague-bone/30">10M</span>
            </div>
          </div>

          {/* Select: Billing Interval */}
          <div>
            <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-3">
              Preferred Billing Interval
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setBillingInterval("monthly")}
                className={`flex-1 px-4 py-3 border font-montserrat text-sm tracking-wider uppercase transition-colors duration-200 ${billingInterval === "monthly"
                  ? "border-prague-gold text-prague-gold"
                  : "border-prague-slate/40 text-prague-bone/50 hover:border-prague-bone/40"
                  }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingInterval("yearly")}
                className={`flex-1 px-4 py-3 border font-montserrat text-sm tracking-wider uppercase transition-colors duration-200 ${billingInterval === "yearly"
                  ? "border-prague-gold text-prague-gold"
                  : "border-prague-slate/40 text-prague-bone/50 hover:border-prague-bone/40"
                  }`}
              >
                Yearly
                <span className="ml-2 text-xs text-prague-gold/70">Save {savingsPercent}%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="mt-12 border-2 border-prague-gold p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-montserrat text-xs text-prague-gold tracking-wider uppercase mb-1">
                RECOMMENDED PLAN
              </p>
              <p className="font-montserrat text-3xl font-light">{result.planName}</p>
            </div>
            <div className="text-right">
              <p className="font-montserrat text-[10px] text-prague-bone/30 tracking-wider uppercase">
                Lago Plan Code
              </p>
              <p className="font-montserrat text-sm text-prague-bone/40">{result.planCode}</p>
            </div>
          </div>

          <div className="border-t border-prague-slate/20 pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-montserrat text-[10px] text-prague-bone/40 tracking-wider uppercase mb-1">
                  RECORD Plan
                </p>
                <p className="font-montserrat text-sm text-prague-bone/60">
                  {billingInterval === "monthly"
                    ? `${formatCurrency(result.recordMonthly)}/mo`
                    : `${formatCurrency(result.recordYearly)}/yr`}
                </p>
              </div>
              <div>
                <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">
                  TOTAL
                </p>
                <p className="font-montserrat text-xl font-light text-prague-gold">
                  {billingInterval === "monthly"
                    ? `${formatCurrency(result.totalMonthly)}/mo`
                    : `${formatCurrency(result.totalYearly)}/yr`}
                </p>
              </div>
            </div>

            {billingInterval === "yearly" && result.totalMonthly > 0 && (
              <p className="font-montserrat text-xs text-prague-bone/40">
                {Math.round(((result.totalMonthly * 12 - result.totalYearly) / (result.totalMonthly * 12)) * 100)}% savings vs monthly billing. Estimated monthly equivalent: {formatCurrency(result.totalYearly / 12)}/mo
              </p>
            )}

            <div className="pt-4">
              {isSovereign ? (
                <a href="/contact" className="prague-btn w-full">
                  <span className="a-btn-line" />
                  CONTACT SALES
                </a>
              ) : (
                <a href="/vanguard" className="prague-btn w-full">
                  <span className="a-btn-line" />
                  DEPLOY THIS CONFIGURATION
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
