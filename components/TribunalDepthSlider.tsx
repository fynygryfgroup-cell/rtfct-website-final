"use client"
import { useState } from 'react'

// Tribunal causal-chain depth slider: causal steps and concurrent agent threads
// select the governance layer (Observe / Enforce / Orchestrate).
const MAX_STEPS = 30
const MAX_THREADS = 60

const LAYERS = [
  {
    key: 'observe',
    name: 'Observe',
    tier: 'Firm · $3,500/mo',
    range: '1–6 steps · up to 10 threads',
    body: 'Passive causal-graph reconstruction and anomaly telemetry for human-in-the-loop agents.',
  },
  {
    key: 'enforce',
    name: 'Enforce',
    tier: 'Enterprise · $5,000/mo',
    range: '7–20 steps · 11–50 threads',
    body: 'Active inline pre-action gating and human-approval holds for semi-autonomous agents.',
  },
  {
    key: 'orchestrate',
    name: 'Orchestrate',
    tier: 'Sovereign · Included',
    range: '21+ steps · 51+ threads',
    body: 'Full multi-agent causal graph governance across branching sub-agent delegations and dedicated single-tenant control planes.',
  },
] as const

const MODES = [
  { key: 'retrospective', name: 'Retrospective', body: 'Reconstructs the full causal chain of a completed agent run from its sealed record.' },
  { key: 'real-time', name: 'Real-time', body: 'Evaluates each step while the agent loop runs and flags anomalies as they occur.' },
  { key: 'pre-execution', name: 'Pre-execution', body: 'Gates each proposed tool call, write, or delegation before it executes.' },
] as const

const layerIndex = (steps: number, threads: number) => {
  const bySteps = steps <= 6 ? 0 : steps <= 20 ? 1 : 2
  const byThreads = threads <= 10 ? 0 : threads <= 50 ? 1 : 2
  return Math.max(bySteps, byThreads)
}

const label = (n: number, max: number) => (n >= max ? `${max}+` : String(n))

export default function TribunalDepthSlider() {
  const [steps, setSteps] = useState(4)
  const [threads, setThreads] = useState(6)
  const [mode, setMode] = useState<string>(MODES[2].key)
  const active = layerIndex(steps, threads)

  return (
    <div className="border border-white/50">
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-white/50">
        <Range id="tribunal-steps" label="Causal steps (P95)" value={steps} max={MAX_STEPS} onChange={setSteps} />
        <Range id="tribunal-threads" label="Concurrent agent threads" value={threads} max={MAX_THREADS} onChange={setThreads} border />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {LAYERS.map((l, i) => {
          const on = i === active
          return (
            <div
              key={l.key}
              aria-current={on ? 'true' : undefined}
              className={`p-6 border-b md:border-b-0 md:border-l first:md:border-l-0 border-white/50 transition-colors ${
                on ? 'bg-[#050505]' : 'opacity-50'
              }`}
              style={{ borderTop: `2px solid ${on ? '#C9A227' : 'transparent'}` }}
            >
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C9A227] mb-2">Layer {i + 1}</p>
              <p className="text-xl font-light uppercase tracking-[0.08em] text-white mb-1">{l.name}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-white/70 mb-4">{l.tier}</p>
              <p className="text-xs text-white/50 mb-3">{l.range}</p>
              <p className="text-sm text-white/70 leading-relaxed">{l.body}</p>
            </div>
          )
        })}
      </div>

      <div className="border-t border-white/50 p-6">
        <p className="text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">Mode · how Tribunal runs</p>
        <div role="radiogroup" aria-label="Tribunal mode" className="flex flex-wrap gap-2 mb-4">
          {MODES.map((m) => (
            <button
              key={m.key}
              role="radio"
              aria-checked={mode === m.key}
              onClick={() => setMode(m.key)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.15em] border transition-colors ${
                mode === m.key ? 'border-[#C9A227] text-[#C9A227]' : 'border-white/50 text-white/60 hover:text-white'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
        <p className="text-sm text-white/70 leading-relaxed">{MODES.find((m) => m.key === mode)?.body}</p>
      </div>
    </div>
  )
}

function Range({
  id,
  label: text,
  value,
  max,
  onChange,
  border,
}: {
  id: string
  label: string
  value: number
  max: number
  onChange: (n: number) => void
  border?: boolean
}) {
  return (
    <div className={`p-6 ${border ? 'border-t md:border-t-0 md:border-l border-white/50' : ''}`}>
      <div className="flex items-baseline justify-between mb-4">
        <label htmlFor={id} className="text-[10px] tracking-[0.22em] uppercase text-white/60">
          {text}
        </label>
        <span className="text-2xl font-light text-white tabular-nums">{label(value, max)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={1}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#C9A227]"
      />
    </div>
  )
}
