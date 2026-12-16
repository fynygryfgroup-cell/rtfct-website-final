import { Band, Button, Cards, Closing, Heading, KeySquares, Detail, Plate, Row, Split, Status, Table } from '@/components/standard'

export default function SpecimenDetail() {
  return (
    <Detail eyebrow="Template T2 · Detail" title="Clearance" tagline="The enforcement gateway" status="Available · Starts in watch mode" actions={<><Button href="/plans">See pricing</Button><Button href="/contact" secondary>Talk to us</Button></>}>
      <Band>
        <KeySquares
          items={[
            { label: 'Sold as', value: '+ tier', note: 'An overlay on every Record plan.' },
            { label: 'From', value: '$44,000 / yr' },
            { label: 'Modes', value: 'Watch · Review · Block', note: 'Switched per rule.' },
            { label: 'Signature', value: 'SHA3-256' },
          ]}
        />
      </Band>

      <Band>
        <Split
          main={
            <>
              <Heading
                eyebrow="What is Clearance"
                title="The enforcement gateway"
                lede="Clearance sits between your applications and AI systems as a transparent enforcement layer. Every inference request passes through it and is evaluated against your coverage policy matrix in real time."
              />
              <div className="std-actions mt-12 flex flex-wrap justify-center gap-[50px]">
                <Button href="/plans">See pricing</Button>
                <Button href="#how" secondary>See the architecture</Button>
              </div>
            </>
          }
          side={<Plate src="/assets/slides/slide-04.webp" alt="" />}
        />
      </Band>

      <Row label="Overview">
        <p>Every inference request is logged to the VLT with a cryptographic signature and forwarded, whether it is allowed or held for review. Every interaction generates a tamper-evident evidentiary artifact.</p>
      </Row>
      <Row label="How it works">
        <p><span className="text-[#C9A227]">01 Intercept.</span> Every request is intercepted before it reaches the AI system.</p>
        <p><span className="text-[#C9A227]">02 Evaluate.</span> Jurisdiction-specific rules resolve at inference time.</p>
        <p><span className="text-[#C9A227]">03 Log and forward.</span> The artifact is created regardless of the outcome.</p>
      </Row>

      <Band id="how">
        <Heading eyebrow="Policy matrix" title="Enforcement dates, not risk maps" />
        <div className="mt-16">
          <Table
            columns={['Wave', 'Effective', 'Obligation', 'Status']}
            rows={[
              ['EU Article 50', 'Aug 2, 2026', 'Transparency for AI-generated content', <Status key="a">In force</Status>],
              ['US state ADMT', 'Jan 1, 2027', 'Notice, disclosure and opt-out for consequential decisions', 'Scheduled'],
              ['EU Annex III', 'Dec 2, 2027', 'High-risk system obligations', <span key="c">Scheduled</span>],
            ]}
          />
        </div>
      </Band>

      <Band>
        <Heading eyebrow="Why Clearance" title="Not parity. Intercept." />
        <div className="mt-16">
          <Cards
            columns={2}
            items={[
              { eyebrow: 'Toxic asset detection', title: 'If it is not in the VLT, it is a toxic asset', body: 'Every shadow AI call is an evidentiary hole a regulator will find.' },
              { eyebrow: 'The jurisdictional engine', title: 'We map enforcement dates', body: 'Every policy is pinned to a statutory deadline, not a best-practice framework.' },
              { eyebrow: 'Forensic relay', title: 'One-click export to your SIEM', body: 'Splunk, Sentinel, Datadog.' },
              { eyebrow: 'Proof of chain', title: 'We sign the whole chain', body: 'Every request, evaluation and policy version, cryptographically sealed.' },
            ]}
          />
        </div>
      </Band>

      <Closing eyebrow="Activate" title="Deploy inference-time enforcement" actions={<><Button href="/contact">Get started</Button><Button href="/plans" secondary>See plans</Button></>} />
    </Detail>
  )
}
