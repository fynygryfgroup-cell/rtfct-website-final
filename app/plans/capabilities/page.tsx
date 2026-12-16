'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import {
  BillingCadence,
  CurrencyCode,
  getTierById,
  formatMoney,
} from '@/lib/plans';

function CapabilitiesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tierId = searchParams.get('tier') || 'emergent';
  const billing = (searchParams.get('billing') as BillingCadence) || 'monthly';
  const currency = (searchParams.get('currency') as CurrencyCode) || 'USD';

  const tier = getTierById(tierId);

  const [clearance, setClearance] = useState(false);
  const [tribunalObserve, setTribunalObserve] = useState(false);
  const [signupModalOpen, setSignupModalOpen] = useState<null | 'TRIBUNAL — ENFORCE' | 'TRIBUNAL — ORCHESTRATE'>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', organization: '', notes: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const clearancePrice = tier.clearanceMonthlyUsd ?? 2000;
  const observePrice = 3500;

  const monthlyAddonsUsd =
    (clearance ? clearancePrice : 0) +
    (tribunalObserve ? observePrice : 0);

  const totalMonthlyUsd = tier.monthlyUsd + monthlyAddonsUsd;

  const handleProceed = () => {
    const params = new URLSearchParams({
      tier: tier.id,
      billing,
      currency,
      clearance: clearance ? '1' : '0',
      tribunal1: tribunalObserve ? '1' : '0',
      from: 'guided',
    });

    params.set('stage', 'confirm');
    window.location.href = `https://connect.exfct.com?${params.toString()}`;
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

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      {/* Upper Banner matching /plans and /product/record */}
      <PageBanner
        size="sub"
        eyebrow="Capabilities"
        title={`CONFIGURE ${tier.name}`}
        tagline="Clearance perimeter gating and Tribunal runtime guard descriptors."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-8">
        {/* Back Link Row */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">
            FOUNDATION: {tier.name} ({currency})
          </span>
          <Link
            href="/plans"
            className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
          >
            ← CHANGE BASE TIER
          </Link>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: 2x2 Capability Grid matching exact Page 1 card hierarchy (button at bottom) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* 1. CLEARANCE */}
              <div
                onClick={() => setClearance(!clearance)}
                className={`cursor-pointer min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border transition-colors ${
                  clearance
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : 'border-white/10 bg-[#090909] hover:border-white/25'
                }`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3.25rem] flex items-center justify-center">
                    <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      CLEARANCE
                    </h2>
                  </div>
                  <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                    <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                      +{formatMoney(clearancePrice, currency, billing)}
                    </span>
                    <span className="text-xs text-white/50 ml-1.5">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </div>
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[30ch]">
                    Inline perimeter screening for prompts and completions against policy packs prior to delivery.
                  </p>
                </div>

                <div className="w-full mt-7 pt-3.5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setClearance(!clearance);
                    }}
                    className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                      clearance
                        ? 'border-[#c8a04e] bg-[#c8a04e] text-white'
                        : 'border-white/30 text-white hover:border-[#c8a04e] hover:text-[#c8a04e]'
                    }`}
                  >
                    {clearance ? 'SELECTED' : 'ADD CLEARANCE'}
                  </button>
                </div>
              </div>

              {/* 2. TRIBUNAL — OBSERVE */}
              <div
                onClick={() => setTribunalObserve(!tribunalObserve)}
                className={`cursor-pointer min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border transition-colors ${
                  tribunalObserve
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : 'border-white/10 bg-[#090909] hover:border-white/25'
                }`}
              >
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3.25rem] flex items-center justify-center">
                    <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      TRIBUNAL — OBSERVE
                    </h2>
                  </div>
                  <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                    <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                      +{formatMoney(observePrice, currency, billing)}
                    </span>
                    <span className="text-xs text-white/50 ml-1.5">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </div>
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[30ch]">
                    Asynchronous agent loop logging and causal verification across tool calls and memory mutations.
                  </p>
                </div>

                <div className="w-full mt-7 pt-3.5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setTribunalObserve(!tribunalObserve);
                    }}
                    className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                      tribunalObserve
                        ? 'border-[#c8a04e] bg-[#c8a04e] text-white'
                        : 'border-white/30 text-white hover:border-[#c8a04e] hover:text-[#c8a04e]'
                    }`}
                  >
                    {tribunalObserve ? 'SELECTED' : 'ADD OBSERVE'}
                  </button>
                </div>
              </div>

              {/* 3. TRIBUNAL — ENFORCE */}
              <div className="min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border border-white/10 bg-[#090909] hover:border-white/25 transition-colors">
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3.25rem] flex items-center justify-center">
                    <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      TRIBUNAL — ENFORCE
                    </h2>
                  </div>
                  <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                    <span className="text-[34px] md:text-[36px] leading-none font-light text-[#c8a04e] tracking-tight uppercase whitespace-nowrap">
                      SIGN UP
                    </span>
                  </div>
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[30ch]">
                    Inline runtime guard halting non-compliant tool calls and state changes before execution.
                  </p>
                </div>

                <div className="w-full mt-7 pt-3.5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setSignupModalOpen('TRIBUNAL — ENFORCE');
                    }}
                    className="w-full py-2.5 px-4 border border-[#c8a04e] text-[#c8a04e] text-[11px] tracking-[0.2em] uppercase hover:bg-[#c8a04e] hover:text-white transition-colors"
                  >
                    SIGN UP
                  </button>
                </div>
              </div>

              {/* 4. TRIBUNAL — ORCHESTRATE */}
              <div className="min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border border-white/10 bg-[#090909] hover:border-white/25 transition-colors">
                <div className="w-full flex flex-col items-center">
                  <div className="min-h-[3.25rem] flex items-center justify-center">
                    <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      TRIBUNAL — ORCHESTRATE
                    </h2>
                  </div>
                  <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                    <span className="text-[34px] md:text-[36px] leading-none font-light text-[#c8a04e] tracking-tight uppercase whitespace-nowrap">
                      SIGN UP
                    </span>
                  </div>
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[30ch]">
                    Multi-agent coordination guard with approval gates and dedicated low-latency execution pools.
                  </p>
                </div>

                <div className="w-full mt-7 pt-3.5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setSignupModalOpen('TRIBUNAL — ORCHESTRATE');
                    }}
                    className="w-full py-2.5 px-4 border border-[#c8a04e] text-[#c8a04e] text-[11px] tracking-[0.2em] uppercase hover:bg-[#c8a04e] hover:text-white transition-colors"
                  >
                    SIGN UP
                  </button>
                </div>
              </div>
            </div>

            <p className="pt-4 border-t border-white/10 text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>

          {/* Right 4 Cols: Sticky Summary Floater matching exact top hierarchy */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col justify-between space-y-5">
            <div className="border border-white/15 bg-[#0b0a12] flex flex-col justify-between">
              <div className="pt-5 px-6 text-center flex flex-col items-center border-b border-white/10">
                <div className="min-h-[3.25rem] flex items-center justify-center">
                  <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                    {tier.name}
                  </h2>
                </div>
                <div className="mt-3.5 mb-6 flex items-baseline justify-center">
                  <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                    {formatMoney(totalMonthlyUsd, currency, billing)}
                  </span>
                  <span className="text-xs text-white/50 ml-1.5">
                    {billing === 'monthly' ? '/mo' : '/yr'}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="w-full pb-2.5 border-b border-white/10">
                  <p className="text-sm font-normal tracking-[0.22em] text-[#c8a04e] uppercase">
                    CONFIGURATION SUMMARY
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm font-light text-white/75 leading-relaxed">
                  <li>• Base Record: {tier.requestsPerMo} req/mo · {tier.tokensPerMo} tokens</li>
                  <li>• Retention: {tier.retentionLabel}</li>
                  <li>• Clearance: {clearance ? 'Included' : 'Not selected'}</li>
                  <li>• Tribunal — Observe: {tribunalObserve ? 'Included' : 'Not selected'}</li>
                  <li>• Tribunal — Enforce & Orchestrate: Sign-up access</li>
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
            >
'PROCEED TO CONNECT ORDER'
            </button>
          </div>
        </div>
      </div>

      {/* Contact Info Popup Modal for SIGN UP */}
      {signupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="w-full max-w-md border border-[#c8a04e]/60 bg-[#0b0a12] p-6 space-y-5">
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase">
                  CAPABILITY ACCESS SIGN UP
                </p>
                <h3 className="text-lg font-thin tracking-[0.18em] text-white uppercase mt-1">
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
                <p className="text-sm font-light text-white/85 leading-relaxed">
                  Contact information recorded for {signupModalOpen}. Our team will follow up directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSignupModalOpen(null)}
                  className="w-full py-2.5 px-4 bg-[#c8a04e] text-white text-xs tracking-[0.2em] uppercase"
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
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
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
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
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
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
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
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#c8a04e] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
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
