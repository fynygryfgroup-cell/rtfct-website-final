import type { Metadata } from 'next'
import PipelineInspector from '@/components/PipelineInspector'
import HowToPage, { HowToSection, HowToTerms } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Integration Path — How To — EXFCT",
  description: "Edge gateway integration: one base-URL change, inference-time policy checks, Bring Your Own Policy.",
}


export default function HowToIntegrationPathPage() {
  return (
    <HowToPage
      eyebrow="Pipeline Integration Path"
      subtitle="Technical Integration"
      title="Clearance Gateway Architecture & Inference Pipelines"
      source="/how-to/integration-path"
    >
      <HowToSection heading="Overview">
        <p>
          The biggest operational risk in AI guardrails is integration effort. EXFCT Clearance is an
          OpenAI-compatible gateway hosted on Cloudflare’s edge network: change your client’s base
          URL and every prompt and completion is checked against your policy before delivery.
        </p>
        <PipelineInspector />
      </HowToSection>

      <HowToSection heading="Why A Clearance Gateway">
        <HowToTerms
          items={[
            {
              term: 'One Base-URL Change',
              body: 'Requests pass through the EXFCT gateway on the way to your LLM provider. No agents, sidecars, or packages to install.',
            },
            {
              term: 'Measured Overhead',
              body: 'Added latency is measured per tenant and reported by the metrics endpoint, separately for the request path and background sealing.',
            },
            {
              term: 'Bring Your Own Policy (BYOP)',
              body: 'Policy rules are written in YAML or JSON. The engine evaluates each request before forwarding it to the model endpoint.',
            },
          ]}
        />
      </HowToSection>
    </HowToPage>
  )
}
