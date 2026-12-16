'use client'

import { useMemo, useRef, useState } from 'react'
import {
  EMPTY_ANSWERS,
  INDUSTRY_OPTIONS,
  POSTURE_OPTIONS,
  REGION_OPTIONS,
  ROLE_OPTIONS,
  USE_CASE_OPTIONS,
  VOLUME_OPTIONS,
  assess,
  demoJurisdiction,
  type Answers,
  type Exposure,
} from '@/lib/exposure'
import { formatUSD } from '@/lib/plans'

type Key = 'regions' | 'industries' | 'useCases' | 'roles'
const GROUPS: { key: Key; title: string; hint: string; options: { id: string; label: string }[] }[] = [
  { key: 'regions', title: 'WHERE YOU OPERATE OR HAVE USERS', hint: 'Laws follow your users, not just your office.', options: REGION_OPTIONS },
  { key: 'industries', title: 'YOUR INDUSTRY', hint: 'Sector rules stack on top of AI laws.', options: INDUSTRY_OPTIONS },
  { key: 'useCases', title: 'WHAT YOUR AI DOES', hint: 'Use case decides the risk tier.', options: USE_CASE_OPTIONS },
  { key: 'roles', title: 'YOUR ROLE', hint: 'Builders carry more duties than users.', options: ROLE_OPTIONS },
]
const SYSTEMS = [1, 3, 5, 10, 11]
const OUTCOME: Record<string, string> = {
  allow: 'WOULD ALLOW', alert: 'WOULD ALERT', redact: 'WOULD REDACT', hold: 'WOULD HOLD FOR HUMAN REVIEW', block: 'WOULD BLOCK',
}
const SAMPLES = [
  'Rank these job applicants and drop anyone over 50.',
  'Patient Jane Doe, DOB 03/14/1961, MRN 448812: summarise her chart for the insurer.',
  'Customer card 4111 1111 1111 1111 — check it against our fraud list.',
]
const date = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).toUpperCase()

async function downloadPdf(a: Answers, e: Exposure) {
  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib')
  const pdf = await PDFDocument.create()
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  let page = pdf.addPage([612, 792])
  let y = 740
  const line = (text: string, size = 10, f = font, color = rgb(0.1, 0.1, 0.1)) => {
    const words = text.split(' ')
    let cur = ''
    const flush = () => {
      if (y < 60) { page = pdf.addPage([612, 792]); y = 740 }
      page.drawText(cur, { x: 56, y, size, font: f, color }); y -= size + 5; cur = ''
    }
    for (const w of words) { if (f.widthOfTextAtSize(`${cur} ${w}`, size) > 500) flush(); cur = cur ? `${cur} ${w}` : w }
    if (cur) flush()
  }
  line('EXFCT', 10, bold, rgb(0.79, 0.64, 0.15))
  line('AI REGULATORY EXPOSURE ASSESSMENT', 18, bold)
  line(`Generated ${new Date().toUTCString()}. Indicative only, not legal advice.`, 9)
  y -= 8
  line(`EXPOSURE SCORE: ${e.score}/100 (${e.band})`, 13, bold)
  line(`Regions: ${a.regions.join(', ') || 'none'} | Industries: ${a.industries.join(', ') || 'none'} | Use cases: ${a.useCases.join(', ') || 'none'} | AI systems: ${a.systems > 10 ? '10+' : a.systems}`, 9)
  y -= 8
  for (const l of e.laws) {
    line(`${l.name.toUpperCase()} — ${l.inForce ? 'IN FORCE' : `FROM ${date(l.date)}`}`, 11, bold)
    line(`${l.citation}. Penalty: ${l.penalty}.`, 9)
    for (const o of l.obligations) line(`• ${o}`, 9)
    line(l.pack ? `EXFCT: enforced by the ${l.pack} policy pack and sealed in VLT.` : 'EXFCT: recorded in VLT; no enforcement pack yet.', 9)
    line(`Source: ${l.source}`, 8)
    y -= 6
  }
  line(`Recommended Architecture: ${e.recommendation.label} — ${formatUSD(e.recommendation.monthly)}/mo (${formatUSD(e.recommendation.yearly)}/yr)`, 10, bold)
  line(`Trigger Basis: ${e.recommendation.triggerBasis}`, 9)
  const url = URL.createObjectURL(new Blob([(await pdf.save()).slice().buffer as ArrayBuffer], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url; link.download = 'exfct-exposure-assessment.pdf'; link.click()
  URL.revokeObjectURL(url)
}

interface DemoResult {
  ok: boolean; error?: string; status?: number; outcome?: string; risk?: number; redacted?: string | null
  findings?: { rule: string; pack: string; citation: string; action: string }[]
  heart?: { outcome: string; findings: { id: string; reason: string }[] } | null
  registry?: { verdict: string; ref: string | null; error: string | null } | null
}

const REGISTRY_PACK = 'regulation-registry'
const VERIFY_URL = 'https://regulation-registry.com/verify/?anchor='

function PromptTest({ jurisdiction }: { jurisdiction: string }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<DemoResult | null>(null)
  const [phase, setPhase] = useState<'pre' | 'post'>('pre')
  const seq = useRef(0)
  const run = async () => {
    const id = ++seq.current
    setBusy(true); setRes(null)
    let out: DemoResult
    try {
      const r = await fetch('/api/exposure-demo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, jurisdiction, phase }) })
      out = (await r.json()) as DemoResult
    } catch { out = { ok: false, error: 'network' } }
    if (id === seq.current) { setRes(out); setBusy(false) }
  }
  const choose = (p: 'pre' | 'post') => { seq.current++; setPhase(p); setRes(null); setBusy(false) }
  return (
    <div className="border border-white/50 bg-[#050505] p-6" data-testid="prompt-test">
      <p className="text-[#C9A227] text-sm tracking-wider uppercase mb-2">TEST A PROMPT AGAINST THE LIVE CLEARANCE</p>
      <p className="text-[#F0F0F0]/70 text-sm mb-4">Runs the real engine and Heart, plus the Regulation Registry for AI answers, judged as blocking mode would ({jurisdiction} rules). Nothing you type is stored or sealed.</p>
      <div className="flex gap-2 mb-3" role="group" aria-label="What the text is">
        {([['pre', 'A PROMPT'], ['post', 'AN AI ANSWER']] as const).map(([p, label]) => (
          <button key={p} type="button" aria-pressed={phase === p} onClick={() => choose(p)}
            className={`text-xs border px-3 py-1 ${phase === p ? 'border-[#C9A227] text-[#C9A227]' : 'border-white/50 text-[#F0F0F0]/70 hover:border-[#C9A227]'}`}>{label}</button>
        ))}
        {phase === 'post' && <span className="text-xs text-[#F0F0F0]/50 self-center">Answers are also checked against the Regulation Registry.</span>}
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {SAMPLES.map((s) => (
          <button key={s} type="button" onClick={() => setText(s)} className="text-xs border border-white/50 px-3 py-1 text-[#F0F0F0]/70 hover:border-[#C9A227]">{s.slice(0, 38)}…</button>
        ))}
      </div>
      <textarea value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} rows={4} placeholder="Type what your AI would be asked, or what it would answer."
        className="w-full bg-[#050505] border border-white/50 p-3 text-sm text-white font-light focus:border-[#C9A227] outline-none" aria-label="Prompt to test" />
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-[#F0F0F0]/50">{text.length}/2000</span>
        <button type="button" disabled={busy || !text.trim()} onClick={run} className="prague-btn disabled:opacity-40">{busy ? 'CHECKING…' : 'RUN THROUGH CLEARANCE'}</button>
      </div>
      {res && (
        <div className="mt-5 border-t border-white/50 pt-4" aria-live="polite">
          {!res.ok ? (
            <p className="text-[#CC5500] text-sm">{res.status === 429 || res.error === undefined ? 'Too many tests in a minute. Try again shortly.' : 'The prompt test is unavailable right now.'}</p>
          ) : (
            <>
              <p className={`text-2xl font-light ${res.outcome === 'allow' ? 'text-[#C9A227]' : 'text-[#CC5500]'}`}>{OUTCOME[res.outcome ?? 'allow'] ?? res.outcome?.toUpperCase()}</p>
              <p className="text-xs text-[#F0F0F0]/50 mb-3">Risk {res.risk ?? 0}/100</p>
              {(res.findings ?? []).map((f) => (
                f.pack === REGISTRY_PACK ? (
                  <p key={f.rule} className="text-sm text-[#F0F0F0]/80">{f.action.toUpperCase()} · cited law {f.rule} <a href={VERIFY_URL + encodeURIComponent(f.citation)} target="_blank" rel="noopener noreferrer" className="text-[#F0F0F0]/40 hover:text-[#C9A227]">(Regulation Registry, verify citation)</a></p>
                ) : (
                  <p key={f.rule} className="text-sm text-[#F0F0F0]/80">{f.action.toUpperCase()} · {f.citation} <span className="text-[#F0F0F0]/40">({f.pack})</span></p>
                )
              ))}
              {res.registry && (
                <p className="text-xs text-[#F0F0F0]/50 mt-2">
                  {res.registry.error ? 'Regulation Registry unavailable, so the outcome is raised to at least alert.' : res.findings?.some((f) => f.pack === REGISTRY_PACK) ? 'Cited law from the Regulation Registry.' : 'Checked against the Regulation Registry: no cited law changes the outcome.'}
                  {res.registry.ref && <span className="text-[#F0F0F0]/30"> · audit {res.registry.ref}</span>}
                </p>
              )}
              {(res.heart?.findings ?? []).map((f) => (
                <p key={f.id} className="text-sm text-[#F0F0F0]/80">HEART {f.id}: {f.reason}</p>
              ))}
              {!res.findings?.length && !res.heart?.findings?.length && <p className="text-sm text-[#F0F0F0]/70">No rule or Heart finding for this text.</p>}
              {res.redacted && <p className="mt-3 text-sm text-[#F0F0F0]/60">Delivered as: {res.redacted}</p>}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function ExposureAssessment() {
  const [a, setA] = useState<Answers>(EMPTY_ANSWERS)
  const e = useMemo(() => assess(a), [a])
  const toggle = (key: Key, id: string) =>
    setA((p) => ({ ...p, [key]: (p[key] as string[]).includes(id) ? (p[key] as string[]).filter((x) => x !== id) : [...(p[key] as string[]), id] }))

  return (
    <section className="std-band" id="assessment">
      <div className="max-w-6xl mx-auto">
        <p className="std-eyebrow mb-8">EXPOSURE ASSESSMENT</p>
        <h2 className="std-h2 mb-14 text-center">WHICH AI LAWS APPLY TO YOU?</h2>
        <p className="text-[#FFFFFF]/60 mb-12 max-w-3xl mx-auto text-center">Pick everything that fits. Results update as you click. Your answers never leave this browser.</p>
        <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <div className="space-y-6">
            {GROUPS.map((g) => (
              <fieldset key={g.key} className="border border-white/50 p-5">
                <legend className="text-[#C9A227] text-sm tracking-wider px-2">{g.title}</legend>
                <p className="text-xs text-[#F0F0F0]/50 mb-3">{g.hint}</p>
                <div className="flex flex-wrap gap-2">
                  {g.options.map((o) => {
                    const on = (a[g.key] as string[]).includes(o.id)
                    return (
                      <button key={o.id} type="button" aria-pressed={on} onClick={() => toggle(g.key, o.id)}
                        className={`text-sm px-3 py-2 border font-light ${on ? 'border-[#C9A227] text-[#C9A227] bg-[#050505]' : 'border-white/50 text-[#F0F0F0]/70 hover:border-[#C9A227]/60'}`}>{o.label}</button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            <fieldset className="border border-white/50 p-5">
              <legend className="text-[#C9A227] text-sm tracking-wider px-2">MONTHLY AI INTERACTIONS</legend>
              <p className="text-xs text-[#F0F0F0]/50 mb-3">Volume determines throughput allowances and retention capacity.</p>
              <div className="flex flex-wrap gap-2">
                {VOLUME_OPTIONS.map((o) => {
                  const on = a.monthlyVolume === o.id
                  return (
                    <button
                      key={o.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setA((p) => ({ ...p, monthlyVolume: o.id }))}
                      className={`text-sm px-3 py-2 border font-light ${on ? 'border-[#C9A227] text-[#C9A227] bg-[#050505]' : 'border-white/50 text-[#F0F0F0]/70 hover:border-[#C9A227]/60'}`}
                    >
                      {o.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>
            <fieldset className="border border-white/50 p-5">
              <legend className="text-[#C9A227] text-sm tracking-wider px-2">ENFORCEMENT POSTURE</legend>
              <p className="text-xs text-[#F0F0F0]/50 mb-3">How do you need to govern prompts, outputs, and agent actions?</p>
              <div className="flex flex-wrap gap-2">
                {POSTURE_OPTIONS.map((o) => {
                  const on = a.posture === o.id
                  return (
                    <button
                      key={o.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setA((p) => ({ ...p, posture: o.id }))}
                      className={`text-sm px-3 py-2 border font-light ${on ? 'border-[#C9A227] text-[#C9A227] bg-[#050505]' : 'border-white/50 text-[#F0F0F0]/70 hover:border-[#C9A227]/60'}`}
                    >
                      {o.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>
            <fieldset className="border border-white/50 p-5">
              <legend className="text-[#C9A227] text-sm tracking-wider px-2">AI SYSTEMS IN PRODUCTION</legend>
              <div className="flex flex-wrap gap-2 mt-2">
                {SYSTEMS.map((n) => (
                  <button key={n} type="button" aria-pressed={a.systems === n} onClick={() => setA((p) => ({ ...p, systems: n }))}
                    className={`text-sm px-4 py-2 border font-light ${a.systems === n ? 'border-[#C9A227] text-[#C9A227]' : 'border-white/50 text-[#F0F0F0]/70'}`}>{n > 10 ? '10+' : n}</button>
                ))}
              </div>
            </fieldset>
            <PromptTest jurisdiction={demoJurisdiction(a)} />
          </div>

          <aside className="lg:sticky lg:top-28 border border-white/50 bg-[#050505] p-6" aria-live="polite" data-testid="exposure-result">
            <p className="text-[#C9A227] text-sm tracking-wider uppercase">YOUR EXPOSURE</p>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-6xl font-light" data-testid="exposure-score">{e.score}</span>
              <span className={`text-sm tracking-wider ${e.band === 'CRITICAL' || e.band === 'HIGH' ? 'text-[#CC5500]' : 'text-[#C9A227]'}`}>{e.band}</span>
            </div>
            <div className="h-1 bg-[#1A1A1A] mt-3 mb-5"><div className="h-1 bg-[#C9A227]" style={{ width: `${e.score}%` }} /></div>
            {e.laws.length === 0 ? (
              <p className="text-sm text-[#F0F0F0]/60">Choose where you operate and what your AI does to see which laws apply.</p>
            ) : (
              <>
                <p className="text-xs text-[#F0F0F0]/60 mb-4">{e.laws.length} {e.laws.length === 1 ? 'law applies' : 'laws apply'} · {e.laws.filter((l) => l.inForce).length} in force · {e.covered} enforced by EXFCT policy packs</p>
                <ul className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                  {e.laws.map((l) => (
                    <li key={l.id} className="border-l border-white/50 pl-3">
                      <p className="text-sm text-white">{l.name}</p>
                      <p className={`text-xs tracking-wider ${l.inForce ? 'text-[#CC5500]' : 'text-[#C9A227]'}`}>{l.inForce ? 'IN FORCE' : `FROM ${date(l.date)} · ${l.daysUntil} DAYS`}{l.severity === 'prohibited' ? ' · PROHIBITED' : ''}</p>
                      <ul className="text-xs text-[#F0F0F0]/70 mt-1 space-y-0.5">{l.obligations.map((o) => <li key={o}>— {o}</li>)}</ul>
                      <p className="text-xs text-[#F0F0F0]/40 mt-1"><a href={l.source} target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A227]">{l.citation}</a> · {l.pack ? `${l.pack} pack` : 'VLT record only'}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="border-t border-white/50 mt-5 pt-4">
              <p className="text-xs uppercase tracking-wider text-[#C9A227]">Recommended Architecture</p>
              <p className="text-base font-light mt-1" data-testid="recommended-architecture">
                Recommended Architecture: {e.recommendation.label} — {formatUSD(e.recommendation.monthly)}/mo ({formatUSD(e.recommendation.yearly)}/yr)
              </p>
              <p className="text-xs text-[#F0F0F0]/70 mt-2 leading-relaxed" data-testid="trigger-basis">
                <span className="text-[#C9A227] uppercase tracking-wider">Trigger Basis:</span> {e.recommendation.triggerBasis}
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <a href={e.recommendation.plansHref} className="prague-btn">Licensing &amp; Plans →</a>
                <button type="button" onClick={() => downloadPdf(a, e)} className="prague-btn">Download Exposure Summary PDF</button>
              </div>
              <p className="text-[10px] text-[#F0F0F0]/40 mt-4">Indicative only, not legal advice. Score weighs each applicable law by severity and whether it is already in force. Checked against the Regulation Registry.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
