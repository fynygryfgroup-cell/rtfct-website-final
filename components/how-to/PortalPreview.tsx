'use client'

import { useState } from 'react'

type PortalTabId =
  | 'vlt-ledger'
  | 'clearance-packs'
  | 'tribunal-log'
  | 'attestation-export'
  | 'usage-caps'

const TABS: { id: PortalTabId; label: string; badge: string }[] = [
  { id: 'vlt-ledger', label: 'VLT LEDGER EXPLORER', badge: 'SHA3-256' },
  { id: 'clearance-packs', label: 'CLEARANCE POLICY PACKS', badge: 'INLINE' },
  { id: 'tribunal-log', label: 'TRIBUNAL DECISIONS LOG', badge: 'AGENTS' },
  { id: 'attestation-export', label: 'ATTESTATION EXPORT', badge: '1-CLICK' },
  { id: 'usage-caps', label: 'USAGE & CAPS', badge: 'METERING' },
]

const LEDGER_ROWS = [
  {
    receiptId: 'car-2026-884102',
    timestamp: '2026-12-08T16:42:11Z',
    jurisdiction: 'US · SEC 17a-4',
    model: 'gpt-4.1-enterprise',
    sha3Prefix: '9f4c2a8e...b7d3e91',
    retention: '1,095 DAYS',
    outcome: 'ALLOW',
  },
  {
    receiptId: 'car-2026-884098',
    timestamp: '2026-12-08T16:41:54Z',
    jurisdiction: 'EU · AI ACT ANNEX III',
    model: 'claude-3-7-sonnet',
    sha3Prefix: '4a71d0f2...c2e190a',
    retention: '1,460 DAYS',
    outcome: 'FLAGGED',
  },
  {
    receiptId: 'car-2026-884089',
    timestamp: '2026-12-08T16:40:19Z',
    jurisdiction: 'US-CA · ADMT / HR',
    model: 'gemini-2.5-pro',
    sha3Prefix: '7e8b1c40...91a4d55',
    retention: '1,460 DAYS',
    outcome: 'ENFORCED',
  },
  {
    receiptId: 'car-2026-884074',
    timestamp: '2026-12-08T16:38:03Z',
    jurisdiction: 'US · HIPAA CLINICAL',
    model: 'bedrock-claude-v3',
    sha3Prefix: '1c9e6f33...0a5b812',
    retention: '1,095 DAYS',
    outcome: 'ALLOW',
  },
]

const POLICY_PACKS = [
  {
    packId: 'eu-ai-act-annex-iii',
    jurisdiction: 'European Union',
    posture: 'ENFORCE · INLINE',
    retention: '1,460 days',
    headers: 'x-exfct-outcome · x-exfct-risk · x-exfct-enforced',
  },
  {
    packId: 'us-sec-finra-4511',
    jurisdiction: 'US Financial Services',
    posture: 'ENFORCE · INLINE',
    retention: '1,095 days',
    headers: 'x-exfct-outcome · x-exfct-flagged · x-exfct-enforced',
  },
  {
    packId: 'us-hipaa-phi-boundary',
    jurisdiction: 'US Healthcare',
    posture: 'ENFORCE · INLINE',
    retention: '1,095 days',
    headers: 'x-exfct-outcome · x-exfct-risk · x-exfct-enforced',
  },
  {
    packId: 'us-co-sb26-189-admt',
    jurisdiction: 'Colorado / US State ADMT',
    posture: 'MONITOR · INLINE',
    retention: '1,460 days',
    headers: 'x-exfct-outcome · x-exfct-risk · x-exfct-flagged',
  },
]

const TRIBUNAL_DECISIONS = [
  {
    eventId: 'trb-99214',
    agent: 'recruiting-screening-agent',
    toolCall: 'export-candidate-scorecard',
    layer: 'ENFORCE (ENTERPRISE)',
    mode: 'PRE-EXECUTION',
    verdict: 'BLOCKED · DISCLOSURE REQUIRED',
  },
  {
    eventId: 'trb-99209',
    agent: 'treasury-rebalance-bot',
    toolCall: 'submit-order-routing',
    layer: 'ORCHESTRATE (SOVEREIGN)',
    mode: 'PRE-EXECUTION',
    verdict: 'ESCALATED · HUMAN SIGN-OFF',
  },
  {
    eventId: 'trb-99194',
    agent: 'clinical-intake-triage',
    toolCall: 'write-ehr-summary',
    layer: 'ENFORCE (ENTERPRISE)',
    mode: 'REAL-TIME',
    verdict: 'ALLOWED · PHI REDACTED',
  },
  {
    eventId: 'trb-99180',
    agent: 'legal-discovery-assistant',
    toolCall: 'query-matter-index',
    layer: 'OBSERVE (FIRM)',
    mode: 'RETROSPECTIVE',
    verdict: 'RECORDED · CAR SEALED',
  },
]

export default function PortalPreview() {
  const [activeTab, setActiveTab] = useState<PortalTabId>('vlt-ledger')
  const [exportFormat, setExportFormat] = useState<'pdf' | 'json-ld' | 'csv'>('pdf')

  return (
    <div className="border border-white/50 bg-[#050505]">
      {/* Portal mock top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/50 bg-[#050505] px-5 py-3">
        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em]">
          <span className="text-[#C9A227]">EXFCT CLIENT PORTAL</span>
          <span className="text-white/30">·</span>
          <span className="text-white/65">ILLUSTRATIVE INTERACTIVE WORKBENCH</span>
        </div>
        <span className="border border-white/50 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white/65">
          AVAILABILITY: CONTRACTUAL SLA
        </span>
      </div>

      {/* 5 Tabs */}
      <div className="grid grid-cols-1 gap-px bg-white/15 border-b border-white/50 sm:grid-cols-2 lg:grid-cols-5">
        {TABS.map((tab) => {
          const isSelected = tab.id === activeTab
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={isSelected}
              className={`flex flex-col items-start justify-between p-4 text-left transition-colors ${
                isSelected
                  ? 'bg-[#050505] text-white border-b border-white/50'
                  : 'bg-[#050505] text-white/65 hover:bg-[#050505] hover:text-white'
              }`}
            >
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#C9A227]">
                {tab.badge}
              </span>
              <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em]">
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'vlt-ledger' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                VLT LEDGER EXPLORER — HASH-CHAINED CAR RECORDS
              </h3>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                ZERO-KNOWLEDGE BYOK CUSTODY · APPEND-ONLY
              </span>
            </div>
            <div className="overflow-x-auto border border-white/50">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/50 bg-[#050505] text-[10px] uppercase tracking-[0.14em] text-[#C9A227]">
                    <th className="px-4 py-3 font-light">RECEIPT ID</th>
                    <th className="px-4 py-3 font-light">TIMESTAMP (UTC)</th>
                    <th className="px-4 py-3 font-light">JURISDICTION</th>
                    <th className="px-4 py-3 font-light">SHA3-256</th>
                    <th className="px-4 py-3 font-light">VLT FLOOR</th>
                    <th className="px-4 py-3 font-light">OUTCOME</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 bg-[#050505]">
                  {LEDGER_ROWS.map((row) => (
                    <tr key={row.receiptId}>
                      <td className="px-4 py-3 text-white">{row.receiptId}</td>
                      <td className="px-4 py-3 text-white/65">{row.timestamp}</td>
                      <td className="px-4 py-3 text-white/80">{row.jurisdiction}</td>
                      <td className="px-4 py-3 text-[#C9A227]">{row.sha3Prefix}</td>
                      <td className="px-4 py-3 text-white/75">{row.retention}</td>
                      <td className="px-4 py-3 text-white">{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'clearance-packs' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                CLEARANCE (+) POLICY PACKS — INLINE PERIMETER RULES
              </h3>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                GATEWAY: HTTPS://GATEWAY.EXFCT.COM/V1
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {POLICY_PACKS.map((pack) => (
                <div key={pack.packId} className="border border-white/50 bg-[#050505] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-white">
                      {pack.packId}
                    </span>
                    <span className="border border-white/50 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#C9A227]">
                      {pack.posture}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-white/70">
                    Jurisdiction: {pack.jurisdiction} · Retention Floor: {pack.retention}
                  </p>
                  <p className="mt-2 border-t border-white/50 pt-2 text-[11px] text-white/55">
                    Headers: {pack.headers}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tribunal-log' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                TRIBUNAL DECISIONS LOG — AUTONOMOUS TOOL-CALL GOVERNANCE
              </h3>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                OBSERVE · ENFORCE · ORCHESTRATE
              </span>
            </div>
            <div className="overflow-x-auto border border-white/50">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/50 bg-[#050505] text-[10px] uppercase tracking-[0.14em] text-[#C9A227]">
                    <th className="px-4 py-3 font-light">EVENT</th>
                    <th className="px-4 py-3 font-light">AGENT / TOOL</th>
                    <th className="px-4 py-3 font-light">LAYER</th>
                    <th className="px-4 py-3 font-light">MODE</th>
                    <th className="px-4 py-3 font-light">VERDICT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 bg-[#050505]">
                  {TRIBUNAL_DECISIONS.map((item) => (
                    <tr key={item.eventId}>
                      <td className="px-4 py-3 text-white">{item.eventId}</td>
                      <td className="px-4 py-3 text-white/80">
                        {item.agent} / <span className="text-white/55">{item.toolCall}</span>
                      </td>
                      <td className="px-4 py-3 text-[#C9A227]">{item.layer}</td>
                      <td className="px-4 py-3 text-white/75">{item.mode}</td>
                      <td className="px-4 py-3 text-white">{item.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'attestation-export' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                1-CLICK ATTESTATION EXPORT — COURT &amp; AUDITOR PACKAGES
              </h3>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                SELF-VERIFYING SHA3-256 MERKLE BUNDLE
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'pdf', label: 'SIGNED PDF DOSSIER' },
                  { id: 'json-ld', label: 'JSON-LD CAR BUNDLE' },
                  { id: 'csv', label: 'AUDITOR CSV LEDGER' },
                ] as const
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setExportFormat(fmt.id)}
                  className={`border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    exportFormat === fmt.id
                      ? 'border-[#C9A227] bg-[#C9A227] text-[#050505] font-medium'
                      : 'border-white/50 bg-[#050505] text-white/75 hover:border-[#C9A227]'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>

            <div className="border border-white/50 bg-[#050505] p-5 text-xs leading-relaxed text-white/80">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A227]">
                BUNDLE PREVIEW · FORMAT: {exportFormat.toUpperCase()}
              </p>
              <p className="mt-2">
                Packages all VLT hash-chained Cryptographic Attestation Records (CARs), Clearance inline
                policy decisions, and Tribunal tool-call verdicts for the selected date range into a
                single tamper-evident export with an independent SHA3-256 verification manifest.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/50 pt-4 sm:grid-cols-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-white/50">
                    MERKLE ROOT
                  </span>
                  <span className="text-[#C9A227]">sha3-256:e4b1...9c02</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-white/50">
                    CUSTODY BOUNDARY
                  </span>
                  <span className="text-white">Customer BYOK / HSM</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-white/50">
                    RETENTION PROOF
                  </span>
                  <span className="text-white">1,095d / 1,460d Floor</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'usage-caps' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                USAGE &amp; HARD CIRCUIT-BREAKER CAPS
              </h3>
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                HARD SPEND &amp; VOLUME ENFORCEMENT
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="border border-white/50 bg-[#050505] p-4">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#C9A227]">
                  MONTHLY INFERENCE REQUESTS
                </p>
                <p className="mt-2 text-lg font-light uppercase tracking-[0.1em] text-white">
                  CUSTOM / NEGOTIATED
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Sovereign allocation with automated hard circuit-breaker thresholds at 80% / 95% /
                  100%.
                </p>
              </div>
              <div className="border border-white/50 bg-[#050505] p-4">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#C9A227]">
                  TOKENS &amp; REGISTRY CHECKS
                </p>
                <p className="mt-2 text-lg font-light uppercase tracking-[0.1em] text-white">
                  DEDICATED POOL
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Isolated per-tenant throughput pool with zero cross-tenant noisy-neighbor
                  contention.
                </p>
              </div>
              <div className="border border-white/50 bg-[#050505] p-4">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#C9A227]">
                  SERVICE AVAILABILITY
                </p>
                <p className="mt-2 text-lg font-light uppercase tracking-[0.1em] text-white">
                  CONTRACTUAL SLA
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Governed by your executed EXFCT Service Level Agreement and Master Services
                  Agreement.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
