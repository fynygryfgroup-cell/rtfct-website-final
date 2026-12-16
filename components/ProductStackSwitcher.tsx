"use client"
import { useState } from 'react'
import Link from 'next/link'

// Interactive 4-layer stack: pick a product layer to see where it sits in the
// request path and the Cryptographic Attestation Record (CAR) fields it seals.
interface StackLayer {
  key: string
  index: string
  name: string
  role: string
  placement: string
  timing: string
  href: string
  car: Record<string, unknown>
}

const BASE_CAR = {
  '@type': 'exfct:CryptographicAttestationRecord',
  'sha3-256': 'a8f2c1d4e9b07f3a…',
  'prev-hash': '5c0e7b21d94af6e8…',
  'vlt-retention-days': 1095,
}

const LAYERS: StackLayer[] = [
  {
    key: 'vlt',
    index: '01',
    name: 'VLT',
    role: 'The Evidentiary Storage Substrate',
    placement: 'At rest · append-only ledger beneath every product',
    timing: 'Sealed on filing; chained to the record before it',
    href: '/product/vlt',
    car: { ...BASE_CAR, layer: 'vlt', 'merkle-root': 'e41b9a07c3d2…', 'retention-basis': 'jurisdiction-aware' },
  },
  {
    key: 'record',
    index: '02',
    name: 'Record',
    role: 'Out-of-Band Inference Capture',
    placement: 'Out of band · beside the model call, not in its path',
    timing: 'Asynchronous; without runtime inference latency impact',
    href: '/product/record',
    car: { ...BASE_CAR, layer: 'record', 'model-version': 'provider/model@2026-11', 'capture-mode': 'asynchronous' },
  },
  {
    key: 'clearance',
    index: '03',
    name: 'Clearance',
    role: 'Inline Perimeter Policy Clearance Gateway',
    placement: 'Inline · reverse proxy between your app and the model provider',
    timing: 'Evaluated prior to delivery, on both prompt and completion',
    href: '/product/clearance',
    car: {
      ...BASE_CAR,
      layer: 'clearance',
      'policy-matrix': { 'pii-redaction': 'redact', 'jurisdiction-pack': 'us-co', outcome: 'allow' },
    },
  },
  {
    key: 'tribunal',
    index: '04',
    name: 'Tribunal',
    role: 'Runtime Autonomous Agent Execution Guard',
    placement: 'Inside the agent loop · between plan and action',
    timing: 'Pre-action gate: proposed tool calls are adjudicated before they execute',
    href: '/product/tribunal',
    car: {
      ...BASE_CAR,
      layer: 'tribunal',
      'policy-matrix': { 'tool-call': 'db.write', adjudication: 'hold-for-approval' },
      'causal-step': 7,
    },
  },
]

export default function ProductStackSwitcher() {
  const [active, setActive] = useState(LAYERS[0].key)
  const layer = LAYERS.find((l) => l.key === active) ?? LAYERS[0]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/50">
      <div role="tablist" aria-label="Product layers" className="lg:col-span-5 flex flex-col">
        {LAYERS.map((l) => {
          const on = l.key === active
          return (
            <button
              key={l.key}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(l.key)}
              className={`text-left px-6 py-5 border-b border-white/50 last:border-b-0 transition-colors ${
                on ? 'bg-[#050505] text-white' : 'text-white/60 hover:text-white'
              }`}
              style={{ borderLeft: `2px solid ${on ? '#C9A227' : 'transparent'}` }}
            >
              <span className="block text-[10px] tracking-[0.22em] uppercase text-[#C9A227] mb-1">Layer {l.index}</span>
              <span className="block text-lg font-light uppercase tracking-[0.08em]">{l.name}</span>
              <span className="block text-xs text-white/50 mt-1">{l.role}</span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/50 p-6 lg:p-8">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[#C9A227] mb-4">Execution Telemetry</p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div>
            <dt className="text-[10px] tracking-[0.18em] uppercase text-white/40 mb-1">Placement</dt>
            <dd className="text-sm text-white/80 leading-relaxed">{layer.placement}</dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-[0.18em] uppercase text-white/40 mb-1">Timing</dt>
            <dd className="text-sm text-white/80 leading-relaxed">{layer.timing}</dd>
          </div>
        </dl>
        <p className="text-[10px] tracking-[0.18em] uppercase text-white/40 mb-2">CAR Preview · JSON-LD</p>
        <pre className="bg-[#050505] border border-white/50 p-4 text-xs text-[#E6CE7E] overflow-x-auto leading-relaxed">
          {JSON.stringify(layer.car, null, 2)}
        </pre>
        <Link href={layer.href} className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#C9A227]">
          Explore {layer.name} <span className="opacity-50">&rarr;</span>
        </Link>
      </div>
    </div>
  )
}
