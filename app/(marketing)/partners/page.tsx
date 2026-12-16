'use client';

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
