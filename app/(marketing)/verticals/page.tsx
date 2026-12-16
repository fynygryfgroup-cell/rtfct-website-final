"use client"

import Link from "next/link"
import { PageBanner } from '@/components/templates'

const verticals = [
  {
    name: "Legal",
    href: "/verticals/legal",
    description: "Governance for law firms, legal departments, and discovery teams, with privilege-safe evidence and matter isolation.",
    regulations: ["ABA Model Rules", "Texas TRAIGA", "eDiscovery", "State bar ethics"],
  },
  {
    name: "Healthcare",
    href: "/verticals/healthcare",
    description: "HIPAA coverage for clinical AI, administrative systems, and patient-facing tools.",
    regulations: ["HIPAA", "HITECH", "Colorado SB 26-189", "FDA AI/ML guidance"],
  },
  {
    name: "Finance",
    href: "/verticals/finance",
    description: "SEC, FINRA, DORA, and MiFID II compliance for trading, advisory, and communication AI.",
    regulations: ["SEC Investment Advisers Act", "FINRA Rule 4511", "DORA (EU)", "MiFID II"],
  },
  {
    name: "Government",
    href: "/verticals/government",
    description: "FedRAMP path, EO 14409, and public-sector AI governance for federal, state, and municipal systems.",
    regulations: ["EO 14409", "FedRAMP path", "FISMA", "FOIA"],
  },
  {
    name: "HR",
    href: "/verticals/hr",
    description: "Employment AI compliance for hiring, evaluation, and workforce management.",
    regulations: ["Illinois AIVIA", "NYC Local Law 144", "EEOC", "California CCPA ADM"],
  },
  {
    name: "EU Standard",
    href: "/eu-coverage",
    description: "Article-by-Article EU AI Act coverage, GDPR alignment, and multi-lingual transparency.",
    regulations: ["EU AI Act", "GDPR", "Conformity assessment", "Post-market monitoring"],
  },
]

export default function VerticalsPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="section" eyebrow={"Verticals"} title={"Sector intelligence"} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/70">{"Each industry carries specific evidentiary and coverage requirements. EXFCT meets them structurally with purpose-built enforcement layers."}</p>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-montserrat text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            INTELLIGENCE LIBRARY
          </p>
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            Evidence, analysis, and architecture for each sector.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "WHITE PAPERS",
                detail: "Jurisdictional analysis and enforcement timelines.",
                href: "/resources#white-papers",
              },
              {
                label: "SECTOR BRIEFS",
                detail: "Operational exposure mapped by regulated sector.",
                href: "/resources#sector-briefs",
              },
              {
                label: "ARCHITECTURE DEEP-DIVES",
                detail: "Gateway, VLT, and deployment specifications.",
                href: "/resources#architecture-deep-dives",
              },
              {
                label: "CASE STUDIES",
                detail: "Institutional deployment patterns and outcomes.",
                href: "/resources#case-studies",
              },
            ].map((resource) => (
              <Link
                key={resource.label}
                href={resource.href}
                className="border border-prague-slate/40 p-6 transition-colors hover:border-prague-gold"
              >
                <p className="font-montserrat text-xs font-light uppercase tracking-[0.15em] text-prague-gold">
                  {resource.label}
                </p>
                <p className="mt-4 font-montserrat text-sm font-light leading-relaxed text-prague-bone/60">
                  {resource.detail}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VERTICAL CARDS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verticals.map((v) => (
              <div key={v.name} className="border border-prague-slate/30 p-8 flex flex-col">
                <h2 className="font-montserrat text-2xl font-light mb-3">{v.name}</h2>

                <p className="text-sm text-prague-bone/60 mb-6 flex-grow">
                  {v.description}
                </p>

                <div className="mb-6">
                  <p className="font-montserrat text-[10px] tracking-wider uppercase text-prague-bronze-deep mb-2">
                    PRIMARY REGULATIONS
                  </p>
                  <ul className="space-y-1">
                    {v.regulations.map((reg) => (
                      <li key={reg} className="flex items-start gap-2 text-sm text-prague-bone/50">
                        <span className="text-prague-gold mt-1 flex-shrink-0 text-[8px]">&#9679;</span>
                        {reg}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={v.href} className="prague-btn">
                  <span className="a-btn-line" />
                  OPEN ENFORCEMENT DOSSIER
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            FIND YOUR VERTICAL
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Your sector. Your coverage. Structurally covered.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether municipal, state, financial, healthcare, or legal, EXFCT Clearance provides structural coverage for industries where failure has consequences.
          </p>
          <Link href="/resources" className="prague-btn">
            <span className="a-btn-line" />
            OPEN INTELLIGENCE LIBRARY
          </Link>
        </div>
      </section>
    </main>
  )
}
