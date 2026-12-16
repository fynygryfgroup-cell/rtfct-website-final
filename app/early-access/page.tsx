import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"
import { EarlyAccessForm } from "@/components/EarlyAccessForm"

export const metadata: Metadata = {
  title: "Request Early Access — EXFCT",
  description: "Request early access to EXFCT Record, Clearance and the Tribunal private preview.",
}

const GOLD = "#C9A227"

const PRODUCTS = [
  {
    name: "Record",
    body: "Every AI interaction is sealed at the moment it occurs into a tamper-evident, independently verifiable record, held in an append-only vault for 1,095 days.",
  },
  {
    name: "Clearance",
    body: "Governance at the perimeter. Watch records and flags, Review holds risky messages for a human, and Block stops violations or redacts sensitive data before they leave.",
  },
  {
    name: "Tribunal",
    body: "Governance at the agent decision point: each tool call, data access and autonomous action is checked before it runs. In private preview with design partners.",
  },
]

export default function EarlyAccessPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Early Access" title="Request Early Access" tagline="Join the first deployments">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <section className="space-y-6 text-base font-normal leading-relaxed text-white/70">
          <h2 className="text-2xl font-light uppercase tracking-[0.18em]" style={{ color: GOLD }}>What is EXFCT</h2>
          <p>
            EXFCT is evidence infrastructure for AI. When regulators, auditors or opposing counsel ask what your AI
            systems did, EXFCT gives you a cryptographic record of every interaction, not a policy document.
          </p>
          <div className="space-y-5">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="border-l pl-5" style={{ borderColor: "rgba(255,255,255,0.5)" }}>
                <p className="mb-1 text-sm uppercase tracking-[0.18em] text-white">{p.name}</p>
                <p className="text-sm">{p.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-6">
          <h2 className="text-2xl font-light uppercase tracking-[0.18em]" style={{ color: GOLD }}>Request Access</h2>
          <p className="text-base font-normal leading-relaxed text-white/70">
            We are onboarding a limited number of organisations onto Record and Clearance, and selecting design
            partners for the Tribunal private preview. Tell us about your AI systems and we will reply directly.
          </p>
          <EarlyAccessForm />
        </section>
      </div>
    </InfoPage>
  )
}
