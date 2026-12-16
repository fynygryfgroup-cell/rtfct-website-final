import { PageBanner } from '@/components/templates'
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Partner Agreement — EXFCT White-Label",
  description: "Full partner terms for EXFCT White-Label cooperative distribution.",
}

const GOLD = "#C9A227"

const SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "1. Cooperative Distribution",
    body: "The White-Label program authorizes the Partner to resell EXFCT to the Partner's clients under the Partner's brand. Every client-facing interface — Portal, reports, and dashboards — carries the Partner's logo, color palette, and domain. EXFCT operates the backend process: interception, exfct generation, vault filing, and attestation export.",
  },
  {
    heading: "2. Cryptographic Perimeter",
    body: "The Cryptographic Attestation Record never leaves the EXFCT cryptographic perimeter. The Partner's clients see the Partner's brand; EXFCT operates the process. This is cooperative distribution, not infrastructure licensing and not an air-gapped deployment.",
  },
  {
    heading: "3. Co-Brand Lock",
    body: "\"Powered by EXFCT\" appears in the footer of every White-Label surface as the co-brand lock. The co-brand lock may not be removed, obscured, or altered.",
  },
  {
    heading: "4. Invoicing",
    body: "The Partner invoices the Partner's clients. EXFCT invoices the Partner. The Partner pays an annual platform fee, or a prepaid annual commitment at an invitation-only level, and every client subscription, add-on, and overage is billed to the Partner at one flat wholesale discount off the direct list price. Fees and discounts are set in the Partner Pricing Schedule, provided on application. The Partner's payment obligations do not depend on collecting from its clients.",
  },
  {
    heading: "5. Lift As We Climb",
    body: "There are three partner levels: Standard Partner (by application), Founding Partner and Global Partner (by invitation). Partner clients use the same tiers and rules as direct clients, so a client moves from Emergent to Sovereign without new terms. There are no capacity pools, usage audits, or automatic graduation triggers: a Partner may move up at any time and down at renewal.",
  },
  {
    heading: "6. Term and Termination",
    body: "This Agreement continues until terminated in accordance with its terms. Upon termination, the Partner's provisioning rights end, and the treatment of records already filed to the Vault is governed by the applicable retention floor and the client's data portability rights.",
  },
  {
    heading: "7. Trademarks",
    body: "EXFCT is a trademark of Civitas Group LLC. Nothing in this Agreement transfers ownership of either party's marks. Each party grants the other a limited license to use its marks solely as required to operate the White-Label program.",
  },
]

export default function PartnerAgreementPage() {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner size="info" eyebrow={"Agreements"} title={"Partner Agreement"} tagline={"White-Label distribution \u00b7 Civitas Group LLC"} />
      <article className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-20">
        
        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg uppercase tracking-wide mb-3" style={{ color: GOLD }}>
                {s.heading}
              </h2>
              <p className="mx-auto text-center leading-relaxed text-[#F0F0F0]/85 text-[0.9375rem]">{s.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
