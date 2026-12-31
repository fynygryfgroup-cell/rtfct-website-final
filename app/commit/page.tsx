'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  BillingCadence,
  PlanTierId,
  PLAN_TIERS,
  getTierById,
  planCode,
} from '@/lib/plans';

const WORK_EMAIL_MESSAGE =
  'Please use a corporate domain email address (free consumer domains are not accepted).';

const ORDER_ERRORS: Record<string, string> = {
  work_email_required: WORK_EMAIL_MESSAGE,
  corporate_email_required: WORK_EMAIL_MESSAGE,
  promotion_code_invalid:
    'That code is not valid or has expired. Check it, or clear the field to order without it.',
};

function CommitOrderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isGuided = searchParams.get('from') === 'guided';
  const [tierId, setTierId] = useState<PlanTierId>(
    (searchParams.get('tier') as PlanTierId) || 'emergent'
  );
  const [billing, setBilling] = useState<BillingCadence>(
    (searchParams.get('billing') as BillingCadence) || 'monthly'
  );
  const [clearance, setClearance] = useState(searchParams.get('clearance') === '1');
  const [tribunal1, setTribunal1] = useState(searchParams.get('tribunal1') === '1');
  const tribunalBeta = searchParams.get('tribunalBeta') || 'none';
  const [forensic, setForensic] = useState(searchParams.get('forensic') === '1');
  const [dedicated, setDedicated] = useState(searchParams.get('dedicated') === '1');
  const [branding, setBranding] = useState(searchParams.get('branding') === '1');
  const earlyStage = searchParams.get('earlyStage');
  const cooperativeNote = searchParams.get('cooperativeNote');

  const [isEditingConfig, setIsEditingConfig] = useState(!isGuided);
  const [company, setCompany] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const tier = getTierById(tierId);

  const effectiveClearance = tier.clearanceMonthlyUsd !== null && clearance;
  const effectiveTribunal = tribunal1 && tier.id === 'firm';
  const effectiveForensic =
    tier.forensicMode === 'included' || (tier.forensicMode === 'addon' && forensic);
  const effectiveDedicated =
    tier.dedicatedMode === 'included' || (tier.dedicatedMode === 'addon' && dedicated);
  const effectiveBranding = tier.brandingMode === 'addon' && branding;

  const monthlyAddons =
    (effectiveClearance && tier.clearanceMonthlyUsd ? tier.clearanceMonthlyUsd : 0) +
    (effectiveTribunal ? 3500 : 0) +
    (tier.forensicMode === 'addon' && forensic && tier.forensicMonthlyUsd
      ? tier.forensicMonthlyUsd
      : 0) +
    (tier.dedicatedMode === 'addon' && dedicated && tier.dedicatedMonthlyUsd
      ? tier.dedicatedMonthlyUsd
      : 0) +
    (effectiveBranding && tier.brandingMonthlyUsd ? tier.brandingMonthlyUsd : 0);

  const monthlyTotal = tier.monthlyUsd + monthlyAddons;
  const billedTotal = billing === 'annual' ? monthlyTotal * 10 : monthlyTotal;

  const handleAssembleAgreement = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || firstName;
    const interval = billing === 'annual' ? 'yearly' : 'monthly';
    const baseKey = effectiveClearance ? `${tier.id}-plus` : tier.id;
    const resolvedCode = planCode(baseKey, interval);

    try {
      const response = await fetch('/api/commit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan_code: resolvedCode,
          firstName,
          lastName,
          company: company.trim(),
          email: email.trim(),
          tribunal: effectiveTribunal,
          tribunalBetaInterest: tribunalBeta !== 'none' ? tribunalBeta : undefined,
          forensic: effectiveForensic,
          dedicated: effectiveDedicated,
          branding: effectiveBranding,
          retentionDays: tier.defaultRetentionDays,
          promoCode: promoCode.trim() || undefined,
          earlyStageCategory: earlyStage || undefined,
          cooperativeNote: cooperativeNote || undefined,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        dealId?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data?.dealId) {
        setErrorMsg(
          (data?.error && ORDER_ERRORS[data.error]) ||
            data?.error ||
            'Unable to initiate onboarding packet. Please verify your details.'
        );
        setSubmitting(false);
        return;
      }

      router.push(`/commit/processing?deal=${encodeURIComponent(data.dealId)}`);
    } catch {
      setErrorMsg('Network error reaching EXFCT Connect. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-10 py-6 space-y-6 select-none">
      {/* Top Progress Rail */}
      <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] tracking-[0.22em] uppercase">
        <div className="flex items-center gap-4">
          <span className="text-[#c8a04e]">CONFIGURE</span>
          <span className="text-white/30">|</span>
          <span className="text-white/45">REVIEW</span>
          <span className="text-white/30">|</span>
          <span className="text-white/45">SIGN</span>
          <span className="text-white/30">|</span>
          <span className="text-white/45">PAY</span>
          <span className="text-white/30">|</span>
          <span className="text-white/45">ACCESS</span>
        </div>
        <Link href="/plans" className="text-white/60 hover:text-white">
          EXIT
        </Link>
      </div>

      <div>
        <p className="text-[10px] tracking-[0.25em] text-[#c8a04e] uppercase">
          EXFCT CONNECT · CIVITAS GROUP LLC
        </p>
        <h1 className="text-2xl font-thin tracking-[0.18em] text-white uppercase mt-1">
          {isEditingConfig ? 'CONFIGURE YOUR ORDER' : 'CONFIRM YOUR SELECTED CONFIGURATION'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols */}
        <div className="lg:col-span-7 space-y-5">
          {!isEditingConfig ? (
            <div className="p-6 border border-[#c8a04e]/60 bg-[#0b0a12] space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                    PRE-SELECTED FROM GUIDED SCHEDULE
                  </p>
                  <p className="text-base font-thin tracking-[0.16em] text-white uppercase mt-0.5">
                    {tier.name} · {billing.toUpperCase()} COMMITMENT
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingConfig(true)}
                  className="px-3 py-1.5 border border-white/25 text-[10px] tracking-[0.18em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e]"
                >
                  MODIFY SELECTION
                </button>
              </div>

              <p className="text-xs font-light text-white/75 leading-relaxed">
                Review every contractual parameter in the summary panel before entering authorized signer details below. No hidden multipliers apply.
              </p>

              {earlyStage && (
                <div className="p-3.5 border border-[#c8a04e]/40 bg-black/50 space-y-1">
                  <p className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase">
                    EARLY-STAGE COOPERATIVE REVIEW ATTACHED: {earlyStage.replace('_', ' ').toUpperCase()}
                  </p>
                  <p className="text-xs font-light text-white/80">
                    Your order packet will be flagged for cooperative small-shop review prior to billing activation.
                    {cooperativeNote ? ` Note: "${cooperativeNote}"` : ''}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 border border-white/15 bg-[#0b0a12] space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  01 — BASE TIER &amp; CADENCE
                </p>
                {isGuided && (
                  <button
                    type="button"
                    onClick={() => setIsEditingConfig(false)}
                    className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase"
                  >
                    DONE EDITING
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PLAN_TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTierId(t.id)}
                    className={`p-3 text-left border ${
                      tierId === t.id
                        ? 'border-[#c8a04e] bg-black'
                        : 'border-white/15 bg-black/40 hover:border-white/30'
                    }`}
                  >
                    <p className="text-xs tracking-[0.16em] text-white uppercase">{t.name}</p>
                    <p className="text-[11px] font-light text-white/60 mt-1">
                      ${t.monthlyUsd.toLocaleString()}/mo
                    </p>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`px-4 py-2 text-[10px] tracking-[0.18em] uppercase border ${
                    billing === 'monthly' ? 'border-[#c8a04e] text-[#c8a04e]' : 'border-white/20 text-white/60'
                  }`}
                >
                  MONTHLY
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  className={`px-4 py-2 text-[10px] tracking-[0.18em] uppercase border ${
                    billing === 'annual' ? 'border-[#c8a04e] text-[#c8a04e]' : 'border-white/20 text-white/60'
                  }`}
                >
                  ANNUAL (10×)
                </button>
              </div>

              {tier.clearanceMonthlyUsd !== null && (
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                    02 — MODULAR ADD-ONS
                  </p>
                  <label className="flex items-center justify-between text-xs font-light text-white/85 cursor-pointer">
                    <span>Clearance (+) Perimeter Clearance Gateway</span>
                    <input
                      type="checkbox"
                      checked={clearance}
                      onChange={(e) => setClearance(e.target.checked)}
                    />
                  </label>
                  {tier.id === 'firm' && (
                    <label className="flex items-center justify-between text-xs font-light text-white/85 cursor-pointer">
                      <span>Tribunal 1 (Observe) Runtime Guard (+$3,500/mo)</span>
                      <input
                        type="checkbox"
                        checked={tribunal1}
                        onChange={(e) => setTribunal1(e.target.checked)}
                      />
                    </label>
                  )}
                  {tier.forensicMode === 'addon' && (
                    <label className="flex items-center justify-between text-xs font-light text-white/85 cursor-pointer">
                      <span>Forensic Discovery Module (+$2,000/mo)</span>
                      <input
                        type="checkbox"
                        checked={forensic}
                        onChange={(e) => setForensic(e.target.checked)}
                      />
                    </label>
                  )}
                  {tier.dedicatedMode === 'addon' && (
                    <label className="flex items-center justify-between text-xs font-light text-white/85 cursor-pointer">
                      <span>Dedicated Single-Tenant Node (+$4,500/mo)</span>
                      <input
                        type="checkbox"
                        checked={dedicated}
                        onChange={(e) => setDedicated(e.target.checked)}
                      />
                    </label>
                  )}
                  {tier.brandingMode === 'addon' && (
                    <label className="flex items-center justify-between text-xs font-light text-white/85 cursor-pointer">
                      <span>Custom Internal Branding (+$2,000/mo)</span>
                      <input
                        type="checkbox"
                        checked={branding}
                        onChange={(e) => setBranding(e.target.checked)}
                      />
                    </label>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Signer Details Form */}
          <form
            onSubmit={handleAssembleAgreement}
            className="p-6 border border-white/15 bg-[#0b0a12] space-y-4"
          >
            <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
              AUTHORIZED SIGNER &amp; CONTRACTING ENTITY
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                required
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="LEGAL ENTITY NAME"
                className="bg-black border border-white/20 px-3 py-2.5 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
              />
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="AUTHORIZED SIGNER"
                className="bg-black border border-white/20 px-3 py-2.5 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="CORPORATE EMAIL"
                className="bg-black border border-white/20 px-3 py-2.5 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
              />
            </div>

            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="PROMOTION OR COOPERATIVE CODE (OPTIONAL)"
              className="w-full sm:w-1/2 bg-black border border-white/20 px-3 py-2 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
            />

            {errorMsg && (
              <p className="text-xs font-light text-red-400 border border-red-400/30 bg-red-950/20 px-3 py-2">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-[#090909] text-xs tracking-[0.22em] uppercase hover:bg-transparent hover:text-[#c8a04e] transition-colors disabled:opacity-50"
            >
              {submitting ? 'ASSEMBLING PACKET...' : 'ASSEMBLE ORDER FORM & MSA PACKET'}
            </button>
          </form>
        </div>

        {/* Right 5 Cols: Exact Parameter & Metering Summary */}
        <div className="lg:col-span-5 border border-white/15 bg-[#0b0a12] p-6 space-y-4">
          <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase">
            EXACT CONTRACTUAL PARAMETERS
          </p>

          <div className="border-b border-white/10 pb-3">
            <h2 className="text-xl font-thin tracking-[0.18em] text-white uppercase">
              {tier.name}
            </h2>
            <p className="text-2xl font-light text-white mt-1">
              ${billedTotal.toLocaleString('en-US')}{' '}
              <span className="text-xs text-white/50">
                USD / {billing === 'annual' ? 'year' : 'month'}
              </span>
            </p>
          </div>

          <div className="space-y-2 text-xs font-light">
            <div className="flex justify-between">
              <span className="text-white/50">Contracting Provider</span>
              <span className="text-white">CIVITAS GROUP LLC d/b/a EXFCT</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Billing Cadence</span>
              <span className="text-white uppercase">{billing} (USD settlement)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Included Inference Requests</span>
              <span className="text-white">{tier.requestsPerMo} / mo</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Included Token Envelope</span>
              <span className="text-white">{tier.tokensPerMo} / mo</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Regulation Registry Checks</span>
              <span className="text-white">{tier.registryChecksPerMo} / mo</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Evidentiary Retention Floor</span>
              <span className="text-white">{tier.retentionLabel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">VLT Architecture</span>
              <span className="text-white">{tier.vltLevel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Clearance (+) Clearance Gateway</span>
              <span className="text-white">
                {effectiveClearance
                  ? `Active (+$${tier.clearanceMonthlyUsd?.toLocaleString()}/mo)`
                  : 'Not included'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Tribunal Runtime Guard</span>
              <span className="text-white">
                {tier.id === 'sovereign'
                  ? 'Tribunal 3 (Orchestrate) Included'
                  : effectiveTribunal
                  ? 'Tribunal 1 (Observe) Active (+$3,500/mo)'
                  : tribunalBeta !== 'none'
                  ? `${tribunalBeta.replace('_', ' ').toUpperCase()} Beta Pre-Order ($0)`
                  : 'Not included'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Forensic Discovery</span>
              <span className="text-white">
                {!effectiveForensic
                  ? 'Not included'
                  : tier.forensicMode === 'included'
                  ? 'Included'
                  : 'Active (+$2,000/mo)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Infrastructure Isolation</span>
              <span className="text-white">
                {effectiveDedicated ? 'Dedicated Single-Tenant Node' : 'Multi-Tenant Isolated'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Custom Internal Branding</span>
              <span className="text-white">
                {effectiveBranding ? 'Active (+$2,000/mo)' : 'Standard EXFCT Portal'}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10">
              <span className="text-white/50">Storage &amp; Overage Metering</span>
              <span className="text-white text-right">
                $5/GB/mo active · $2,500/yr min VLT escrow
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Service Level</span>
              <span className="text-white">{tier.slaLevel}</span>
            </div>
          </div>

          <p className="text-[11px] font-light text-white/50 leading-relaxed pt-2 border-t border-white/10">
            Usage alerts trigger at 80% of any included envelope. Above 150% and after 30 days of unpaid overage notice, ingestion pauses and queues; evidentiary records are never deleted.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CommitPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <CommitOrderContent />
    </Suspense>
  );
}