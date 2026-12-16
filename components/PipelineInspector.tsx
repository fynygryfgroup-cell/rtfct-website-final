"use client"

import { useMemo, useState } from "react"

interface Stage {
  label: string
  description: string
  m1Title: string
  m1Value: string
  m2Title: string
  m2Value: string
  json: Record<string, unknown>
  stageNumber: string
  stageName: string
  stageLatency: string
}

const stages: Stage[] = [
  {
    label: "01 // INGRESS SPECIFICATION",
    stageNumber: "01 // INGRESS",
    stageName: "App Ingress",
    stageLatency: "Your Application",
    description:
      "Your application sends the request with its existing OpenAI-compatible client. The only change is the base URL, which points at the EXFCT Clearance gateway.",
    m1Title: "Integration",
    m1Value: "Base-URL Change",
    m2Title: "Mode",
    m2Value: "Watch-Only (New Tenant)",
    json: {
      gateway: "exfct-clearance",
      client_environment: "production-us-east-1",
      mode: "AUDIT",
      tenant: "example-tenant",
    },
  },
  {
    label: "02 // GATEWAY EVALUATION",
    stageNumber: "02 // GATEWAY",
    stageName: "Policy Eval",
    stageLatency: "Pre + Post Checks",
    description:
      "The gateway evaluates the prompt against your active BYOP rule set before it reaches the model, and the completion before it reaches the user. Each decision is hashed with SHA3-256 and signed with Ed25519.",
    m1Title: "Risk Bands",
    m1Value: "Alert 30 / Hold 60 / Block 85",
    m2Title: "Policy Result",
    m2Value: "ALLOWED (Score: 12)",
    json: {
      policy_wave: "exfct-policy-wave-01",
      rules_evaluated: 42,
      phase: "pre",
      enforcement_outcome: "ALLOWED",
      risk_score: 12,
    },
  },
  {
    label: "03 // MODEL API DISPATCH",
    stageNumber: "03 // MODEL API",
    stageName: "Direct Inferences",
    stageLatency: "Forwarded",
    description:
      "Allowed requests are forwarded by the gateway to your model provider. Held requests wait for a named human reviewer; blocked requests never reach the model.",
    m1Title: "Transport Layer",
    m1Value: "TLS via Clearance Gateway",
    m2Title: "Overhead",
    m2Value: "Reported per Tenant",
    json: {
      target_provider: "AWS Bedrock",
      model_id: "claude-3-5-sonnet",
      routed_via_gateway: true,
      outcome: "allow",
    },
  },
  {
    label: "04 // ASYNCHRONOUS VLT FILING",
    stageNumber: "04 // VLT VAULT",
    stageName: "Async File",
    stageLatency: "Out-of-Band Queue",
    description:
      "The SHA3-256 artifact hash-chain is asynchronously dispatched to the VLT Vault out-of-band. The primary inference completion returns to the user without waiting for vault write confirmation.",
    m1Title: "Vault Storage",
    m1Value: "1,095-Day Retention",
    m2Title: "Filing Mode",
    m2Value: "Async Background Queue",
    json: {
      rtfct_hash:
        "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      signature_algorithm: "SHA3-256",
      vault_destination: "vlt_sovereign_primary",
      retention_anchor_days: 1095,
      vault_write_mode: "ASYNCHRONOUS_QUEUE",
    },
  },
]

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

export default function PipelineInspector() {
  const [activeIndex, setActiveIndex] = useState(0)
  const stage = stages[activeIndex]
  const highlightedJson = useMemo(() => syntaxHighlight(stage.json), [stage])

  return (
    <>
      <div className="inspector-container">
        <div className="inspector-header">
          <h2 className="inspector-title">CLEARANCE PIPELINE INSPECTOR v2.4</h2>
          <span className="status-badge">● GATEWAY ACTIVE</span>
        </div>

        <div className="pipeline-nav">
          {stages.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className={
                i === activeIndex
                  ? "pipeline-stage active"
                  : "pipeline-stage"
              }
              onClick={() => setActiveIndex(i)}
            >
              <span className="stage-number">{s.stageNumber}</span>
              <span className="stage-name">{s.stageName}</span>
              <span className="stage-latency">{s.stageLatency}</span>
            </button>
          ))}
        </div>

        <div className="inspector-body">
          <div className="panel-block">
            <span className="panel-label">{stage.label}</span>
            <p className="description-text">{stage.description}</p>

            <div className="metric-grid">
              <div className="metric-card">
                <div className="metric-title">{stage.m1Title}</div>
                <div className="metric-value">{stage.m1Value}</div>
              </div>
              <div className="metric-card">
                <div className="metric-title">{stage.m2Title}</div>
                <div className="metric-value">{stage.m2Value}</div>
              </div>
            </div>
          </div>

          <div className="panel-block">
            <span className="panel-label">CRYPTOGRAPHIC SCHEMA TELEMETRY</span>
            <pre
              className="json-viewer"
              dangerouslySetInnerHTML={{ __html: highlightedJson }}
            />
          </div>
        </div>

        <div className="inspector-footer">
          <span>CRYPTOGRAPHIC PROTOCOL: SHA3-256</span>
          <span>RETENTION ANCHOR: 1,095 DAYS</span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: INSPECTOR_CSS }} />
    </>
  )
}

const INSPECTOR_CSS = `
.inspector-container {
  --bg-color: #050505;
  --card-bg: #050505;
  --border-color: #1a1a1a;
  --gold-accent: #C9A227;
  --text-main: #FFFFFF;
  --text-muted: rgba(240, 240, 240, 0.55);
  --font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.8);
  overflow: hidden;
  color: var(--text-main);
  font-family: var(--font-family);
}

.inspector-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #050505;
}

.inspector-title {
  font-size: 11px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--gold-accent);
  margin: 0;
}

.status-badge {
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 1px;
  color: #C9A227;
  background: rgba(201, 162, 39, 0.05);
  border: 1px solid rgba(201, 162, 39, 0.2);
  padding: 4px 8px;
  border-radius: 2px;
}

.pipeline-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid var(--border-color);
  background-color: #050505;
}

.pipeline-stage {
  padding: 16px 12px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--border-color);
  color: var(--text-muted);
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: inherit;
}

.pipeline-stage:last-child {
  border-right: none;
}

.pipeline-stage.active {
  background-color: var(--card-bg);
  color: var(--text-main);
  border-bottom: 2px solid var(--gold-accent);
}

.stage-number {
  font-size: 9px;
  font-weight: 300;
  color: var(--gold-accent);
  letter-spacing: 1px;
}

.stage-name {
  font-size: 11px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.stage-latency {
  font-size: 9px;
  color: var(--text-muted);
}

.inspector-body {
  padding: 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

@media (max-width: 768px) {
  .pipeline-nav { grid-template-columns: 1fr 1fr; }
  .inspector-body { grid-template-columns: 1fr; }
}

.panel-block {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.panel-label {
  font-size: 10px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--gold-accent);
}

.description-text {
  font-size: 11px;
  font-weight: 300;
  line-height: 1.6;
  color: #F0F0F0;
  margin: 0;
}

.metric-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 8px;
}

.metric-card {
  background: #050505;
  border: 1px solid rgba(255,255,255,0.5);
  padding: 10px;
  border-radius: 2px;
}

.metric-title {
  font-size: 8px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.metric-value {
  font-size: 11px;
  color: var(--text-main);
  font-weight: 400;
}

.json-viewer {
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
}

.json-key { color: var(--gold-accent); }
.json-string { color: #F0F0F0; }
.json-number { color: #C9A227; }
.json-boolean { color: #CC5500; }

.inspector-footer {
  padding: 12px 20px;
  border-top: 1px solid var(--border-color);
  background-color: #050505;
  font-size: 9px;
  color: var(--text-muted);
  display: flex;
  justify-content: space-between;
  letter-spacing: 1px;
  text-transform: uppercase;
}
`
