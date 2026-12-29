'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import {
  PLAN_TIERS,
  CURRENCY_RATES,
  BillingCadence,
  CurrencyCode,
  PlanTierId,
  formatMoney,
  getTierById,
} from '@/lib/plans';

const CONNECT_ORDER_URL = 'https://connect.exfct.com/order';
const VALID_TIERS = new Set<PlanTierId>(['builder', 'emergent', 'practice', 'firm', 'enterprise', 'sovereign']);
const MAX_RETENTION_DAYS = 3650;

function filterAddonsForTier(tierId: PlanTierId, rawAddons: string): string {
  if (!rawAddons) return '';
  const tier = getTierById(tierId);
  const eligible = new Set<string>();
  if (tier.id === 'firm') eligible.add('tribunal-std');
  if (tier.id === 'enterprise') eligible.add('tribunal-deep');
  if (tier.forensicMode === 'addon') eligible.add('forensic');
  if (tier.dedicatedMode === 'addon') eligible.add('dedicated-infra');
  if (tier.brandingMode === 'addon') eligible.add('internal-branding');
  return rawAddons
    .split(',')
    .map((s) => {
      const trimmed = s.trim();
      if (trimmed === 'tribunal-std' && tier.id === 'enterprise') return 'tribunal-deep';
      if (trimmed === 'tribunal-deep' && tier.id === 'firm') return 'tribunal-std';
      return trimmed;
    })
    .filter((s) => eligible.has(s))
    .join(',');
}

function filterRetentionForTier(tierId: PlanTierId, rawRetention: string): string {
  if (!rawRetention) return '';
  const tier = getTierById(tierId);
  if (!tier.wormLocked) return '';
  const days = Math.floor(Number(rawRetention));
  if (!Number.isFinite(days) || days <= tier.defaultRetentionDays) return '';
  return String(Math.min(days, MAX_RETENTION_DAYS));
}

function parsePlanParam(
  planParam: string | null,
  legacyTier: string | null,
  legacyBilling: string | null
): { tier: PlanTierId; clearance: boolean; billing: BillingCadence } {
  const m = /^(.+?)(-plus)?-(monthly|yearly)$/.exec(planParam ?? '');
  if (m && VALID_TIERS.has(m[1] as PlanTierId)) {
    return {
      tier: m[1] as PlanTierId,
      clearance: Boolean(m[2]),
      billing: m[3] === 'yearly' ? 'annual' : 'monthly',
    };
  }
  const tier = VALID_TIERS.has(legacyTier as PlanTierId) ? (legacyTier as PlanTierId) : 'emergent';
  const billing: BillingCadence = legacyBilling === 'annual' || legacyBilling === 'yearly' ? 'annual' : 'monthly';
  return { tier, clearance: false, billing };
}

function buildOrderQuery(opts: {
  tier: PlanTierId;
  clearance: boolean;
  billing: BillingCadence;
  addons: string;
  retention: string;
}): string {
  const interval = opts.billing === 'annual' ? 'yearly' : 'monthly';
  const plan = `${opts.tier}${opts.clearance ? '-plus' : ''}-${interval}`;
  const params = new URLSearchParams();
  params.set('plan', plan);
  const filteredAddons = filterAddonsForTier(opts.tier, opts.addons);
  if (filteredAddons) params.set('addons', filteredAddons);
  const filteredRetention = filterRetentionForTier(opts.tier, opts.retention);
  if (filteredRetention) params.set('retention', filteredRetention);
  return params.toString();
}

function PlansStepOneContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initial = parsePlanParam(
    searchParams.get('plan'),
    searchParams.get('tier'),
    searchParams.get('billing')
  );
  const preservedAddons = searchParams.get('addons') || '';
  const preservedRetention = searchParams.get('retention') || '';

  const [selectedTierId, setSelectedTierId] = useState<PlanTierId>(initial.tier);
  const [billing, setBilling] = useState<BillingCadence>(initial.billing);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const activeTier = PLAN_TIERS.find((t) => t.id === selectedTierId) || PLAN_TIERS[1];

  useEffect(() => {
    const query = buildOrderQuery({
      tier: selectedTierId,
      clearance: initial.clearance && selectedTierId !== 'builder',
      billing,
      addons: preservedAddons,
      retention: preservedRetention,
    });
    const nextUrl = `/plans?${query}`;
    if (typeof window !== 'undefined' && `${window.location.pathname}${window.location.search}` !== nextUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  }, [selectedTierId, billing, initial.clearance, preservedAddons, preservedRetention, router]);

  const handleConfigureOptions = (tierId: PlanTierId) => {
    const query = buildOrderQuery({
      tier: tierId,
      clearance: initial.clearance && tierId !== 'builder',
      billing,
      addons: preservedAddons,
      retention: preservedRetention,
    });
    router.push(`/plans/capabilities?${query}`);
  };

  const selectTier = (tierId: PlanTierId) => {
    const query = buildOrderQuery({
      tier: tierId,
      clearance: initial.clearance && tierId !== 'builder',
      billing,
      addons: preservedAddons,
      retention: preservedRetention,
    });
    window.location.href = `${CONNECT_ORDER_URL}?${query}`;
  };

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28">
      <PageBanner
        size="sub"
        eyebrow="Plans"
        title="SELECT YOUR FOUNDATION"
        tagline="Choose your baseline Cryptographic Attestation Record metering and statutory retention envelope."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-stretch">
        {/* LEFT 8 cols: 2x3 Tier Cards */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {PLAN_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`cursor-pointer min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border transition-colors ${
                    isSelected
                      ? 'border-[#C9A227] bg-[#0A0A1A]'
                      : 'border-[#1A1A1A] bg-[#050505]'
                  }`}
                >
                  <div className="w-full flex flex-col items-center">
                    <div className="min-h-[3.25rem] flex items-center justify-center">
                      <span className="text-xl md:text-[22px] font-light tracking-[0.18em] text-white uppercase leading-tight">
                        {tier.name}
                      </span>
                    </div>

                    <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                      <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                        {formatMoney(tier.monthlyUsd, currency, billing)}
                      </span>
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    </div>

                    <p className="text-[14px] font-light text-[#F0F0F0]/75 leading-snug min-h-[2.75rem] max-w-[26ch]">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="w-full mt-7 flex flex-col items-center">
                    {tier.isSelfServe && (
                      <div className="mb-3.5">
                        <span className="inline-block text-[9px] tracking-[0.18em] text-[#C9A227] uppercase border border-[#C9A227]/50 px-2.5 py-1">
                          SELF-SERVE
                        </span>
                      </div>
                    )}

                    <div className="w-full pt-3.5 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] font-light text-white/60">
                      <span className="whitespace-nowrap">{tier.requestsPerMo} req/mo</span>
                      <span className="text-white/85 whitespace-nowrap">{tier.tokensPerMo} tokens</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-5 border-t border-[#1A1A1A] space-y-4">
            <p className="text-xs font-light text-[#F0F0F0]/70 leading-relaxed">
              Next step: configure real-time <span className="text-white">Clearance</span> perimeter
              enforcement, <span className="text-white">Tribunal</span> agent runtime guards,{' '}
              <span className="text-white">Forensic</span> discovery,{' '}
              <span className="text-white">Dedicated Infrastructure</span>, and statutory retention.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-[10px] tracking-[0.18em] text-white/55 uppercase">
              <Link href="/early-access" className="hover:text-[#C9A227] transition-colors">
                10-DAY SANDBOX ($0)
              </Link>
              <Link
                href="/plans/programs?track=channel"
                className="hover:text-[#C9A227] transition-colors"
              >
                PARTNER &amp; RESELLER TRACKS →
              </Link>
            </div>

            <p className="text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>
        </div>

        {/* RIGHT 4 cols: Sticky Floater */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col justify-between space-y-4">
          <div className="flex-1 min-h-[560px] border border-white/15 bg-[#0A0A1A] flex flex-col justify-between">
            <div className="pt-5 px-6 text-center flex flex-col items-center">
              <div className="min-h-[3.25rem] flex items-center justify-center">
                <h2 className="text-xl md:text-[22px] font-light tracking-[0.18em] text-white uppercase leading-tight">
                  {activeTier.name}
                </h2>
              </div>
              <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                  {formatMoney(activeTier.monthlyUsd, currency, billing)}
                </span>
                <span className="text-xs text-white/50 ml-1.5">
                  {billing === 'monthly' ? '/mo' : '/yr'}
                </span>
              </div>
            </div>

            {/* MONTHLY | ANNUAL (-17%) */}
            <div className="grid grid-cols-2 w-full border-y border-white/25">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`w-full py-3 px-3 text-[11px] tracking-[0.18em] uppercase transition-colors border-r border-white/25 ${
                  billing === 'monthly'
                    ? 'outline outline-1 -outline-offset-1 outline-[#C9A227] text-[#C9A227] bg-[#C9A227]/10'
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
                    ? 'outline outline-1 -outline-offset-1 outline-[#C9A227] text-[#C9A227] bg-[#C9A227]/10'
                    : 'text-white bg-transparent hover:text-white/80'
                }`}
              >
                ANNUAL (-17%)
              </button>
            </div>

            <div className="p-6 pt-5 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3.5 font-light">
                <div className="p-4 border border-[#1A1A1A] bg-[#050505]/70">
                  <p className="text-[11px] tracking-[0.18em] text-[#C9A227] uppercase mb-1.5">
                    IF YOU DO LESS THAN THIS
                  </p>
                  <p className="text-sm text-[#F0F0F0]/80 leading-relaxed">{activeTier.lessThanRule}</p>
                </div>

                <div className="p-4 border border-[#1A1A1A] bg-[#050505]/70">
                  <p className="text-[11px] tracking-[0.18em] text-[#C9A227] uppercase mb-1.5">
                    IF YOU DO MORE THAN THIS
                  </p>
                  <p className="text-sm text-[#F0F0F0]/80 leading-relaxed">{activeTier.moreThanRule}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <div className="w-full pb-3 mb-3.5 border-b border-[#1A1A1A]">
                  <p className="text-sm font-normal tracking-[0.22em] text-[#C9A227] uppercase">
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

                  <dt className="text-white/55 font-light">Retention floor</dt>
                  <dd className="text-right text-white font-normal">{activeTier.retentionLabel}</dd>
                </dl>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleConfigureOptions(selectedTierId)}
            className="w-full py-3.5 px-4 border border-[#C9A227] bg-[#C9A227] text-white text-xs tracking-[0.22em] uppercase font-normal hover:bg-[#C9A227]/85 transition-colors"
          >
            CONFIGURE OPTIONS
          </button>

          <button
            type="button"
            onClick={() => selectTier(selectedTierId)}
            className="w-full py-3 px-4 border border-white/25 bg-transparent text-white text-[11px] tracking-[0.2em] uppercase font-normal hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
          >
            PROCEED TO CONFIRM ORDER
          </button>
        </div>
      </div>

      {/* Bottom Currency Selector */}
      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 mt-14 pt-4 border-t border-[#1A1A1A] flex flex-wrap items-center justify-end gap-3">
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
                  ? 'text-[#C9A227] border-b border-[#C9A227]'
                  : 'text-white/35 hover:text-white/70'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default function PlansStepOnePage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <PlansStepOneContent />
    </Suspense>
  );
}
