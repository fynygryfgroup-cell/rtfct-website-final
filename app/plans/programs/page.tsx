'use client';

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
