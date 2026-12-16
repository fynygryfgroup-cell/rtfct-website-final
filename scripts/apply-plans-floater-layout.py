from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

plans_file = ROOT / "app" / "plans" / "page.tsx"

new_code = """'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  PLAN_TIERS,
  CURRENCY_RATES,
  BillingCadence,
  CurrencyCode,
  PlanTierId,
  formatMoney,
} from '@/lib/plans';

export default function PlansStepOnePage() {
  const router = useRouter();
  const [selectedTierId, setSelectedTierId] = useState<PlanTierId>('emergent');
  const [inspectedTierId, setInspectedTierId] = useState<PlanTierId>('emergent');
  const [billing, setBilling] = useState<BillingCadence | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [cadenceError, setCadenceError] = useState<boolean>(false);

  const activeBilling: BillingCadence = billing ?? 'monthly';
  const activeTier = PLAN_TIERS.find((t) => t.id === inspectedTierId) || PLAN_TIERS[1];

  const handleSelectBilling = (mode: BillingCadence) => {
    setBilling(mode);
    setCadenceError(false);
  };

  const handleContinue = (tierId: PlanTierId) => {
    if (!billing) {
      setCadenceError(true);
      return;
    }
    const params = new URLSearchParams({
      tier: tierId,
      billing,
      currency,
    });
    router.push(`/plans/capabilities?${params.toString()}`);
  };

  return (
    <div className="w-full px-6 md:px-12 pt-12 pb-16 md:pt-16 md:pb-24">
      {/* Generous Landing Entry Header */}
      <div className="max-w-7xl mx-auto pt-4 pb-12 md:pb-16 border-b border-white/10">
        <p className="text-[11px] tracking-[0.25em] text-[#c8a04e] uppercase mb-3">
          STEP 01 OF 03 — BASE INFRASTRUCTURE & CAPACITY
        </p>
        <h1 className="text-3xl md:text-5xl font-thin tracking-[0.16em] text-white uppercase leading-tight">
          SELECT YOUR RECORD FOUNDATION
        </h1>
        <p className="mt-4 max-w-2xl text-sm md:text-base font-light text-white/65 leading-relaxed">
          Choose your baseline metering and evidentiary retention envelope. Every tier can expand into
          real-time Clearance edge enforcement, Tribunal runtime guards, and Forensic discovery.
        </p>
      </div>

      {/* Split Bar: Currency Controls */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 py-6 border-b border-white/10">
        <span className="text-[11px] tracking-[0.22em] text-white/55 uppercase">
          FOUNDATION TIERS · SIX CAPACITY LEVELS
        </span>

        {/* Currency Selector */}
        <div className="flex flex-wrap border border-white/15">
          {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              className={`px-2.5 py-1.5 text-[10px] tracking-[0.15em] uppercase transition-colors ${
                currency === code
                  ? 'border border-[#c8a04e] text-[#c8a04e]'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout: Centered Card Matrix + Floating Spec Rail */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        {/* LEFT 65% (8 cols): Centered 2x3 Tier Card Matrix */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PLAN_TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            const isInspected = inspectedTierId === tier.id;

            return (
              <div
                key={tier.id}
                onMouseEnter={() => setInspectedTierId(tier.id)}
                onClick={() => {
                  setSelectedTierId(tier.id);
                  setInspectedTierId(tier.id);
                }}
                className={`cursor-pointer flex flex-col justify-between text-center items-center pt-4 pb-6 px-6 border transition-colors ${
                  isSelected
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : isInspected
                    ? 'border-white/35 bg-[#0c0b14]'
                    : 'border-white/10 bg-[#090909] hover:border-white/25'
                }`}
              >
                <div className="w-full flex flex-col items-center">
                  {/* Lifted Tier Name scaled to ENTERPRISE height ceiling */}
                  <div className="min-h-[3.25rem] flex items-center justify-center">
                    <span className="text-xl md:text-[21px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      {tier.name}
                    </span>
                  </div>

                  {/* Larger Price positioned lower below title */}
                  <div className="mt-3 mb-6 flex items-baseline justify-center">
                    <span className="text-[32px] md:text-[34px] leading-none font-light text-white tracking-tight">
                      {formatMoney(tier.monthlyUsd, currency, activeBilling)}
                    </span>
                    <span className="text-xs text-white/50 ml-1.5">
                      {activeBilling === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </div>

                  {/* +2px descriptor aligned on one horizontal baseline */}
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[26ch]">
                    {tier.tagline}
                  </p>
                </div>

                <div className="w-full mt-6 flex flex-col items-center">
                  {tier.isSelfServe && (
                    <div className="mb-3.5">
                      <span className="inline-block text-[9px] tracking-[0.18em] text-[#c8a04e] uppercase border border-[#c8a04e]/50 px-2.5 py-1">
                        SELF-SERVE
                      </span>
                    </div>
                  )}

                  <div className="w-full pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-light text-white/60">
                    <span>{tier.requestsPerMo} req/mo</span>
                    <span className="text-white/85">{tier.tokensPerMo} tokens</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT 35% (4 cols): Sticky Floater + Freestanding Next Step & Contract Note */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-6">
          {/* Bordered Floater Card */}
          <div className="border border-white/15 bg-[#0b0a12] p-6 space-y-6">
            {/* Primary Selection First, Price Directly Underneath */}
            <div className="border-b border-white/10 pb-5">
              <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase mb-1">
                SELECTED FOUNDATION
              </p>
              <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                {activeTier.name}
              </h2>
              <div className="mt-2.5 flex items-baseline">
                <span className="text-[32px] leading-none font-light text-white tracking-tight">
                  {formatMoney(activeTier.monthlyUsd, currency, activeBilling)}
                </span>
                <span className="text-xs text-white/50 ml-1.5">
                  {activeBilling === 'monthly' ? '/mo' : '/yr'}
                </span>
              </div>
            </div>

            {/* Required Full-Width MONTHLY | ANNUAL (-17%) Band */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase">
                <span className="text-white/60">BILLING CADENCE (REQUIRED)</span>
                {cadenceError && (
                  <span className="text-[#c8a04e]">SELECT MONTHLY OR ANNUAL</span>
                )}
              </div>
              <div className="grid grid-cols-2 w-full gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectBilling('monthly')}
                  className={`w-full py-2.5 px-3 border text-[11px] tracking-[0.18em] uppercase transition-colors ${
                    billing === 'monthly'
                      ? 'border-[#c8a04e] text-[#c8a04e] bg-[#c8a04e]/10'
                      : 'border-white text-white bg-transparent hover:border-white/75'
                  }`}
                >
                  MONTHLY
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBilling('annual')}
                  className={`w-full py-2.5 px-3 border text-[11px] tracking-[0.18em] uppercase transition-colors ${
                    billing === 'annual'
                      ? 'border-[#c8a04e] text-[#c8a04e] bg-[#c8a04e]/10'
                      : 'border-white text-white bg-transparent hover:border-white/75'
                  }`}
                >
                  ANNUAL (-17%)
                </button>
              </div>
            </div>

            {/* If You Do Less / More Than This */}
            <div className="space-y-3 text-xs font-light">
              <div className="p-3.5 border border-white/10 bg-black/40">
                <p className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase mb-1">
                  IF YOU DO LESS THAN THIS
                </p>
                <p className="text-white/75 leading-relaxed">{activeTier.lessThanRule}</p>
              </div>

              <div className="p-3.5 border border-white/10 bg-black/40">
                <p className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase mb-1">
                  IF YOU DO MORE THAN THIS
                </p>
                <p className="text-white/75 leading-relaxed">{activeTier.moreThanRule}</p>
              </div>
            </div>

            {/* Reframed Prominent Tier Specifications */}
            <div className="pt-2 border-t border-white/15">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] tracking-[0.22em] text-[#c8a04e] uppercase font-medium">
                  TIER SPECIFICATIONS
                </p>
                <span className="text-[10px] tracking-[0.16em] text-white/55 uppercase">
                  {activeTier.slaLevel}
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-y-3 gap-x-3 text-xs">
                <dt className="text-white/55 font-light">Requests / mo</dt>
                <dd className="text-right text-white font-normal">{activeTier.requestsPerMo}</dd>

                <dt className="text-white/55 font-light">Token volume / mo</dt>
                <dd className="text-right text-white font-normal">{activeTier.tokensPerMo}</dd>

                <dt className="text-white/55 font-light">Registry checks / mo</dt>
                <dd className="text-right text-white font-normal">{activeTier.registryChecksPerMo}</dd>

                <dt className="text-white/55 font-light">Evidentiary floor</dt>
                <dd className="text-right text-white font-normal">{activeTier.retentionLabel}</dd>
              </dl>
            </div>
          </div>

          {/* Freestanding Below-Floater Next Step, Gold Action & Contract Note */}
          <div className="space-y-4 px-1">
            <p className="text-xs font-light text-white/65 leading-relaxed">
              Next step: configure real-time <span className="text-white">Clearance</span> edge
              enforcement, <span className="text-white">Tribunal</span> agent runtime guards (including
              Tribunal 2 & 3 late-stage beta), and <span className="text-white">Forensic</span>{' '}
              discovery modules.
            </p>

            <button
              type="button"
              onClick={() => handleContinue(selectedTierId)}
              className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-[#090909] text-xs tracking-[0.22em] uppercase font-medium hover:bg-transparent hover:text-[#c8a04e] transition-colors"
            >
              CONTINUE TO CAPABILITIES · {selectedTierId.toUpperCase()} →
            </button>

            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-white/55 uppercase">
              <Link href="/early-access" className="hover:text-[#c8a04e] transition-colors">
                10-DAY SANDBOX ($0)
              </Link>
              <Link
                href="/plans/programs?track=channel"
                className="hover:text-[#c8a04e] transition-colors"
              >
                PARTNER & RESELLER TRACKS →
              </Link>
            </div>

            <p className="pt-3 border-t border-white/10 text-[10px] text-white/45 font-light leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
"""

plans_file.write_text(new_code)
print("[OK] Applied updated /plans layout, floater structure, required MONTHLY | ANNUAL (-17%) band, and freestanding next step")