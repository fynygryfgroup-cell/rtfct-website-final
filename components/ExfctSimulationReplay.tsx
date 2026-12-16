"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import fixtures from "@/data/simulationFixtures.json"

type TraceResult = "PASS" | "FLAG" | "FAIL"
type VerdictTone = "block" | "hold"
type Phase = "idle" | "running" | "complete"

interface TraceStep {
  code: string
  label: string
  detail: string
  result: TraceResult
}

interface CorpusEntry {
  id: string
  citation: string
}

interface Receipt {
  receiptId: string
  timestampUtc: string
  payloadSha256: string
  hashAlgorithm: string
  retentionClass: string
  governanceMode: string
  verdict: string
  corpusIds: string[]
  deploymentLayer: string
  sample: boolean
}

interface Scenario {
  id: string
  stageNumber: string
  name: string
  title: string
  products: string[]
  deploymentLayer: string
  governance: string
  latencyMs: number
  verdict: string
  verdictTone: VerdictTone
  verdictPoint: string
  corpus: CorpusEntry[]
  payload: Record<string, unknown>
  trace: TraceStep[]
  explanation: string
  receipt: Receipt
}

const scenarios = fixtures.scenarios as Scenario[]
const STEP_INTERVAL_MS = 150

function syntaxHighlight(json: Record<string, unknown>) {
  const serialized = JSON.stringify(json, null, 2)
  return serialized.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
    (match: string) => {
      let cls = "json-number"
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = "json-key"
        } else {
          cls = "json-string"
        }
      } else if (/true|false/.test(match)) {
        cls = "json-boolean"
      }
      return `<span class="${cls}">${match}</span>`
    }
  )
}

function truncateHash(hash: string) {
  return `${hash.slice(0, 16)}…${hash.slice(-8)}`
}

function downloadReceipt(scenario: Scenario) {
  const body = JSON.stringify(
    { scenario: scenario.title, ...scenario.receipt },
    null,
    2
  )
  const url = URL.createObjectURL(new Blob([body], { type: "application/json" }))
  const a = document.createElement("a")
  a.href = url
  a.download = `exfct-sample-receipt-${scenario.receipt.receiptId}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function ExfctSimulationReplay() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>("idle")
  const [revealed, setRevealed] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const scenario = scenarios[activeIndex]
  const highlightedJson = useMemo(
    () => syntaxHighlight(scenario.payload),
    [scenario]
  )

  const stopTimer = () => {
    if (timer.current) {
      clearInterval(timer.current)
      timer.current = null
    }
  }

  useEffect(() => stopTimer, [])

  const selectScenario = (i: number) => {
    stopTimer()
    setActiveIndex(i)
    setPhase("idle")
    setRevealed(0)
  }

  const runReplay = () => {
    stopTimer()
    const total = scenario.trace.length
    let count = 0
    setRevealed(0)
    setPhase("running")
    timer.current = setInterval(() => {
      count += 1
      setRevealed(count)
      if (count >= total) {
        stopTimer()
        setPhase("complete")
      }
    }, STEP_INTERVAL_MS)
  }

  const running = phase === "running"
  const complete = phase === "complete"
  const badge = running
    ? "● REPLAYING"
    : complete
      ? "● RECEIPT SEALED"
      : "● STANDBY"

  return (
    <>
      <div className="replay-container">
        <div className="inspector-header">
          <h2 className="inspector-title">EXFCT SIMULATION REPLAY</h2>
          <span className={complete ? "status-badge tone-sealed" : "status-badge"}>
            {badge}
          </span>
        </div>

        <div className="pipeline-nav">
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={
                i === activeIndex ? "pipeline-stage active" : "pipeline-stage"
              }
              onClick={() => selectScenario(i)}
              disabled={running}
              aria-pressed={i === activeIndex}
            >
              <span className="stage-number">{s.stageNumber}</span>
              <span className="stage-name">{s.name}</span>
              <span className="stage-latency">
                {s.products.join(" + ")} · {s.latencyMs}ms
              </span>
            </button>
          ))}
          <div className="run-cell">
            <button
              type="button"
              className="run-button"
              onClick={runReplay}
              disabled={running}
            >
              {running ? "REPLAYING…" : complete ? "RUN AGAIN" : "RUN REPLAY"}
            </button>
          </div>
        </div>

        <div className="scenario-strip">
          <span>{scenario.title}</span>
          <span>{scenario.products.join(" + ")}</span>
        </div>

        <div className="replay-body">
          <div className="panel-block">
            <span className="panel-label">SUBJECT PAYLOAD &amp; EXECUTION CONTEXT</span>
            <div className="metric-grid">
              <div className="metric-card">
                <div className="metric-title">Deployment Layer</div>
                <div className="metric-value">{scenario.deploymentLayer}</div>
              </div>
              <div className="metric-card">
                <div className="metric-title">Governance</div>
                <div className="metric-value">{scenario.governance}</div>
              </div>
            </div>
            <pre
              className="json-viewer"
              dangerouslySetInnerHTML={{ __html: highlightedJson }}
            />
          </div>

          <div className="panel-block">
            <span className="panel-label">UDBP COMPARATOR &amp; ENFORCEMENT VERDICT</span>
            {phase === "idle" ? (
              <div className="standby">
                <span className="standby-title">COMPARATOR STANDBY</span>
                <span>Select a scenario and run the replay to step through the evaluation.</span>
              </div>
            ) : (
              <>
                <div className="engine-line">
                  ACTIVE ENGINE: UDBP COMPARATOR — INTERCEPT MODE
                </div>
                <div className="metric-card">
                  <div className="metric-title">Loaded Corpus</div>
                  <ul className="corpus-list">
                    {scenario.corpus.map((c) => (
                      <li key={c.id}>
                        <span className="corpus-id">{c.id}</span>
                        <span className="corpus-citation">{c.citation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <ol className="trace-list" aria-live="polite">
                  {scenario.trace.slice(0, revealed).map((t) => (
                    <li key={t.code} className="trace-step">
                      <span className="trace-code">{t.code}</span>
                      <span className="trace-text">
                        <span className="trace-label">{t.label}</span>
                        <span className="trace-detail">{t.detail}</span>
                      </span>
                      <span className={`trace-result result-${t.result.toLowerCase()}`}>
                        {t.result}
                      </span>
                    </li>
                  ))}
                </ol>
                {complete && (
                  <>
                    <div className="metric-grid">
                      <div className="metric-card">
                        <div className="metric-title">Evaluation Latency</div>
                        <div className="metric-value">{scenario.latencyMs}ms</div>
                      </div>
                      <div className="metric-card">
                        <div className="metric-title">Enforcement Point</div>
                        <div className="metric-value">{scenario.verdictPoint}</div>
                      </div>
                    </div>
                    <div className={`verdict-block tone-${scenario.verdictTone}`}>
                      <span className={`status-badge tone-${scenario.verdictTone}`}>
                        ● {scenario.verdict}
                      </span>
                      <span className="verdict-title">ACTION HALTED BEFORE EXECUTION</span>
                      <p className="description-text">{scenario.explanation}</p>
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          <div className={complete ? "panel-block" : "panel-block dimmed"}>
            <span className="panel-label">SEALED SOVEREIGN VLT RECEIPT</span>
            <dl className="receipt-list">
              <div className="metric-card">
                <dt className="metric-title">Receipt ID</dt>
                <dd className="metric-value">
                  {complete ? scenario.receipt.receiptId : "— PENDING —"}
                </dd>
              </div>
              <div className="metric-card">
                <dt className="metric-title">Timestamp (UTC)</dt>
                <dd className="metric-value">
                  {complete ? scenario.receipt.timestampUtc : "— PENDING —"}
                </dd>
              </div>
              <div className="metric-card">
                <dt className="metric-title">Payload {scenario.receipt.hashAlgorithm}</dt>
                <dd className="metric-value" title={complete ? scenario.receipt.payloadSha256 : undefined}>
                  {complete ? truncateHash(scenario.receipt.payloadSha256) : "— PENDING —"}
                </dd>
              </div>
              <div className="metric-card">
                <dt className="metric-title">Retention Class</dt>
                <dd className="metric-value">
                  {complete ? scenario.receipt.retentionClass : "— PENDING —"}
                </dd>
              </div>
              <div className="metric-card">
                <dt className="metric-title">Governance Mode</dt>
                <dd className="metric-value">
                  {complete ? scenario.receipt.governanceMode : "— PENDING —"}
                </dd>
              </div>
            </dl>
            {complete && (
              <span className="status-badge tone-sealed receipt-badge">● SEALED</span>
            )}
            <button
              type="button"
              className="download-button"
              onClick={() => downloadReceipt(scenario)}
              disabled={!complete}
            >
              DOWNLOAD SAMPLE AUDIT RECEIPT (.JSON)
            </button>
          </div>
        </div>

        <div className="bridge">
          <div className="bridge-copy">
            <h3 className="bridge-title">TEST AGAINST YOUR OWN TRAFFIC</h3>
            <p className="description-text">
              Ready to evaluate Clearance, Tribunal, and Record against your staging endpoints or
              custom corporate policy corpus? Request a scoped 5-day pilot evaluation.
            </p>
          </div>
          <div className="bridge-actions">
            <Link href="/contact" className="prague-btn">
              <span className="a-btn-line" />
              REQUEST 5-DAY PILOT EVALUATION
              <span className="opacity-50">&rarr;</span>
            </Link>
            <Link href="/plans" className="prague-btn-bone">
              <span className="a-btn-line" />
              EXPLORE TIERS &amp; PRICING
              <span className="opacity-50">&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="inspector-footer">
          <span>SIMULATED REPLAY · STATIC SAMPLE FIXTURES</span>
          <span>RETENTION ANCHOR: 1,095 DAYS</span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: REPLAY_CSS }} />
    </>
  )
}

const REPLAY_CSS = `
.replay-container {
  --bg-color: #050505;
  --card-bg: #050505;
  --border-color: #1a1a1a;
  --gold-accent: #C9A227;
  --text-main: #FFFFFF;
  --text-muted: rgba(240, 240, 240, 0.55);
  --alert-red: #C94A4A;
  --hold-orange: #CC5500;
  --sealed-green: #4A9A6A;
  --font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  width: 100%;
  margin: 0 auto;
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.8);
  overflow: hidden;
  color: var(--text-main);
  font-family: var(--font-family);
  text-align: left;
}

.replay-container .inspector-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  background-color: #050505;
}

.replay-container .inspector-title {
  font-size: 11px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--gold-accent);
  margin: 0;
}

.replay-container .status-badge {
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 1px;
  color: #C9A227;
  background: rgba(201, 162, 39, 0.05);
  border: 1px solid rgba(201, 162, 39, 0.2);
  padding: 4px 8px;
  border-radius: 2px;
  white-space: nowrap;
  align-self: flex-start;
}

.replay-container .status-badge.tone-block {
  color: var(--alert-red);
  background: rgba(201, 74, 74, 0.06);
  border-color: rgba(201, 74, 74, 0.3);
}

.replay-container .status-badge.tone-hold {
  color: var(--hold-orange);
  background: rgba(204, 85, 0, 0.06);
  border-color: rgba(204, 85, 0, 0.3);
}

.replay-container .status-badge.tone-sealed {
  color: var(--sealed-green);
  background: rgba(74, 154, 106, 0.06);
  border-color: rgba(74, 154, 106, 0.3);
}

.replay-container .pipeline-nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr) auto;
  border-bottom: 1px solid var(--border-color);
  background-color: #050505;
}

.replay-container .pipeline-stage {
  padding: 16px 12px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--border-color);
  border-bottom: 2px solid transparent;
  color: var(--text-muted);
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: inherit;
}

.replay-container .pipeline-stage:disabled { cursor: not-allowed; }

.replay-container .pipeline-stage.active {
  background-color: var(--card-bg);
  color: var(--text-main);
  border-bottom: 2px solid var(--gold-accent);
}

.replay-container .stage-number {
  font-size: 9px;
  font-weight: 300;
  color: var(--gold-accent);
  letter-spacing: 1px;
}

.replay-container .stage-name {
  font-size: 11px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.replay-container .stage-latency {
  font-size: 9px;
  color: var(--text-muted);
}

.replay-container .run-cell {
  display: flex;
  align-items: center;
  padding: 12px 16px;
}

.replay-container .run-button,
.replay-container .download-button {
  font-family: inherit;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #050505;
  background: var(--gold-accent);
  border: 1px solid var(--gold-accent);
  border-radius: 2px;
  padding: 12px 18px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.replay-container .run-button:hover:not(:disabled),
.replay-container .download-button:hover:not(:disabled) {
  background: transparent;
  color: var(--gold-accent);
}

.replay-container .download-button {
  color: var(--gold-accent);
  background: transparent;
  white-space: normal;
}

.replay-container .download-button:hover:not(:disabled) {
  background: rgba(201, 162, 39, 0.08);
}

.replay-container .run-button:disabled,
.replay-container .download-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.replay-container .scenario-strip {
  padding: 10px 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 9px;
  font-weight: 300;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-muted);
}

.replay-container .replay-body {
  padding: 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.replay-container .panel-block {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  transition: opacity 0.3s ease;
}

.replay-container .panel-block.dimmed { opacity: 0.4; }

.replay-container .panel-label {
  font-size: 10px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--gold-accent);
}

.replay-container .description-text {
  font-size: 11px;
  font-weight: 300;
  line-height: 1.6;
  color: #F0F0F0;
  margin: 0;
}

.replay-container .metric-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.replay-container .metric-card {
  background: #050505;
  border: 1px solid rgba(255,255,255,0.5);
  padding: 10px;
  border-radius: 2px;
  margin: 0;
}

.replay-container .metric-title {
  font-size: 8px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.replay-container .metric-value {
  font-size: 11px;
  color: var(--text-main);
  font-weight: 400;
  margin: 0;
  overflow-wrap: anywhere;
}

.replay-container .json-viewer {
  background-color: #050505;
  border: 1px solid var(--border-color);
  padding: 16px;
  font-family: var(--font-family);
  font-size: 10px;
  line-height: 1.5;
  color: rgba(240, 240, 240, 0.65);
  overflow-x: auto;
  border-radius: 2px;
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.replay-container .json-key { color: var(--gold-accent); }
.replay-container .json-string { color: #F0F0F0; }
.replay-container .json-number { color: #C9A227; }
.replay-container .json-boolean { color: #CC5500; }

.replay-container .standby {
  border: 1px dashed var(--border-color);
  border-radius: 2px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 11px;
  font-weight: 300;
  line-height: 1.6;
  color: var(--text-muted);
}

.replay-container .standby-title,
.replay-container .engine-line {
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-main);
}

.replay-container .corpus-list,
.replay-container .trace-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.replay-container .corpus-list li {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.replay-container .corpus-id {
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 1px;
  color: var(--gold-accent);
}

.replay-container .corpus-citation {
  font-size: 10px;
  font-weight: 300;
  color: var(--text-muted);
}

.replay-container .trace-step {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 10px;
  align-items: start;
  padding: 8px 0;
  border-top: 1px solid var(--border-color);
  animation: replay-step-in 0.2s ease;
}

@keyframes replay-step-in {
  from { opacity: 0; transform: translateY(2px); }
  to { opacity: 1; transform: none; }
}

.replay-container .trace-code {
  font-size: 9px;
  font-weight: 300;
  letter-spacing: 1px;
  color: var(--gold-accent);
}

.replay-container .trace-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.replay-container .trace-label {
  font-size: 10px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.replay-container .trace-detail {
  font-size: 10px;
  font-weight: 300;
  line-height: 1.5;
  color: var(--text-muted);
}

.replay-container .trace-result {
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 1px;
  color: var(--text-muted);
}

.replay-container .result-flag { color: var(--hold-orange); }
.replay-container .result-fail { color: var(--alert-red); }

.replay-container .verdict-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid var(--border-color);
  border-left: 2px solid var(--alert-red);
  border-radius: 2px;
  background: #1A0A0A;
}

.replay-container .verdict-block.tone-hold { border-left-color: var(--hold-orange); }

.replay-container .verdict-title {
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--text-main);
}

.replay-container .receipt-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
}

.replay-container .receipt-badge { align-self: flex-start; }

.replay-container .bridge {
  padding: 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.replay-container .bridge-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 520px;
}

.replay-container .bridge-title {
  font-size: 11px;
  font-weight: 300;
  letter-spacing: 2px;
  color: var(--gold-accent);
  margin: 0;
}

.replay-container .bridge-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.replay-container .inspector-footer {
  padding: 12px 20px;
  border-top: 1px solid var(--border-color);
  background-color: #050505;
  font-size: 9px;
  color: var(--text-muted);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

@media (max-width: 768px) {
  .replay-container .pipeline-nav { grid-template-columns: 1fr; }
  .replay-container .pipeline-stage { border-right: none; border-top: 1px solid var(--border-color); }
  .replay-container .pipeline-stage:first-child { border-top: none; }
  .replay-container .run-cell { border-top: 1px solid var(--border-color); }
  .replay-container .run-button { width: 100%; }
  .replay-container .replay-body { grid-template-columns: 1fr; }
  .replay-container .scenario-strip,
  .replay-container .inspector-footer { flex-direction: column; }
}
`
