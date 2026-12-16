import type { Metadata } from 'next'
import Link from 'next/link'
import JurisdictionsHero from '@/components/JurisdictionsHero'
import OmnibusSource, { isOmnibusDate } from '@/components/OmnibusSource';
import { ContextRule } from '@/components/standard'

export const metadata: Metadata = {
  title: 'Jurisdictions — EXFCT',
  description:
    'The global regulatory patchwork: EU AI Act, US federal rules, and 50 state laws — and how EXFCT unifies structural compliance across all of them.',
}

interface Jurisdiction {
  region: string
  law: string
  status: string
  penalty: string
  detail: string
  href: string
  accent?: boolean
}

const JURISDICTIONS: Jurisdiction[] = [
  {
    region: 'EUROPEAN UNION',
    law: 'EU AI Act',
    status: 'HIGH-RISK ENFORCEMENT: DEC 2027',
    penalty: 'UP TO €15M OR 3% OF GLOBAL TURNOVER (ARTICLE 99(4))',
    detail:
      'Tier-1 prohibitions already in force. Revenue-based penalties apply to any operator whose AI systems touch EU residents, regardless of where the operator sits.',
    href: '/jurisdictions/european-union',
    accent: true,
  },
  {
    region: 'UNITED STATES · FEDERAL',
    law: 'Executive Order 14409',
    status: 'REVIEW WINDOW: JUN 2, 2026',
    penalty: 'FEDERAL RECORD ON SUBMISSION',
    detail:
      'The voluntary 30-day federal review, when undertaken, places model documentation into the federal record. Organizations that cannot evidence their AI governance may face harder questions in procurement and enforcement contexts.',
    href: '/jurisdictions/united-states',
  },
  {
    region: 'COLORADO',
    law: 'SB 26-189 (ADMT)',
    status: 'EFFECTIVE JAN 1, 2027',
    penalty: 'NOTICE · DISCLOSURE · OPT-OUT',
    detail:
      'Colorado SB 26-189 (ADMT) — effective January 1, 2027. Notice and opt-out for automated decision-making in consequential domains. The replacement for SB 24-205, repealed on May 14, 2026.',
    href: '/jurisdictions/united-states',
    accent: true,
  },
  {
    region: 'CALIFORNIA',
    law: 'SB 942 / AB 2013',
    status: 'PHASED · 2026',
    penalty: 'PER-DAY CIVIL PENALTIES',
    detail:
      'Transparency and training-data disclosure obligations with escalating daily penalties for non-compliance.',
    href: '/jurisdictions/united-states',
  },
  {
    region: 'UNITED KINGDOM',
    law: 'Multi-Regulator Framework',
    status: 'SECTOR-LED ENFORCEMENT',
    penalty: 'UP TO £17.5M OR 4% OF TURNOVER',
    detail:
      'No single AI law. The ICO, FCA, CMA, Ofcom, MHRA, and HSE each enforce AI compliance within their own domain — flexible, but complex.',
    href: '/jurisdictions/united-kingdom',
  },
  {
    region: 'THE GLOBAL PATCHWORK',
    law: '50+ Overlapping Regimes',
    status: 'NO PREEMPTION',
    penalty: 'COMPOUNDING EXPOSURE',
    detail:
      'Every jurisdiction adds a new definition, a new anchor date, and a new penalty schedule. Policy documents cannot keep pace. Structure can.',
    href: '/jurisdictions/global-patchwork',
  },
]

const UNIFIERS = [
  {
    title: 'ONE STRUCTURAL ANCHOR',
    body: 'EXFCT enforces controls at inference time, not on paper. A single Clearance layer satisfies the strictest common denominator across every regime.',
  },
  {
    title: '1,095-DAY EVIDENCE LEDGER',
    body: 'Tamper-evident, cryptographically-signed records of every AI interaction — covers EU AI Act (6-month minimum, Articles 19 and 26(6)) and Colorado retention floors; extends to 1,460 days where California\'s 4-year AI hiring retention applies. Supplement for HIPAA (6 years), DORA (5 years), and SOX (7 years) where applicable.',
  },
  {
    title: 'JURISDICTION-AWARE POLICY',
    body: 'Versioned policy waves map each regulation to concrete enforcement rules, so a new state law is a configuration change, not a re-architecture.',
  },
]

export default function JurisdictionsPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* HERO — split composition (seamless hand-off from the opening slider). */}
      <JurisdictionsHero />
      <section className="px-8 pt-20 pb-20 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-base leading-relaxed text-white/70">
          No two are the same — and none of them wait. This is the regulatory landscape, and how
          EXFCT unifies compliance across it.
        </p>
      </section>

      {/* JURISDICTION GRID */}
      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {JURISDICTIONS.map((j) => (
            <Link
              key={j.region}
              href={j.href}
              className={`border p-8 flex flex-col h-full transition-colors hover:border-[#C9A227] ${
                j.accent ? 'border-[#CC5500]' : 'border-white/50'
              }`}
              style={{ backgroundColor: 'rgba(26,26,26,0.12)' }}
            >
              <p
                className="text-xs font-light tracking-[0.18em] uppercase mb-4"
                style={{ color: j.accent ? '#cc5500' : '#C9A227' }}
              >
                {j.region}
              </p>
              <h2 className="text-2xl font-light uppercase mb-4 leading-tight">{j.law}</h2>
              <div className="text-[11px] tracking-[0.14em] uppercase text-white/50 mb-1">
                {j.status}
              </div>
              <div className="text-sm tracking-[0.06em] uppercase text-[#C9A227] mb-5">
                {j.penalty}
              </div>
              <p className="text-sm font-normal text-white/70 leading-relaxed mt-auto">
                {j.detail}
                {isOmnibusDate(j.status) && <OmnibusSource />}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW EXFCT UNIFIES */}
      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto">
          <p className="std-eyebrow mb-8">
            One Structural Layer
          </p>
          <h2 className="std-h2 mb-14 text-center max-w-4xl mx-auto">
            EXFCT unifies the patchwork
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {UNIFIERS.map((u) => (
              <div key={u.title} className="border-t pt-6" style={{ borderColor: 'rgba(201,162,39,0.35)' }}>
                <h2 className="text-lg font-light uppercase mb-4 text-[#C9A227] leading-snug">
                  {u.title}
                </h2>
                <p className="text-sm font-normal text-white/70 leading-relaxed">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 lg:px-20 pb-32 text-center">
        <div className="max-w-5xl mx-auto">
          <ContextRule className="mb-16" />
          <h2 className="std-h2 mb-14">
            Map your exposure across every jurisdiction
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/plans" className="prague-btn">
              <span className="a-btn-line" />
              See Plans
            </a>
            <a href="/exposure" className="prague-btn-bone">
              <span className="a-btn-line" />
              Calculate Risk
            </a>
            <a href="/coverage" className="prague-btn-bone">
              <span className="a-btn-line" />
              Regulatory Feed
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
