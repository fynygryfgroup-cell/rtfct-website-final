from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# 1. Align step label vertically inline with MENU in components/SubBar.tsx
subbar_path = ROOT / "components" / "SubBar.tsx"
subbar_src = subbar_path.read_text()

old_subbar_left = """        <div className="rft-subbar-left flex items-center">
          <button type="button" onClick={onConsoleOpen} className="rft-console-trigger" aria-label="Open menu">
            <span className="rft-console-hamburger" aria-hidden="true">☰</span>
            <span>MENU</span>
          </button>
          {pathname === '/plans' && (
            <span className="ml-4 text-[9px] font-light tracking-[0.22em] text-[#c8a04e] uppercase hidden sm:inline-block">
              STEP 01 OF 03 — BASE INFRASTRUCTURE & CAPACITY
            </span>
          )}
          {pathname === '/plans/capabilities' && (
            <span className="ml-4 text-[9px] font-light tracking-[0.22em] text-[#c8a04e] uppercase hidden sm:inline-block">
              STEP 02 OF 03 — RUNTIME ENFORCEMENT & EXPANSIONS
            </span>
          )}
        </div>"""

new_subbar_left = """        <div className="rft-subbar-left" style={{ display: 'flex', alignItems: 'center' }}>
          <button type="button" onClick={onConsoleOpen} className="rft-console-trigger" aria-label="Open menu">
            <span className="rft-console-hamburger" aria-hidden="true">☰</span>
            <span>MENU</span>
          </button>
          {pathname === '/plans' && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '100%',
                marginLeft: '16px',
                fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
                fontSize: '9px',
                fontWeight: 400,
                letterSpacing: '0.18em',
                color: '#C9A227',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
              className="hidden sm:inline-flex"
            >
              STEP 01 OF 03 — BASE INFRASTRUCTURE & CAPACITY
            </span>
          )}
          {pathname === '/plans/capabilities' && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '100%',
                marginLeft: '16px',
                fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
                fontSize: '9px',
                fontWeight: 400,
                letterSpacing: '0.18em',
                color: '#C9A227',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
              className="hidden sm:inline-flex"
            >
              STEP 02 OF 03 — RUNTIME ENFORCEMENT & EXPANSIONS
            </span>
          )}
        </div>"""

if old_subbar_left in subbar_src:
    subbar_path.write_text(subbar_src.replace(old_subbar_left, new_subbar_left, 1))
    print("[OK] Aligned step indicator vertically inline with MENU in components/SubBar.tsx")

# 2. Update app/plans/page.tsx
plans_path = ROOT / "app" / "plans" / "page.tsx"

new_plans = """'use client';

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
  const [billing, setBilling] = useState<BillingCadence>('monthly');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const activeTier = PLAN_TIERS.find((t) => t.id === inspectedTierId) || PLAN_TIERS[1];

  const handleContinue = (tierId: PlanTierId) => {
    const params = new URLSearchParams({
      tier: tierId,
      billing,
      currency,
    });
    router.push(`/plans/capabilities?${params.toString()}`);
  };

  return (
    <div className="w-full px-6 md:px-12 pt-16 pb-20 md:pt-24 md:pb-28">
      {/* /product/record-matched Hero Section */}
      <div className="max-w-5xl mx-auto text-center pt-6 pb-16 md:pt-10 md:pb-24">
        <p
          style={{
            fontFamily: 'var(--font-just-outline), var(--font-montserrat), sans-serif',
          }}
          className="text-xl md:text-3xl tracking-[0.28em] text-[#c8a04e] uppercase mb-5"
        >
          RECORD
        </p>
        <h1 className="text-3xl md:text-5xl font-thin tracking-[0.16em] text-white uppercase leading-tight">
          SELECT YOUR FOUNDATION
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-sm md:text-base font-light text-white/65 leading-relaxed">
          Choose your baseline metering and evidentiary retention envelope. Every tier can expand into
          real-time Clearance edge enforcement, Tribunal runtime guards, and Forensic discovery.
        </p>

        {/* Double hairline rule matching /product/record */}
        <div className="mt-14 md:mt-20 mx-auto max-w-4xl space-y-1">
          <div className="h-px w-full bg-white/15" />
          <div className="h-px w-full bg-white/10" />
        </div>
      </div>

      {/* Main Split Layout: Cards + Freestanding Copy on Left | Full-Height Floater + Gold Button on Right */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 items-stretch">
        {/* LEFT 65% (8 cols): 2x3 Tier Cards + All Freestanding Copy & Legalese */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
                  className={`cursor-pointer min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border transition-colors ${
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
                      <span className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                        {tier.name}
                      </span>
                    </div>

                    {/* Larger Price positioned lower below title */}
                    <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                      <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight">
                        {formatMoney(tier.monthlyUsd, currency, billing)}
                      </span>
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    </div>

                    {/* +2px descriptor aligned on one horizontal baseline */}
                    <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[26ch]">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="w-full mt-7 flex flex-col items-center">
                    {tier.isSelfServe && (
                      <div className="mb-3.5">
                        <span className="inline-block text-[9px] tracking-[0.18em] text-[#c8a04e] uppercase border border-[#c8a04e]/50 px-2.5 py-1">
                          SELF-SERVE
                        </span>
                      </div>
                    )}

                    <div className="w-full pt-3.5 border-t border-white/10 flex items-center justify-between text-[11px] font-light text-white/60">
                      <span>{tier.requestsPerMo} req/mo</span>
                      <span className="text-white/85">{tier.tokensPerMo} tokens</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* All Freestanding Copy, Links & Legalese Moved to Left Side Across 3 Columns */}
          <div className="pt-5 border-t border-white/10 space-y-4">
            <p className="text-xs font-light text-white/65 leading-relaxed">
              Next step: configure real-time <span className="text-white">Clearance</span> edge
              enforcement, <span className="text-white">Tribunal</span> agent runtime guards (including
              Tribunal 2 & 3 late-stage beta), and <span className="text-white">Forensic</span>{' '}
              discovery modules.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-[10px] tracking-[0.18em] text-white/55 uppercase">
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

            <p className="text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>
        </div>

        {/* RIGHT 35% (4 cols): Sticky Floater Lengthened to Match Top of Row 1 to Bottom of Row 2 */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col justify-between space-y-5">
          {/* Bordered Floater Box spanning full card-grid height */}
          <div className="flex-1 min-h-[590px] border border-white/15 bg-[#0b0a12] flex flex-col justify-between">
            {/* Upper Selection & Price Block */}
            <div className="p-6 pb-5">
              <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase mb-1">
                SELECTED FOUNDATION
              </p>
              <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                {activeTier.name}
              </h2>
              <div className="mt-2.5 flex items-baseline">
                <span className="text-[34px] leading-none font-light text-white tracking-tight">
                  {formatMoney(activeTier.monthlyUsd, currency, billing)}
                </span>
                <span className="text-xs text-white/50 ml-1.5">
                  {billing === 'monthly' ? '/mo' : '/yr'}
                </span>
              </div>
            </div>

            {/* Full-Width Dividing Band: MONTHLY | ANNUAL (-17%) Attached Edge-to-Edge */}
            <div className="grid grid-cols-2 w-full border-y border-white/25">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`w-full py-3 px-3 text-[11px] tracking-[0.18em] uppercase transition-colors border-r border-white/25 ${
                  billing === 'monthly'
                    ? 'outline outline-1 -outline-offset-1 outline-[#c8a04e] text-[#c8a04e] bg-[#c8a04e]/10'
                    : 'text-white bg-transparent hover:text-white/80'
                }`}
              >
                MONTHLY
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`w-full py-3 px-3 text-[11px] tracking-[0.18em] uppercase transition-colors ${
                  billing === 'annual'
                    ? 'outline outline-1 -outline-offset-1 outline-[#c8a04e] text-[#c8a04e] bg-[#c8a04e]/10'
                    : 'text-white bg-transparent hover:text-white/80'
                }`}
              >
                ANNUAL (-17%)
              </button>
            </div>

            {/* Lower Transactional Guidance & Prominent Tier Specifications */}
            <div className="p-6 pt-5 flex-1 flex flex-col justify-between space-y-5">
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

              <div className="pt-4 border-t border-white/15">
                <div className="w-full pb-3 mb-3.5 border-b border-white/10">
                  <p className="text-sm font-normal tracking-[0.22em] text-[#c8a04e] uppercase">
                    TIER SPECIFICATIONS
                  </p>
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
          </div>

          {/* Primary Gold CTA: White Copy on Yellow/Gold Background, No Arrow, No Copy Underneath */}
          <button
            type="button"
            onClick={() => handleContinue(selectedTierId)}
            className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
          >
            CAPABILITIES ADD-ONS
          </button>
        </div>
      </div>

      {/* Bottom Whisper Currency Selector */}
      <div className="max-w-7xl mx-auto mt-14 pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
        <span className="text-[9px] tracking-[0.22em] text-white/35 uppercase">
          DISPLAY CURRENCY
        </span>
        <div className="flex flex-wrap items-center gap-1">
          {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              className={`px-2 py-1 text-[9px] tracking-[0.18em] uppercase transition-colors ${
                currency === code
                  ? 'text-[#c8a04e] border-b border-[#c8a04e]'
                  : 'text-white/35 hover:text-white/70'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
"""

plans_path.write_text(new_plans)
print("[OK] Updated app/plans/page.tsx with /product/record outline eyebrow, working CAPABILITIES ADD-ONS button, tall floater, and bottom currency whisper")