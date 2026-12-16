import { Band, Button, Cards, Closing, Heading, KeySquares, Landing, Plate, Splits } from '@/components/standard'
import LatticePanel from '@/components/LatticePanel'

export default function SpecimenLanding() {
  return (
    <Landing
      eyebrow="Template T1 · Landing"
      title="The structural layer for AI coverage"
      tagline="Record · Clearance · Tribunal · VLT"
      image="/assets/slides/slide-01.webp"
      actions={
        <>
          <Button href="/plans">See plans</Button>
          <Button href="/exposure" secondary>Calculate exposure</Button>
        </>
      }
    >
      <Band>
        <KeySquares
          items={[
            { label: 'Signature', value: 'SHA3-256', note: 'Every request, response and policy evaluation sealed.' },
            { label: 'Retention', value: '1,095 days', note: 'Immutable storage in the VLT.' },
            { label: 'Record from', value: '$24,000 / yr', note: 'Five tiers, every jurisdiction.' },
            { label: 'Clearance', value: 'Available', status: true, note: 'Starts in watch mode.' },
          ]}
        />
      </Band>

      <Band>
        <Heading eyebrow="The product suite" title="Four products, one evidentiary chain" lede="Each card opens a T2 detail page." />
        <div className="mt-16">
          <Cards
            items={[
              { eyebrow: 'Product 01', title: 'Record', body: 'Captures every inference and writes it to the VLT with a cryptographic signature.', href: '/product/record', status: 'Available' },
              { eyebrow: 'Product 02', title: 'Clearance', body: 'The enforcement gateway between your applications and AI systems.', href: '/product/clearance', status: 'Available' },
              { eyebrow: 'Product 03', title: 'Tribunal', body: 'Human review of held requests, with every ruling written back to the record.', href: '/product/tribunal', status: 'Roadmap' },
              { eyebrow: 'Product 04', title: 'VLT', body: 'Verified Ledger Trail: tamper-evident, 1,095-day evidence storage.', href: '/product/vlt' },
              { eyebrow: 'Product 05', title: 'exfct', body: 'The policy packs: jurisdiction-specific rules pinned to statutory deadlines.', href: '/product/exfct' },
              { eyebrow: 'Product 06', title: 'Forensic relay', body: 'One-click export of the evidentiary chain to Splunk, Sentinel or Datadog.', href: '/product/forensic' },
            ]}
          />
        </div>
      </Band>

      <Band>
        <Splits
          items={[
            {
              main: (
                <>
                  <Heading eyebrow="65 / 35 · straight" title="From passive records to active enforcement" lede="The shift from documentation to prevention is the threshold every enterprise must cross. Text takes 65%, the visual 35%. Headings, copy and buttons are centred in the column." />
                  <div className="mt-12 flex justify-center"><Button href="/product/clearance">See Clearance</Button></div>
                </>
              ),
              side: <Plate src="/assets/slides/slide-03.webp" alt="" />,
            },
            {
              main: (
                <>
                  <Heading eyebrow="65 / 35 · alternating" title="The record is the foundation" lede="The next split flips automatically, so a run of splits alternates left and right without any per-page code." />
                  <div className="mt-12 flex justify-center"><Button href="/product/vlt">See the VLT</Button></div>
                </>
              ),
              side: <div className="absolute inset-0 overflow-hidden"><LatticePanel /></div>,
            },
            {
              main: (
                <>
                  <Heading eyebrow="65 / 35 · straight" title="Every wave gets a versioned policy package" lede="Coverage as infrastructure, not documentation." />
                  <div className="mt-12 flex justify-center"><Button href="/coverage">See coverage</Button></div>
                </>
              ),
              side: <Plate src="/assets/slides/slide-07.webp" alt="" />,
            },
          ]}
        />
      </Band>

      <Closing
        eyebrow="Activate"
        title="Deploy inference-time enforcement"
        lede="Start in watch mode, see what it would catch, then switch on review or blocking per rule."
        actions={<Button href="/contact">Get started</Button>}
      />
    </Landing>
  )
}
