import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import FutureOfExfct from '@/components/marketing/FutureOfExfct'
import PricingCta from '@/components/marketing/PricingCta'
import WhatIsExfct from '@/components/marketing/WhatIsExfct'

export const metadata: Metadata = {
  title: 'Vision — What EXFCT Is and What It Will Become — EXFCT',
  description:
    'EXFCT today: the exfct artifact, the VLT vault, policy packs for every jurisdiction, and tamper-evident attestations in every tier. EXFCT tomorrow: Clearance GA, unified compliance intelligence, and the edge.',
}

export default function VisionPage() {
  return (
    <main className="bg-[#050505] text-white font-montserrat min-h-full">
      <PageBanner size="section" eyebrow={"Vision"} title={"What EXFCT is, and what it will become"} />
      <section className="px-8 lg:px-20 pt-16 pb-10 max-w-5xl">
        
        
        <p className="mx-auto text-center text-lg font-normal text-white/70 max-w-3xl leading-relaxed mt-6">
          Two questions decide whether a compliance platform is worth committing to: what does it
          do the day it is switched on, and what will it still be doing when the law moves. This
          page answers both.
        </p>
      </section>

      <WhatIsExfct />
      <FutureOfExfct />

      <PricingCta
        heading="Every tier carries the whole standard. Choose the volume."
        label="Explore Plans"
        secondary={{ label: 'Read the Roadmap', href: '/roadmap' }}
      />
    </main>
  )
}
