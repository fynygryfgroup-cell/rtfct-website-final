from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# ---------------------------------------------------------------------------
# 1. Page 1 (app/plans/page.tsx): Match floater top vertical hierarchy to cards
# ---------------------------------------------------------------------------
plans_path = ROOT / "app" / "plans" / "page.tsx"
plans_src = plans_path.read_text()

old_floater_top = """            {/* Upper Tier Title & Price Block (aligned so MONTHLY band meets top of card row) */}
            <div className="min-h-[172px] px-6 pt-8 pb-6 flex flex-col justify-between">
              <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                {activeTier.name}
              </h2>
              <div className="mt-4 flex items-baseline">
                <span className="text-[34px] leading-none font-light text-white tracking-tight">
                  {formatMoney(activeTier.monthlyUsd, currency, billing)}
                </span>
                <span className="text-xs text-white/50 ml-1.5">
                  {billing === 'monthly' ? '/mo' : '/yr'}
                </span>
              </div>
            </div>"""

new_floater_top = """            {/* Upper Tier Title & Price Block matching exact vertical hierarchy of left cards */}
            <div className="pt-5 px-6 text-center flex flex-col items-center">
              <div className="min-h-[3.25rem] flex items-center justify-center">
                <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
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
            </div>"""

assert old_floater_top in plans_src, "Expected floater top block not found in app/plans/page.tsx"
plans_path.write_text(plans_src.replace(old_floater_top, new_floater_top, 1))
print("[OK] Aligned Page 1 floater vertical hierarchy with left cards")

# ---------------------------------------------------------------------------
# 2. Page 2 (app/plans/capabilities/page.tsx): Identical card hierarchy to Page 1
# ---------------------------------------------------------------------------
cap_path = ROOT / "app" / "plans" / "capabilities" / "page.tsx"

new_cap = """'use client';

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

    if (tier.id === 'builder' || tier.id === 'emergent') {
      router.push(`/plans/programs?${params.toString()}`);
    } else {
      router.push(`/commit?${params.toString()}`);
    }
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
              {tier.id === 'builder' || tier.id === 'emergent'
                ? 'CONTINUE TO PROGRAMS'
                : 'PROCEED TO CONNECT ORDER'}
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
"""

cap_path.write_text(new_cap)
print("[OK] Unified Page 2 (/plans/capabilities) card hierarchy with Page 1")

# ---------------------------------------------------------------------------
# 3. Page 3 (app/plans/programs/page.tsx): 3x1 cards (Solopreneur, Startup, Small Team) + right floater + surprises area
# ---------------------------------------------------------------------------
prog_path = ROOT / "app" / "plans" / "programs" / "page.tsx"

new_prog = """'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import {
  BillingCadence,
  CurrencyCode,
  EarlyStageCategory,
  getTierById,
  formatMoney,
} from '@/lib/plans';

interface CooperativeCardItem {
  id: EarlyStageCategory;
  title: string;
  descriptor: string;
}

const COOPERATIVE_CARDS: CooperativeCardItem[] = [
  {
    id: 'solopreneur',
    title: 'SOLOPRENEUR',
    descriptor: 'Independent practitioner, solo researcher, or single-founder build.',
  },
  {
    id: 'startup',
    title: 'STARTUP',
    descriptor: 'Incorporated under 24 months, under $1M in funding or revenue.',
  },
  {
    id: 'small_team',
    title: 'SMALL TEAM',
    descriptor: 'Compact team building verifiable AI workflows.',
  },
];

const COOPERATIVE_SURPRISES: string[] = [
  '25% off x product',
  '50% off x product',
  '1 year free x product',
  'Sponsored Tribunal 1 access for qualifying research',
  'Random cooperative lottery selection for 3 months x free',
];

function ProgramsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tierId = searchParams.get('tier') || 'emergent';
  const billing = (searchParams.get('billing') as BillingCadence) || 'monthly';
  const currency = (searchParams.get('currency') as CurrencyCode) || 'USD';
  const clearanceSelected = searchParams.get('clearance') === '1';
  const tribunalSelected = searchParams.get('tribunal1') === '1';

  const tier = getTierById(tierId);
  const totalMonthlyUsd =
    tier.monthlyUsd +
    (clearanceSelected && tier.clearanceMonthlyUsd ? tier.clearanceMonthlyUsd : 0) +
    (tribunalSelected ? 3500 : 0);

  const [selectedCategory, setSelectedCategory] = useState<EarlyStageCategory | 'standard'>('standard');
  const [projectNote, setProjectNote] = useState('');

  const handleProceedToConnect = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('from', 'guided');
    if (selectedCategory !== 'standard') {
      params.set('earlyStage', selectedCategory);
    }
    if (projectNote.trim()) {
      params.set('cooperativeNote', projectNote.trim().slice(0, 240));
    }
    router.push(`/commit?${params.toString()}`);
  };

  const selectedLabel =
    COOPERATIVE_CARDS.find((c) => c.id === selectedCategory)?.title || 'STANDARD RATE';

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      {/* Upper Banner matching /plans and /plans/capabilities */}
      <PageBanner
        size="sub"
        eyebrow="Programs"
        title="COOPERATIVE TRACK"
        tagline="Select an early-stage profile or proceed at standard schedule."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-8">
        {/* Back Link Row */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">
            FOUNDATION: {tier.name} ({currency})
          </span>
          <Link
            href={`/plans/capabilities?${searchParams.toString()}`}
            className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
          >
            ← BACK TO CAPABILITIES
          </Link>
        </div>

        {/* Main Split Grid: 3x1 Cards + Surprises Area on Left | Matching Floater on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: 3x1 Card Row + Cooperative Surprises Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {COOPERATIVE_CARDS.map((card) => {
                const isSelected = selectedCategory === card.id;
                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCategory(isSelected ? 'standard' : card.id)}
                    className={`cursor-pointer min-h-[285px] flex flex-col justify-between text-center items-center pt-5 pb-7 px-6 border transition-colors ${
                      isSelected
                        ? 'border-[#c8a04e] bg-[#0f0e1c]'
                        : 'border-white/10 bg-[#090909] hover:border-white/25'
                    }`}
                  >
                    <div className="w-full flex flex-col items-center">
                      {/* Title Slot */}
                      <div className="min-h-[3.25rem] flex items-center justify-center">
                        <h2 className="text-xl md:text-[22px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
                          {card.title}
                        </h2>
                      </div>

                      {/* Break Area where Price sits on Pages 1 & 2 */}
                      <div className="mt-3.5 mb-6 w-12 border-t border-[#c8a04e]/50" />

                      {/* Descriptor */}
                      <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem] max-w-[26ch]">
                        {card.descriptor}
                      </p>
                    </div>

                    {/* Bottom Button Slot matching Page 2 */}
                    <div className="w-full mt-7 pt-3.5 border-t border-white/10">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCategory(isSelected ? 'standard' : card.id);
                        }}
                        className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                          isSelected
                            ? 'border-[#c8a04e] bg-[#c8a04e] text-white'
                            : 'border-white/30 text-white hover:border-[#c8a04e] hover:text-[#c8a04e]'
                        }`}
                      >
                        {isSelected ? 'SELECTED' : 'SELECT'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Editable Cooperative Surprises Area */}
            <div className="p-6 border border-white/15 bg-[#0b0a12] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <p className="text-xs tracking-[0.22em] text-[#c8a04e] uppercase">
                  COOPERATIVE RELIEF & SURPRISE ALLOCATIONS
                </p>
                <span className="text-[11px] font-light text-white/60">
                  Note: “x” = our complete product list
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-light text-white/80">
                {COOPERATIVE_SURPRISES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#c8a04e]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-white/10">
                <label className="block text-[10px] tracking-[0.2em] text-white/60 uppercase mb-1.5">
                  PROJECT NOTE (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value)}
                  placeholder="Optional project descriptor..."
                  className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
                />
              </div>
            </div>

            <p className="pt-2 border-t border-white/10 text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>

          {/* Right 4 Cols: Matching Sticky Floater */}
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
                    PROGRAM SUMMARY
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm font-light text-white/75 leading-relaxed">
                  <li>• Foundation: {tier.name}</li>
                  <li>• Cooperative Track: {selectedLabel}</li>
                  <li>• Clearance: {clearanceSelected ? 'Included' : 'Not selected'}</li>
                  <li>• Tribunal — Observe: {tribunalSelected ? 'Included' : 'Not selected'}</li>
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceedToConnect}
              className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
            >
              PROCEED TO CONNECT ORDER
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProgramsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <ProgramsContent />
    </Suspense>
  );
}
"""

prog_path.write_text(new_prog)
print("[OK] Updated Page 3 (/plans/programs) with 3x1 cards (Solopreneur, Startup, Small Team), surprises list, and matching floater")

# ---------------------------------------------------------------------------
# 4. Public Partners Page (app/(marketing)/partners/page.tsx): Three partner tracks + contact popup
# ---------------------------------------------------------------------------
partners_path = ROOT / "app" / "(marketing)" / "partners" / "page.tsx"
if partners_path.exists():
    new_partners = """'use client';

import React, { useState } from 'react';
import { PageBanner } from '@/components/templates';

const PARTNER_TRACKS = [
  {
    eyebrow: 'TRACK 01 · REFERRAL PARTNERS',
    title: 'INTRODUCE & EARN',
    descriptor:
      'Introduce qualified enterprise buyers contracting directly with CIVITAS GROUP LLC at published retail rates and earn a 15% commission on collected first-year Annual Contract Value with zero platform commitment.',
    cta: 'APPLY FOR REFERRAL TRACK',
  },
  {
    eyebrow: 'TRACK 02 · WHITE-LABEL RESELLERS',
    title: 'MANAGED SUB-TENANT PORTAL',
    descriptor:
      'Consultancies, law firms, and MSPs committing $25,000 USD/yr in platform access unlock full white-label portal deployment (custom CNAME, dedicated KMS root, "Powered by EXFCT" attribution) and wholesale sub-tenant provisioning.',
    cta: 'REQUEST RESELLER SCHEDULE',
  },
  {
    eyebrow: 'TRACK 03 · STRATEGIC BENEFACTORS',
    title: 'FOUNDING & GLOBAL PARTNERS',
    descriptor:
      'Invitation-only prepaid wholesale drawdown commitments ($1.5M–$2.5M/yr) unlocking dedicated Sovereign Node clusters, wholesale Tribunal and Forensic resale rights, and multi-region deployment.',
    cta: 'REQUEST EXECUTIVE BRIEFING',
  },
];

export default function PartnersPage() {
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', organization: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/webhook-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'public-partners-page',
          track: activeTrack,
          ...formState,
        }),
      });
    } catch {
      // Confirm submission state even if webhook endpoint is offline
    }
    setSubmitted(true);
  };

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      <PageBanner
        size="sub"
        eyebrow="Partners"
        title="CHANNEL & ECOSYSTEM TRACKS"
        tagline="Structured referral, white-label reseller, and sovereign partner programs."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PARTNER_TRACKS.map((track) => (
            <div
              key={track.title}
              className="p-7 border border-white/15 bg-[#090909] flex flex-col justify-between space-y-8"
            >
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase">
                  {track.eyebrow}
                </p>
                <h2 className="text-xl font-thin tracking-[0.18em] text-white uppercase leading-snug">
                  {track.title}
                </h2>
                <p className="text-sm font-light text-white/75 leading-relaxed pt-2">
                  {track.descriptor}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setActiveTrack(track.title);
                }}
                className="w-full py-3 px-4 border border-[#c8a04e] text-[#c8a04e] text-[11px] tracking-[0.2em] uppercase hover:bg-[#c8a04e] hover:text-white transition-colors"
              >
                {track.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Capture Popup Modal */}
      {activeTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="w-full max-w-md border border-[#c8a04e]/60 bg-[#0b0a12] p-6 space-y-5">
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase">
                  PARTNER INQUIRY
                </p>
                <h3 className="text-lg font-thin tracking-[0.18em] text-white uppercase mt-1">
                  {activeTrack}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTrack(null)}
                className="text-xs tracking-[0.2em] text-white/60 hover:text-white uppercase"
              >
                CLOSE
              </button>
            </div>

            {submitted ? (
              <div className="space-y-4 py-2">
                <p className="text-sm font-light text-white/85 leading-relaxed">
                  Your details have been sent for {activeTrack}. We will reach out directly.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTrack(null)}
                  className="w-full py-2.5 px-4 bg-[#c8a04e] text-white text-xs tracking-[0.2em] uppercase"
                >
                  DONE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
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
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    ORGANIZATION
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.organization}
                    onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.18em] text-white/65 uppercase mb-1">
                    NOTES
                  </label>
                  <textarea
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c8a04e]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#c8a04e] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
                >
                  SEND INQUIRY
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
"""
    partners_path.write_text(new_partners)
    print("[OK] Moved partner tracks onto public /partners page with contact capture popup")