import { Button } from '@/components/standard'
import { PageBanner } from '@/components/templates'

// Jurisdictions above-the-fold: the T1 Landing banner. Pure presentational
// markup so the opening slider's §3 "torn photograph" transition can clone it
// into its two panels and hand off seamlessly.
export default function JurisdictionsHero() {
  return (
    <PageBanner
      size="section"
      eyebrow="The Global Patchwork"
      title="Six Jurisdictional Regimes"
      tagline="EU AI Act · US federal rules · Fifty state laws"
      actions={
        <>
          <Button href="/exposure">Calculate Risk</Button>
          <Button href="/coverage" secondary>Regulatory Feed</Button>
        </>
      }
    />
  )
}
