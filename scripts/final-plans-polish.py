from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# 1. Update app/plans/page.tsx: re-horizontalize price & declaratories, +2px copy under MONTHLY/ANNUAL
plans_path = ROOT / "app" / "plans" / "page.tsx"
plans_src = plans_path.read_text()

old_card_footer = """                    <div className="w-full pt-3.5 border-t border-white/10 flex items-center justify-between text-[11px] font-light text-white/60">
                      <span>{tier.requestsPerMo} req/mo</span>
                      <span className="text-white/85">{tier.tokensPerMo} tokens</span>
                    </div>"""

new_card_footer = """                    <div className="w-full pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] font-light text-white/60 whitespace-nowrap">
                      <span className="whitespace-nowrap">{tier.requestsPerMo} req/mo</span>
                      <span className="text-white/85 whitespace-nowrap">{tier.tokensPerMo} tokens</span>
                    </div>"""

if old_card_footer in plans_src:
    plans_src = plans_src.replace(old_card_footer, new_card_footer, 1)

old_price_span = """                      <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight">
                        {formatMoney(tier.monthlyUsd, currency, billing)}
                      </span>"""

new_price_span = """                      <span className="text-[34px] md:text-[36px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                        {formatMoney(tier.monthlyUsd, currency, billing)}
                      </span>"""

if old_price_span in plans_src:
    plans_src = plans_src.replace(old_price_span, new_price_span, 1)

old_if_you = """              <div className="space-y-3 text-xs font-light">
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
              </div>"""

new_if_you = """              <div className="space-y-3.5 font-light">
                <div className="p-4 border border-white/10 bg-black/40">
                  <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase mb-1.5">
                    IF YOU DO LESS THAN THIS
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed">{activeTier.lessThanRule}</p>
                </div>

                <div className="p-4 border border-white/10 bg-black/40">
                  <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase mb-1.5">
                    IF YOU DO MORE THAN THIS
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed">{activeTier.moreThanRule}</p>
                </div>
              </div>"""

if old_if_you in plans_src:
    plans_src = plans_src.replace(old_if_you, new_if_you, 1)

plans_path.write_text(plans_src)
print("[OK] Re-horizontalized /plans price/declaratories and increased copy under MONTHLY/ANNUAL by +2px")

# 2. Update app/plans/capabilities/page.tsx: clean 2x2 grid (Clearance, Tribunal - Observe, Tribunal - Enforce [SIGN UP], Tribunal - Orchestrate [SIGN UP]), contact popup, and remove MONTHLY CADENCE from right card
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

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
          {/* Left 8 Cols: 2x2 Capability Grid */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* 1. CLEARANCE */}
              <div
                className={`p-6 border flex flex-col justify-between space-y-6 transition-colors ${
                  clearance
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : 'border-white/15 bg-[#0b0a12]'
                }`}
              >
                <div className="space-y-3">
                  <h2 className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                    CLEARANCE
                  </h2>
                  <p className="text-2xl font-light text-white tracking-tight whitespace-nowrap">
                    +{formatMoney(clearancePrice, currency, billing)}
                    <span className="text-xs text-white/50 ml-1.5">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </p>
                  <p className="text-sm font-light text-white/75 leading-relaxed">
                    Inline perimeter screening for prompts and completions against policy packs prior to delivery.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setClearance(!clearance)}
                  className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    clearance
                      ? 'border-[#c8a04e] bg-[#c8a04e] text-white'
                      : 'border-white/30 text-white hover:border-[#c8a04e] hover:text-[#c8a04e]'
                  }`}
                >
                  {clearance ? 'SELECTED' : 'ADD CLEARANCE'}
                </button>
              </div>

              {/* 2. TRIBUNAL — OBSERVE */}
              <div
                className={`p-6 border flex flex-col justify-between space-y-6 transition-colors ${
                  tribunalObserve
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : 'border-white/15 bg-[#0b0a12]'
                }`}
              >
                <div className="space-y-3">
                  <h2 className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                    TRIBUNAL — OBSERVE
                  </h2>
                  <p className="text-2xl font-light text-white tracking-tight whitespace-nowrap">
                    +{formatMoney(observePrice, currency, billing)}
                    <span className="text-xs text-white/50 ml-1.5">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </p>
                  <p className="text-sm font-light text-white/75 leading-relaxed">
                    Asynchronous agent loop logging and causal verification across tool calls and memory mutations.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTribunalObserve(!tribunalObserve)}
                  className={`w-full py-2.5 px-4 border text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    tribunalObserve
                      ? 'border-[#c8a04e] bg-[#c8a04e] text-white'
                      : 'border-white/30 text-white hover:border-[#c8a04e] hover:text-[#c8a04e]'
                  }`}
                >
                  {tribunalObserve ? 'SELECTED' : 'ADD OBSERVE'}
                </button>
              </div>

              {/* 3. TRIBUNAL — ENFORCE */}
              <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h2 className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                    TRIBUNAL — ENFORCE
                  </h2>
                  <p className="text-2xl font-light text-[#c8a04e] tracking-tight uppercase">
                    SIGN UP
                  </p>
                  <p className="text-sm font-light text-white/75 leading-relaxed">
                    Inline runtime guard halting non-compliant tool calls and state changes before execution.
                  </p>
                </div>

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

              {/* 4. TRIBUNAL — ORCHESTRATE */}
              <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h2 className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                    TRIBUNAL — ORCHESTRATE
                  </h2>
                  <p className="text-2xl font-light text-[#c8a04e] tracking-tight uppercase">
                    SIGN UP
                  </p>
                  <p className="text-sm font-light text-white/75 leading-relaxed">
                    Multi-agent coordination guard with approval gates and dedicated low-latency execution pools.
                  </p>
                </div>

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

            <p className="pt-4 border-t border-white/10 text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>

          {/* Right 4 Cols: Sticky Summary Card (no extra MONTHLY CADENCE line) + White-on-Gold CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col justify-between space-y-5">
            <div className="border border-white/15 bg-[#0b0a12] p-6 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                  {tier.name}
                </h2>
                <div className="mt-3 flex items-baseline">
                  <span className="text-[34px] leading-none font-light text-white tracking-tight whitespace-nowrap">
                    {formatMoney(totalMonthlyUsd, currency, billing)}
                  </span>
                  <span className="text-xs text-white/50 ml-1.5">
                    {billing === 'monthly' ? '/mo' : '/yr'}
                  </span>
                </div>
              </div>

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
print("[OK] Updated app/plans/capabilities/page.tsx with 2x2 capability grid, SIGN UP popup modal, and clean summary card")

# 3. Update app/plans/programs/page.tsx: match upper T2 banner and clean descriptor cards
prog_path = ROOT / "app" / "plans" / "programs" / "page.tsx"

new_prog = """'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import { EARLY_STAGE_OPTIONS, EarlyStageCategory } from '@/lib/plans';

function ProgramsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tierId = searchParams.get('tier') || 'emergent';
  const track = searchParams.get('track');
  const isEarlyStageFlow = track !== 'channel' && (tierId === 'builder' || tierId === 'emergent');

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

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      {/* Identical Upper Banner matching /plans and /plans/capabilities */}
      <PageBanner
        size="sub"
        eyebrow="Programs"
        title="PROGRAMS & TRACKS"
        tagline="Small-shop program descriptors and partner track descriptors."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-12">
        {isEarlyStageFlow && (
          <section className="space-y-6 border-b border-white/15 pb-12">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">
                SMALL SHOP DESCRIPTORS
              </span>
              <Link
                href={`/plans/capabilities?${searchParams.toString()}`}
                className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
              >
                ← BACK TO CAPABILITIES
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EARLY_STAGE_OPTIONS.map((opt) => {
                const active = selectedCategory === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedCategory(active ? 'standard' : opt.id)}
                    className={`cursor-pointer p-6 border transition-colors flex flex-col justify-between ${
                      active
                        ? 'border-[#c8a04e] bg-[#0f0e1c]'
                        : 'border-white/15 bg-[#0b0a12] hover:border-white/30'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                          {opt.title}
                        </h2>
                        <span className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase">
                          {active ? 'SELECTED' : 'SELECT'}
                        </span>
                      </div>
                      <p className="text-sm font-light text-white/75 leading-relaxed">
                        {opt.criteria}
                      </p>
                      <p className="text-xs font-light text-white/65 pt-3 border-t border-white/10 leading-relaxed">
                        {opt.cooperativeNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-[#0b0a12] border border-white/15 p-6">
              <div className="md:col-span-8 space-y-2">
                <label className="block text-[10px] tracking-[0.2em] text-white/65 uppercase">
                  PROJECT NOTE (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value)}
                  placeholder="Optional project descriptor..."
                  className="w-full bg-black border border-white/20 px-3.5 py-3 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
                />
              </div>
              <div className="md:col-span-4">
                <button
                  type="button"
                  onClick={handleProceedToConnect}
                  className="w-full py-3 px-4 border border-[#c8a04e] bg-[#c8a04e] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
                >
                  {selectedCategory === 'standard'
                    ? 'PROCEED AT STANDARD RATE'
                    : 'ATTACH & CONFIRM'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Partner & Reseller Track Descriptors */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 01 · REFERRAL PARTNERS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  INTRODUCE & EARN
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  Enterprise buyer introductions at published retail rates with 15% first-year Annual Contract Value commission.
                </p>
              </div>
              <Link
                href="/contact?topic=referral-partner"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                APPLY FOR REFERRAL TRACK
              </Link>
            </div>

            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 02 · WHITE-LABEL RESELLERS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  MANAGED SUB-TENANT PORTAL
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  $25,000 USD/yr platform access commitment with custom CNAME, dedicated KMS root, and sub-tenant provisioning.
                </p>
              </div>
              <Link
                href="/contact?topic=whitelabel-reseller"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                REQUEST RESELLER SCHEDULE
              </Link>
            </div>

            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 03 · STRATEGIC BENEFACTORS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  FOUNDING & GLOBAL PARTNERS
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  $1.5M–$2.5M/yr prepaid wholesale drawdown commitments with dedicated Sovereign Node clusters and multi-region deployment.
                </p>
              </div>
              <Link
                href="/contact?topic=strategic-partner"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                REQUEST EXECUTIVE BRIEFING
              </Link>
            </div>
          </div>
        </section>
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
print("[OK] Updated app/plans/programs/page.tsx to match upper banner and descriptor card structure")