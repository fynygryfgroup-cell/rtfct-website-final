import Link from 'next/link'
import { RECORD_TIERS, RECORD_PLUS_TIERS, formatUSD } from '@/lib/plans'

const GOLD = '#C9A227'
const HAIRLINE = 'rgba(255,255,255,0.15)'

const PILLARS: { name: string; term: string; body: string }[] = [
  {
    name: 'exfct',
    term: 'Cryptographic Attestation Record',
    body: 'The lead product: cryptographic proof of every interaction. The record is self-verifying, so it does not rely on the word of the party producing it. Sidecar is how exfct operates \u2014 it runs alongside the AI system rather than inside it, so the model stack does not have to change.',
  },
  {
    name: 'VLT',
    term: 'The Vault',
    body: 'Jurisdiction-aware storage with automatic retention. The record is held where the law requires, for as long as the law requires.',
  },
  {
    name: 'Policy Packs',
    term: 'Every Jurisdiction, Included',
    body: 'All jurisdictions are enabled at signup at no extra cost. There is no per-regulation upsell and no module to switch on after an enforcement notice arrives.',
  },
  {
    name: 'Global Coverage',
    term: 'The Default',
    body: 'Coverage defaults to every jurisdiction rather than the one you operate in today, because exposure follows the model, not the head office.',
  },
]

const INCLUDED = [
  'exfct — the Cryptographic Attestation Record',
  'VLT — jurisdiction-aware vault and retention',
  'Policy Packs for all jurisdictions',
  'Tamper-evident attestations',
]

// "What EXFCT is today" — the four pillars, the tier ladder, and what every
// tier carries. Tier figures are read from the canonical plan data so this
// surface cannot drift from /plans or from the billing codes.
export default function WhatIsRtfct() {
  return (
    <>
      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">
          What EXFCT is today
        </h2>
        <p className="text-lg font-normal text-[#F0F0F0]/85 leading-relaxed max-w-3xl">
          EXFCT is compliance infrastructure that runs alongside an AI system rather than inside
          it. Four pieces are live and in production today.
        </p>
        <dl className="max-w-3xl mt-10">
          {PILLARS.map((p) => (
            <div key={p.name} className="border-t py-5" style={{ borderColor: HAIRLINE }}>
              <dt className="text-[13px] uppercase tracking-[0.12em] mb-2" style={{ color: GOLD }}>
                {p.name} — {p.term}
              </dt>
              <dd className="text-sm font-normal text-white/70 leading-relaxed">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">The tiers</h2>
        <p className="text-base font-normal text-white/70 leading-relaxed max-w-3xl mb-8">
          Five Record tiers, each also available with the Clearance added. Billed monthly, or
          yearly for the price of ten months.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <thead>
              <tr className="text-left uppercase tracking-[0.1em] text-[#F0F0F0]/60 text-[12px]">
                <th className="py-3 pr-4">Tier</th>
                <th className="py-3 pr-4">Monthly</th>
                <th className="py-3 pr-4">Annual</th>
                <th className="py-3 pr-4">With Clearance</th>
                <th className="py-3">Fit</th>
              </tr>
            </thead>
            <tbody>
              {RECORD_TIERS.map((tier, i) => (
                <tr key={tier.base} style={{ borderTop: `1px solid ${HAIRLINE}` }}>
                  <td className="py-4 pr-4">{tier.name}</td>
                  <td className="py-4 pr-4">{formatUSD(tier.monthly)}</td>
                  <td className="py-4 pr-4">{formatUSD(tier.yearly)}</td>
                  <td className="py-4 pr-4">{formatUSD(RECORD_PLUS_TIERS[i].yearly)}</td>
                  <td className="py-4">{tier.fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-white/50 leading-relaxed mt-6 max-w-3xl">
          Clearance is future state and carries no pricing — it is waitlist only until general
          availability. The billing toggle and the Founder Pass side door are on{' '}
          <Link href="/plans" className="underline" style={{ color: GOLD }}>
            the plans page
          </Link>
          .
        </p>
      </section>

      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">
          Included in every tier
        </h2>
        <ul className="max-w-3xl text-sm font-normal text-white/70 leading-relaxed">
          {INCLUDED.map((item) => (
            <li key={item} className="border-t py-4" style={{ borderColor: HAIRLINE }}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
