"use client"

export default function TerminalPanel() {
  type LT = 'cmt'|'cmd'|'ok'|'warn'|'dim'|'blank'
  const lines: { t: LT; s: string }[] = [
    { t:'cmt', s:'# EXFCT CLEARANCE ENGINE v1.0.0' },
    { t:'cmt', s:'# Real-time AI enforcement gateway' },
    { t:'blank', s:'' },
    { t:'cmd', s:'$ exfct intercept --mode=active --policy=core-us' },
    { t:'ok', s:'  \u2713  Policy loaded: US_STATE_AI_HORIZONTAL_v2.1' },
    { t:'ok', s:'  \u2713  Clearance bound: 0.0.0.0:9443' },
    { t:'ok', s:'  \u2713  VLT anchor: 1095-day / SHA3-256' },
    { t:'blank', s:'' },
    { t:'dim', s:'[14:23:07] INTERCEPT \u2192 gpt-4o         \u2192 ALLOWED' },
    { t:'dim', s:'           hash: a8f2c1d4e9b37f\u2026' },
    { t:'blank', s:'' },
    { t:'warn', s:'[14:23:09] INTERCEPT \u2192 claude-3-opus  \u2192 HELD' },
    { t:'warn', s:'           rule: TRAIGA \u00a77.2 \u2014 disclosure required' },
    { t:'warn', s:'           logged \u2192 VLT · artifact: EVD-20260624-001' },
    { t:'blank', s:'' },
    { t:'dim', s:'[14:23:12] INTERCEPT \u2192 mistral-large  \u2192 ALLOWED' },
    { t:'dim', s:'           hash: f3a1b8c2d5e742\u2026' },
    { t:'blank', s:'' },
    { t:'ok', s:'  \u2713  14,847 interactions logged today' },
  ]
  const cls: Record<LT,string> = {
    cmt: 'text-[#C9A227]',
    cmd: 'text-[#C9A227]',
    ok: 'text-[#FFFFFF]',
    warn: 'text-[#C9A227]/80',
    dim: 'text-white/50',
    blank:'',
  }
  return (
    <div className="w-full h-full bg-[#050505] flex items-center justify-center px-10 py-12">
      <div className="w-full max-w-xl border border-[#1A1A1A]">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1A1A1A] bg-[#050505]/60">
          <div className="w-3 h-3 rounded-full bg-[#1A1A1A]"/>
          <div className="w-3 h-3 rounded-full bg-[#C9A227]/60"/>
          <div className="w-3 h-3 rounded-full bg-[#CC5500] animate-pulse"/>
          <span className="ml-3 font-montserrat text-[10px] text-white/25">exfct-interceptor — bash</span>
        </div>
        <div className="p-5 font-montserrat text-[11px] leading-[1.65]">
          {lines.map((l, i) => (
            <div key={i} className={cls[l.t]}>{l.s || '\u00a0'}</div>
          ))}
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[#C9A227]">$\u00a0</span>
            <span className="inline-block w-2 h-[14px] bg-[#C9A227]/80 animate-pulse"/>
          </div>
        </div>
      </div>
    </div>
  )
}
