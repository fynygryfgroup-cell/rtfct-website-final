'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import {
  BillingCadence,
  CurrencyCode,
  PlanTierId,
  formatMoney,
  getTierById,
} from '@/lib/plans';

const CONNECT_ORDER_URL = 'https://connect.exfct.com/order';
const MAX_RETENTION_DAYS = 3650;
const RETENTION_PRESETS = [
  { days: 1095, label: '3 YEARS (1,095 DAYS)', note: 'Standard statutory WORM floor' },
  { days: 1460, label: '4 YEARS (1,460 DAYS)', note: 'Extended financial & legal window' },
  { days: 1825, label: '5 YEARS (1,825 DAYS)', note: 'SEC / FINRA / EU AI Act alignment' },
  { days: 2555, label: '7 YEARS (2,555 DAYS)', note: 'Long-horizon healthcare & public sector' },
];

const VALID_TIERS = new Set<PlanTierId>(['builder', 'emergent', 'practice', 'firm', 'enterprise', 'sovereign']);

function parseInitialState(searchParams: URLSearchParams) {
  const planParam = searchParams.get('plan');
  const m = /^(.+?)(-plus)?-(monthly|yearly)$/.exec(planParam ?? '');

  let tierId: PlanTierId = 'emergent';
  let clearance = false;
  let billing: BillingCadence = 'monthly';

  if (m && VALID_TIERS.has(m[1] as PlanTierId)) {
    tierId = m[1] as PlanTierId;
    clearance = Boolean(m[2]);
    billing = m[3] === 'yearly' ? 'annual' : 'monthly';
  } else {
    const legacyTier = searchParams.get('tier');
    const legacyBilling = searchParams.get('billing');
    if (legacyTier && VALID_TIERS.has(legacyTier as PlanTierId)) {
      tierId = legacyTier as PlanTierId;
    }
    if (legacyBilling === 'annual' || legacyBilling === 'yearly') {
      billing = 'annual';
    }
    if (searchParams.get('clearance') === '1') clearance = true;
  }

  const rawAddons = (searchParams.get('addons') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const addonSet = new Set(rawAddons);

  const tierSpec = getTierById(tierId);
  const minRetentionDays = tierSpec.defaultRetentionDays;
  const rawRetention = Number(searchParams.get('retention'));
  const retentionDays = tierSpec.wormLocked
    ? Number.isFinite(rawRetention) && rawRetention >= minRetentionDays
      ? Math.min(Math.floor(rawRetention), MAX_RETENTION_DAYS)
      : minRetentionDays
    : minRetentionDays;

  const currency = (searchParams.get('currency') as CurrencyCode) || 'USD';

  return {
    tierId,
    billing,
    currency,
    clearance,
    tribunalStd:
      addonSet.has('tribunal-std') ||
      addonSet.has('tribunal-deep') ||
      addonSet.has('tribunal') ||
      searchParams.get('tribunal1') === '1',
    forensic: addonSet.has('forensic') || searchParams.get('forensic') === '1',
    dedicatedInfra: addonSet.has('dedicated-infra') || searchParams.get('dedicated') === '1',
    internalBranding: addonSet.has('internal-branding') || searchParams.get('branding') === '1',
    retentionDays,
  };
}

function CapabilitiesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initial = parseInitialState(searchParams);

  const tier = getTierById(initial.tierId);
  const [billing, setBilling] = useState<BillingCadence>(initial.billing);
  const [currency] = useState<CurrencyCode>(initial.currency);
  const [clearance, setClearance] = useState(initial.clearance && tier.clearanceMonthlyUsd !== null);
  const [tribunalStd, setTribunalStd] = useState(initial.tribunalStd);
  const [forensic, setForensic] = useState(initial.forensic);
  const [dedicatedInfra, setDedicatedInfra] = useState(initial.dedicatedInfra);
  const [internalBranding, setInternalBranding] = useState(initial.internalBranding);
  const [retentionDays, setRetentionDays] = useState<number>(initial.retentionDays);
  const [retentionInput, setRetentionInput] = useState<string>(String(initial.retentionDays));
  const [signupModalOpen, setSignupModalOpen] = useState<null | 'TRIBUNAL — ENFORCE' | 'TRIBUNAL — ORCHESTRATE'>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', organization: '', notes: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const clearanceEligible = tier.clearanceMonthlyUsd !== null;
  const clearancePrice = tier.clearanceMonthlyUsd ?? 0;

  const tribunalIncluded = tier.id === 'sovereign';
  const tribunalEligible = tier.id === 'firm' || tier.id === 'enterprise';
  const tribunalPrice = tier.id === 'enterprise' ? 5000 : 3500;

  const forensicIncluded = tier.forensicMode === 'included';
  const forensicEligible = tier.forensicMode === 'addon';
  const forensicPrice = tier.forensicMonthlyUsd ?? 2000;

  const dedicatedIncluded = tier.dedicatedMode === 'included';
  const dedicatedEligible = tier.dedicatedMode === 'addon';
  const dedicatedPrice = tier.dedicatedMonthlyUsd ?? 4500;

  const brandingEligible = tier.brandingMode === 'addon';
  const brandingPrice = tier.brandingMonthlyUsd ?? 2000;

  const effectiveClearance = clearanceEligible && clearance;
  const tribunalSku = tier.id === 'enterprise' ? 'tribunal-deep' : 'tribunal-std';
  const selectedAddons: string[] = [];
  if (tribunalEligible && tribunalStd) selectedAddons.push(tribunalSku);
  if (forensicEligible && forensic) selectedAddons.push('forensic');
  if (dedicatedEligible && dedicatedInfra) selectedAddons.push('dedicated-infra');
  if (brandingEligible && internalBranding) selectedAddons.push('internal-branding');

  const interval = billing === 'annual' ? 'yearly' : 'monthly';
  const planParam = `${tier.id}${effectiveClearance ? '-plus' : ''}-${interval}`;

  const buildQueryString = () => {
    const params = new URLSearchParams();
    params.set('plan', planParam);
    if (selectedAddons.length > 0) {
      params.set('addons', selectedAddons.join(','));
    }
    if (tier.wormLocked && retentionDays > tier.defaultRetentionDays) {
      params.set('retention', String(Math.min(retentionDays, MAX_RETENTION_DAYS)));
    }
    return params.toString();
  };

  useEffect(() => {
    const query = buildQueryString();
    const nextUrl = `/plans/capabilities?${query}`;
    if (typeof window !== 'undefined' && `${window.location.pathname}${window.location.search}` !== nextUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  });

  const monthlyAddonsUsd =
    (effectiveClearance ? clearancePrice : 0) +
    (tribunalEligible && tribunalStd ? tribunalPrice : 0) +
    (forensicEligible && forensic ? forensicPrice : 0) +
    (dedicatedEligible && dedicatedInfra ? dedicatedPrice : 0) +
    (brandingEligible && internalBranding ? brandingPrice : 0);

  const totalMonthlyUsd = tier.monthlyUsd + monthlyAddonsUsd;

  const handleProceed = () => {
    const query = buildQueryString();
    window.location.href = `${CONNECT_ORDER_URL}?${query}`;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/webhook-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'capabilities-signup',
          capability: signupModalOpen,
          tier: tier.id,
          ...contactForm,
        }),
      });
    } catch {
      // Fall through to confirmation state
    }
    setContactSubmitted(true);
  };

  const plansBackHref = `/plans?${buildQueryString()}`;

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      <PageBanner
        size="sub"
        eyebrow="Options"
        title={`CONFIGURE ${tier.name}`}
        tagline="Select Clearance perimeter enforcement, runtime add-ons, and statutory WORM retention."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1A1A1A]">
          <span className="text-[10px] tracking-[0.22em] text-white/60 uppercase">
            FOUNDATION: {tier.name} ({billing === 'annual' ? 'ANNUAL' : 'MONTHLY'})
          </span>
          <Link
            href={plansBackHref}
            className="text-[10px] tracking-[0.2em] text-white/70 hover:text-[#C9A227] uppercase transition-colors"
          >
            ← CHANGE PLAN
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8 cols: Add-on Modules & Retention */}
          <div className="lg:col-span-8 space-y-6">
            {/* Primary Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* 1. CLEARANCE (-plus) */}
              <div
                onClick={() => clearanceEligible && setClearance(!clearance)}
                className={`min-h-[260px] flex flex-col justify-between text-center items-center pt-5 pb-6 px-6 border transition-colors ${
                  effectiveClearance
                    ? 'border-[#C9A227] bg-[#0A0A1A]'
                    : 'border-[#1A1A1A] bg-[#050505] hover:border-white/25'
                } ${clearanceEligible ? 'cursor-pointer' : 'opacity-60'}`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3rem] flex items-center justify-center">
                    <h2 className="text-lg md:text-xl font-light tracking-[0.18em] text-white uppercase leading-tight">
                      CLEARANCE (+)
                    </h2>
                  </div>
                  <div className="mt-3 mb-5 flex items-baseline justify-center">
                    <span className="text-3xl leading-none font-light text-white tracking-tight whitespace-nowrap">
                      {clearanceEligible ? `+${formatMoney(clearancePrice, currency, billing)}` : 'UNAVAILABLE'}
                    </span>
                    {clearanceEligible && (
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-light text-[#F0F0F0]/75 leading-snug max-w-[30ch]">
                    In-path perimeter gateway screening prompts and completions against Regulation Registry policies before delivery.
                  </p>
                </div>

                <div className="w-full mt-6 pt-3.5 border-t border-[#1A1A1A]">
                  {clearanceEligible ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setClearance(!clearance);
                      }}
                      className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        effectiveClearance
                          ? 'border-[#C9A227] bg-[#C9A227] text-white'
                          : 'border-white/30 text-white hover:border-[#C9A227] hover:text-[#C9A227]'
                      }`}
                    >
                      {effectiveClearance ? 'SELECTED' : 'ADD CLEARANCE'}
                    </button>
                  ) : (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-white/45 uppercase">
                      EMERGENT &amp; ABOVE
                    </span>
                  )}
                </div>
              </div>

              {/* 2. FORENSIC DISCOVERY (forensic) */}
              <div
                onClick={() => forensicEligible && setForensic(!forensic)}
                className={`min-h-[260px] flex flex-col justify-between text-center items-center pt-5 pb-6 px-6 border transition-colors ${
                  forensicIncluded || (forensicEligible && forensic)
                    ? 'border-[#C9A227] bg-[#0A0A1A]'
                    : 'border-[#1A1A1A] bg-[#050505] hover:border-white/25'
                } ${forensicEligible ? 'cursor-pointer' : ''}`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3rem] flex items-center justify-center">
                    <h2 className="text-lg md:text-xl font-light tracking-[0.18em] text-white uppercase leading-tight">
                      FORENSIC DISCOVERY
                    </h2>
                  </div>
                  <div className="mt-3 mb-5 flex items-baseline justify-center">
                    <span className="text-3xl leading-none font-light text-white tracking-tight whitespace-nowrap">
                      {forensicIncluded
                        ? 'INCLUDED'
                        : forensicEligible
                        ? `+${formatMoney(forensicPrice, currency, billing)}`
                        : 'FIRM+'}
                    </span>
                    {forensicEligible && (
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-light text-[#F0F0F0]/75 leading-snug max-w-[30ch]">
                    Incident reconstruction, chain-of-custody exports, and litigation discovery packets from VLT logs.
                  </p>
                </div>

                <div className="w-full mt-6 pt-3.5 border-t border-[#1A1A1A]">
                  {forensicIncluded ? (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-[#C9A227] uppercase">
                      INCLUDED IN {tier.name}
                    </span>
                  ) : forensicEligible ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setForensic(!forensic);
                      }}
                      className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        forensic
                          ? 'border-[#C9A227] bg-[#C9A227] text-white'
                          : 'border-white/30 text-white hover:border-[#C9A227] hover:text-[#C9A227]'
                      }`}
                    >
                      {forensic ? 'SELECTED' : 'ADD FORENSIC'}
                    </button>
                  ) : (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-white/45 uppercase">
                      FIRM &amp; ABOVE
                    </span>
                  )}
                </div>
              </div>

              {/* 3. DEDICATED INFRASTRUCTURE (dedicated-infra) */}
              <div
                onClick={() => dedicatedEligible && setDedicatedInfra(!dedicatedInfra)}
                className={`min-h-[260px] flex flex-col justify-between text-center items-center pt-5 pb-6 px-6 border transition-colors ${
                  dedicatedIncluded || (dedicatedEligible && dedicatedInfra)
                    ? 'border-[#C9A227] bg-[#0A0A1A]'
                    : 'border-[#1A1A1A] bg-[#050505] hover:border-white/25'
                } ${dedicatedEligible ? 'cursor-pointer' : ''}`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3rem] flex items-center justify-center">
                    <h2 className="text-lg md:text-xl font-light tracking-[0.18em] text-white uppercase leading-tight">
                      DEDICATED INFRA
                    </h2>
                  </div>
                  <div className="mt-3 mb-5 flex items-baseline justify-center">
                    <span className="text-3xl leading-none font-light text-white tracking-tight whitespace-nowrap">
                      {dedicatedIncluded
                        ? 'INCLUDED'
                        : dedicatedEligible
                        ? `+${formatMoney(dedicatedPrice, currency, billing)}`
                        : 'ENTERPRISE+'}
                    </span>
                    {dedicatedEligible && (
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-light text-[#F0F0F0]/75 leading-snug max-w-[30ch]">
                    Single-tenant isolated Record and VLT compute with zero shared customer infrastructure.
                  </p>
                </div>

                <div className="w-full mt-6 pt-3.5 border-t border-[#1A1A1A]">
                  {dedicatedIncluded ? (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-[#C9A227] uppercase">
                      INCLUDED IN {tier.name}
                    </span>
                  ) : dedicatedEligible ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDedicatedInfra(!dedicatedInfra);
                      }}
                      className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        dedicatedInfra
                          ? 'border-[#C9A227] bg-[#C9A227] text-white'
                          : 'border-white/30 text-white hover:border-[#C9A227] hover:text-[#C9A227]'
                      }`}
                    >
                      {dedicatedInfra ? 'SELECTED' : 'ADD DEDICATED INFRA'}
                    </button>
                  ) : (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-white/45 uppercase">
                      ENTERPRISE &amp; ABOVE
                    </span>
                  )}
                </div>
              </div>

              {/* 4. TRIBUNAL — OBSERVE (tribunal-std) */}
              <div
                onClick={() => tribunalEligible && setTribunalStd(!tribunalStd)}
                className={`min-h-[260px] flex flex-col justify-between text-center items-center pt-5 pb-6 px-6 border transition-colors ${
                  tribunalIncluded || (tribunalEligible && tribunalStd)
                    ? 'border-[#C9A227] bg-[#0A0A1A]'
                    : 'border-[#1A1A1A] bg-[#050505] hover:border-white/25'
                } ${tribunalEligible ? 'cursor-pointer' : ''}`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3rem] flex items-center justify-center">
                    <h2 className="text-lg md:text-xl font-light tracking-[0.18em] text-white uppercase leading-tight">
                      TRIBUNAL — OBSERVE
                    </h2>
                  </div>
                  <div className="mt-3 mb-5 flex items-baseline justify-center">
                    <span className="text-3xl leading-none font-light text-white tracking-tight whitespace-nowrap">
                      {tribunalIncluded
                        ? 'INCLUDED'
                        : tribunalEligible
                        ? `+${formatMoney(tribunalPrice, currency, billing)}`
                        : 'FIRM+'}
                    </span>
                    {tribunalEligible && (
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-light text-[#F0F0F0]/75 leading-snug max-w-[30ch]">
                    Embedded runtime guard logging autonomous agent loops, tool calls, and memory mutations.
                  </p>
                </div>

                <div className="w-full mt-6 pt-3.5 border-t border-[#1A1A1A]">
                  {tribunalIncluded ? (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-[#C9A227] uppercase">
                      INCLUDED IN {tier.name}
                    </span>
                  ) : tribunalEligible ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTribunalStd(!tribunalStd);
                      }}
                      className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        tribunalStd
                          ? 'border-[#C9A227] bg-[#C9A227] text-white'
                          : 'border-white/30 text-white hover:border-[#C9A227] hover:text-[#C9A227]'
                      }`}
                    >
                      {tribunalStd ? 'SELECTED' : 'ADD TRIBUNAL'}
                    </button>
                  ) : (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-white/45 uppercase">
                      FIRM &amp; ABOVE
                    </span>
                  )}
                </div>
              </div>

              {/* 5. CUSTOM INTERNAL BRANDING (internal-branding) */}
              <div
                onClick={() => brandingEligible && setInternalBranding(!internalBranding)}
                className={`min-h-[240px] flex flex-col justify-between text-center items-center pt-5 pb-6 px-6 border transition-colors ${
                  brandingEligible && internalBranding
                    ? 'border-[#C9A227] bg-[#0A0A1A]'
                    : 'border-[#1A1A1A] bg-[#050505] hover:border-white/25'
                } ${brandingEligible ? 'cursor-pointer' : 'opacity-60'}`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3rem] flex items-center justify-center">
                    <h2 className="text-lg md:text-xl font-light tracking-[0.18em] text-white uppercase leading-tight">
                      INTERNAL BRANDING
                    </h2>
                  </div>
                  <div className="mt-3 mb-5 flex items-baseline justify-center">
                    <span className="text-3xl leading-none font-light text-white tracking-tight whitespace-nowrap">
                      {brandingEligible ? `+${formatMoney(brandingPrice, currency, billing)}` : 'PRACTICE+'}
                    </span>
                    {brandingEligible && (
                      <span className="text-xs text-white/50 ml-1.5">
                        {billing === 'monthly' ? '/mo' : '/yr'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-light text-[#F0F0F0]/75 leading-snug max-w-[30ch]">
                    Your corporate domain and mark on internal EXFCT portals and Cryptographic Attestation Record exports.
                  </p>
                </div>

                <div className="w-full mt-6 pt-3.5 border-t border-[#1A1A1A]">
                  {brandingEligible ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setInternalBranding(!internalBranding);
                      }}
                      className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        internalBranding
                          ? 'border-[#C9A227] bg-[#C9A227] text-white'
                          : 'border-white/30 text-white hover:border-[#C9A227] hover:text-[#C9A227]'
                      }`}
                    >
                      {internalBranding ? 'SELECTED' : 'ADD BRANDING'}
                    </button>
                  ) : (
                    <span className="block py-2 text-[10px] tracking-[0.18em] text-white/45 uppercase">
                      PRACTICE &amp; ABOVE
                    </span>
                  )}
                </div>
              </div>

              {/* 6. TRIBUNAL ENFORCE / ORCHESTRATE BETA */}
              <div className="min-h-[240px] flex flex-col justify-between text-center items-center pt-5 pb-6 px-6 border border-[#1A1A1A] bg-[#050505] hover:border-white/25 transition-colors">
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3rem] flex items-center justify-center">
                    <h2 className="text-lg md:text-xl font-light tracking-[0.18em] text-white uppercase leading-tight">
                      TRIBUNAL ENFORCE
                    </h2>
                  </div>
                  <div className="mt-3 mb-5 flex items-baseline justify-center">
                    <span className="text-2xl leading-none font-light text-[#C9A227] tracking-[0.14em] uppercase whitespace-nowrap">
                      EARLY ACCESS
                    </span>
                  </div>
                  <p className="text-[13px] font-light text-[#F0F0F0]/75 leading-snug max-w-[30ch]">
                    Inline runtime halting and multi-agent orchestration approval gates (Enforce &amp; Orchestrate).
                  </p>
                </div>

                <div className="w-full mt-6 pt-3.5 border-t border-[#1A1A1A] grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setSignupModalOpen('TRIBUNAL — ENFORCE');
                    }}
                    className="py-2 px-2 border border-[#C9A227] text-[#C9A227] text-[10px] tracking-[0.16em] uppercase hover:bg-[#C9A227] hover:text-white transition-colors"
                  >
                    ENFORCE
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setSignupModalOpen('TRIBUNAL — ORCHESTRATE');
                    }}
                    className="py-2 px-2 border border-[#C9A227] text-[#C9A227] text-[10px] tracking-[0.16em] uppercase hover:bg-[#C9A227] hover:text-white transition-colors"
                  >
                    ORCHESTRATE
                  </button>
                </div>
              </div>
            </div>

            {/* RETENTION SELECTOR */}
            <div className="border border-[#1A1A1A] bg-[#0A0A1A] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1A1A] pb-3">
                <div>
                  <p className="text-[10px] tracking-[0.22em] text-[#C9A227] uppercase">
                    {tier.wormLocked ? 'STATUTORY WORM RETENTION' : 'ROLLING RETENTION'}
                  </p>
                  <p className="text-xs font-light text-[#F0F0F0]/70 mt-1">
                    {tier.wormLocked
                      ? `${tier.name} records default to ${tier.defaultRetentionDays.toLocaleString()} days WORM lock; extend up to ${MAX_RETENTION_DAYS.toLocaleString()} days for multi-year statutory windows.`
                      : `${tier.name} includes ${tier.retentionLabel}. Upgrade to Emergent or higher for statutory WORM-locked retention.`}
                  </p>
                </div>
                {tier.wormLocked && (
                  <div className="flex items-center gap-2">
                    <label htmlFor="retention-days-input" className="text-[10px] tracking-[0.16em] text-white/60 uppercase">
                      DAYS
                    </label>
                    <input
                      id="retention-days-input"
                      type="number"
                      min={tier.defaultRetentionDays}
                      max={MAX_RETENTION_DAYS}
                      value={retentionInput}
                      onChange={(e) => {
                        const nextStr = e.target.value;
                        setRetentionInput(nextStr);
                        const val = Math.floor(Number(nextStr));
                        if (Number.isFinite(val) && val >= tier.defaultRetentionDays && val <= MAX_RETENTION_DAYS) {
                          setRetentionDays(val);
                        }
                      }}
                      onBlur={() => {
                        const val = Math.floor(Number(retentionInput));
                        const clamped = Number.isFinite(val)
                          ? Math.min(Math.max(val, tier.defaultRetentionDays), MAX_RETENTION_DAYS)
                          : tier.defaultRetentionDays;
                        setRetentionDays(clamped);
                        setRetentionInput(String(clamped));
                      }}
                      className="w-24 bg-[#050505] border border-white/25 px-3 py-1.5 text-xs text-white text-right focus:outline-none focus:border-[#C9A227]"
                    />
                  </div>
                )}
              </div>

              {tier.wormLocked && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {RETENTION_PRESETS.filter((preset) => preset.days >= tier.defaultRetentionDays).map((preset) => {
                    const active = retentionDays === preset.days;
                    return (
                      <button
                        key={preset.days}
                        type="button"
                        onClick={() => {
                          setRetentionDays(preset.days);
                          setRetentionInput(String(preset.days));
                        }}
                        className={`p-3 border text-left transition-colors ${
                          active
                            ? 'border-[#C9A227] bg-[#C9A227]/10 text-white'
                            : 'border-[#1A1A1A] bg-[#050505] text-white/70 hover:border-white/30'
                        }`}
                      >
                        <span className="block text-[10px] tracking-[0.16em] uppercase text-white">
                          {preset.label}
                        </span>
                        <span className="block text-[11px] font-light text-white/55 mt-1">
                          {preset.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <p className="pt-2 text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Selections carry forward automatically to the Confirm Order stage.
            </p>
          </div>

          {/* RIGHT 4 cols: Sticky Summary Floater */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col justify-between space-y-4">
            <div className="border border-white/15 bg-[#0A0A1A] flex flex-col justify-between">
              <div className="pt-5 px-6 text-center flex flex-col items-center border-b border-[#1A1A1A]">
                <div className="min-h-[3rem] flex items-center justify-center">
                  <h2 className="text-xl md:text-[22px] font-light tracking-[0.18em] text-white uppercase leading-tight">
                    {tier.name}
                    {effectiveClearance ? ' +' : ''}
                  </h2>
                </div>
                <div className="mt-3 mb-5 flex items-baseline justify-center">
                  <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                    {formatMoney(totalMonthlyUsd, currency, billing)}
                  </span>
                  <span className="text-xs text-white/50 ml-1.5">
                    {billing === 'monthly' ? '/mo' : '/yr'}
                  </span>
                </div>
              </div>

              {/* Billing interval toggle */}
              <div className="grid grid-cols-2 w-full border-b border-white/20">
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`w-full py-2.5 px-3 text-[10px] tracking-[0.18em] uppercase transition-colors border-r border-white/20 ${
                    billing === 'monthly'
                      ? 'text-[#C9A227] bg-[#C9A227]/10'
                      : 'text-white/70 bg-transparent hover:text-white'
                  }`}
                >
                  MONTHLY
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  className={`w-full py-2.5 px-3 text-[10px] tracking-[0.18em] uppercase transition-colors ${
                    billing === 'annual'
                      ? 'text-[#C9A227] bg-[#C9A227]/10'
                      : 'text-white/70 bg-transparent hover:text-white'
                  }`}
                >
                  ANNUAL (-17%)
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="w-full pb-2.5 border-b border-[#1A1A1A]">
                  <p className="text-xs font-normal tracking-[0.22em] text-[#C9A227] uppercase">
                    CONFIGURATION SUMMARY
                  </p>
                </div>

                <ul className="space-y-2 text-xs font-light text-[#F0F0F0]/80 leading-relaxed">
                  <li>Base Record: {tier.requestsPerMo} req/mo · {tier.tokensPerMo} tokens</li>
                  <li>WORM Retention: {retentionDays.toLocaleString('en-US')} days</li>
                  <li>Clearance (+): {effectiveClearance ? 'Selected' : 'Not selected'}</li>
                  <li>Forensic Discovery: {forensicIncluded ? 'Included' : forensic && forensicEligible ? 'Selected' : 'Not selected'}</li>
                  <li>Dedicated Infra: {dedicatedIncluded ? 'Included' : dedicatedInfra && dedicatedEligible ? 'Selected' : 'Standard multi-tenant'}</li>
                  <li>Tribunal Observe: {tribunalIncluded ? 'Included' : tribunalStd && tribunalEligible ? 'Selected' : 'Not selected'}</li>
                  <li>Internal Branding: {internalBranding && brandingEligible ? 'Selected' : 'Not selected'}</li>
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3.5 px-4 border border-[#C9A227] bg-[#C9A227] text-white text-xs tracking-[0.22em] uppercase font-normal hover:bg-[#C9A227]/85 transition-colors"
            >
              PROCEED TO CONFIRM ORDER
            </button>
          </div>
        </div>
      </div>

      {/* Contact Modal for Tribunal Enforce / Orchestrate */}
      {signupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="w-full max-w-md border border-[#C9A227]/60 bg-[#0A0A1A] p-6 space-y-5">
            <div className="flex items-start justify-between border-b border-[#1A1A1A] pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#C9A227] uppercase">
                  CAPABILITY ACCESS SIGN UP
                </p>
                <h3 className="text-lg font-light tracking-[0.18em] text-white uppercase mt-1">
                  {signupModalOpen}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSignupModalOpen(null)}
                className="text-xs tracking-[0.2em] text-white/60 hover:text-white uppercase"
              >
                CLOSE
              </button>
            </div>

            {contactSubmitted ? (
              <div className="space-y-4 py-2">
                <p className="text-sm font-light text-[#F0F0F0]/85 leading-relaxed">
                  Contact information recorded for {signupModalOpen}. Our team will follow up directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSignupModalOpen(null)}
                  className="w-full py-2.5 px-4 bg-[#C9A227] text-white text-xs tracking-[0.2em] uppercase"
                >
                  DONE
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-[#050505] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C9A227]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    WORK EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-[#050505] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C9A227]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    ORGANIZATION
                  </label>
                  <input
                    type="text"
                    value={contactForm.organization}
                    onChange={(e) => setContactForm({ ...contactForm, organization: e.target.value })}
                    className="w-full bg-[#050505] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C9A227]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    NOTES
                  </label>
                  <textarea
                    rows={3}
                    value={contactForm.notes}
                    onChange={(e) => setContactForm({ ...contactForm, notes: e.target.value })}
                    className="w-full bg-[#050505] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C9A227]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#C9A227] text-white text-xs tracking-[0.22em] uppercase font-normal hover:bg-[#C9A227]/85 transition-colors"
                >
                  SUBMIT CONTACT INFO
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default function CapabilitiesPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <CapabilitiesContent />
    </Suspense>
  );
}
