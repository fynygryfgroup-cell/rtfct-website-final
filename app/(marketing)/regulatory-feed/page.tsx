"use client"
import { ContextRule } from '@/components/standard'

import { useState } from "react"
import Link from "next/link"
import { PageBanner } from "@/components/templates"

type FeedRegion = "ALL" | "US FEDERAL" | "US STATE" | "EU & UK"

interface FeedItem {
  id: string
  date: string
  region: Exclude<FeedRegion, "ALL">
  status: string
  title: string
  summary: string
  controls: string
  href: string
}

const FEED_ITEMS: FeedItem[] = [
  {
    id: "co-sb26-189",
    date: "JAN 01, 2027",
    region: "US STATE",
    status: "IMMINENT · WAVE 3",
    title: "Colorado SB 26-189 — Consequential ADMT Notice & Opt-Out",
    summary:
      "Replaces repealed SB 24-205 with statutory notice, pre-decision disclosure, and human-review opt-out obligations for consequential automated decisions.",
    controls: "Clearance (+) Decision Gates + Tribunal Causal Audit + VLT",
    href: "/coverage/us",
  },
  {
    id: "eu-art50",
    date: "AUG 02, 2026",
    region: "EU & UK",
    status: "IN FORCE · WAVE 2",
    title: "EU AI Act Article 50 — Transparency & Watermarking Obligations",
    summary:
      "Mandatory disclosure for AI systems interacting directly with natural persons and Cryptographic Attestation Record provenance marking for synthetic outputs.",
    controls: "Clearance (+) Inline Provenance Tagging + VLT Attestation",
    href: "/coverage/eu",
  },
  {
    id: "ca-sb942",
    date: "AUG 02, 2026",
    region: "US STATE",
    status: "IN FORCE · WAVE 2",
    title: "California SB 942 — AI Content Provenance & Disclosure",
    summary:
      "Requires provenance metadata and latent/manifest disclosures for covered generative AI systems operating in California.",
    controls: "Clearance (+) Inline Provenance Tagging + VLT",
    href: "/coverage/us",
  },
  {
    id: "eo-14409",
    date: "JUN 02, 2026",
    region: "US FEDERAL",
    status: "IN FORCE",
    title: "Trump Executive Order 14409 — Federal AI Security & Cyber Defense",
    summary:
      "Establishes covered frontier model review and federal AI cyber defense standards paired with NIST AI RMF governance controls.",
    controls: "Sovereign Single-Tenant Architecture + Tribunal + VLT",
    href: "/verticals/government",
  },
  {
    id: "wave-1-us",
    date: "JAN 01, 2026",
    region: "US STATE",
    status: "IN FORCE · WAVE 1",
    title: "California AB 2013, Illinois HB 3773 & Updated CCPA ADMT",
    summary:
      "Active training-data transparency, employment AI applicant notice, and 1,460-day California automated employment record retention.",
    controls: "Record + VLT (1,095d / 1,460d) + Clearance (+)",
    href: "/verticals/human-resources",
  },
  {
    id: "eu-annex3",
    date: "DEC 02, 2027",
    region: "EU & UK",
    status: "SCHEDULED · WAVE 4",
    title: "EU AI Act Annex III — High-Risk AI Operator Obligations",
    summary:
      "Full Article 12 automatic logging, Article 14 human oversight, and conformity documentation under Regulation (EU) 2026/1744.",
    controls: "Clearance (+) + Tribunal (Observe / Enforce / Orchestrate) + VLT",
    href: "/coverage/eu",
  },
]

const REGIONS: FeedRegion[] = ["ALL", "US FEDERAL", "US STATE", "EU & UK"]

export default function RegulatoryFeedPage(): JSX.Element {
  const [region, setRegion] = useState<FeedRegion>("ALL")
  const visible = region === "ALL" ? FEED_ITEMS : FEED_ITEMS.filter((i) => i.region === region)

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner
        size="sub"
        eyebrow="ENFORCEMENT"
        title="REGULATORY FEED"
        tagline="Filterable statutory docket tracking active and scheduled AI enforcement waves"
      />

      <section className="px-8 py-14 lg:px-20">
        <ContextRule className="mx-auto mb-16 max-w-5xl" />
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/50 pb-6">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter regulatory feed">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={region === r}
                  onClick={() => setRegion(r)}
                  className={`border px-3 py-2 text-[10px] font-light uppercase tracking-[0.16em] transition-colors ${
                    region === r
                      ? "border-[#C9A227] bg-[#050505] text-[#C9A227]"
                      : "border-white/50 bg-[#050505] text-white/65 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <Link href="/resources/docket" className="text-xs uppercase tracking-[0.16em] text-[#C9A227] hover:text-white">
              OPEN ENFORCEMENT DOCKET →
            </Link>
          </div>

          <div className="space-y-4">
            {visible.map((item) => (
              <article key={item.id} className="border border-white/50 bg-[#050505] p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-4 text-[10px] font-light uppercase tracking-[0.18em]">
                  <span className="text-[#C9A227]">{item.status}</span>
                  <span className="text-white/50">{item.date}</span>
                  <span className="text-white/50">{item.region}</span>
                </div>
                <h2 className="text-lg font-light uppercase text-white">{item.title}</h2>
                <p className="text-sm font-normal leading-relaxed text-white/75">{item.summary}</p>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/50 pt-4">
                  <p className="text-xs text-white/65">
                    <span className="uppercase tracking-[0.14em] text-[#C9A227]">Controls: </span>
                    {item.controls}
                  </p>
                  <Link href={item.href} className="text-xs uppercase tracking-[0.16em] text-[#C9A227] hover:text-white">
                    VIEW COVERAGE →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="border border-white/50 bg-[#050505] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A227]">
                LOOKING FOR LIVE STATUTORY RULEBOOKS &amp; JURISDICTIONAL TRACKING?
              </p>
              <p className="text-xs text-white/70">
                Explore 260+ active AI and data-governance jurisdictions in the Regulation Registry (regulation-registry.com).
              </p>
            </div>
            <a
              href="https://regulation-registry.com"
              target="_blank"
              rel="noopener noreferrer"
              className="prague-btn whitespace-nowrap"
            >
              <span className="a-btn-line" aria-hidden="true" />
              REGULATION REGISTRY →
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/50 bg-[#050505] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-5xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: Regulatory feed entries are provided for general informational
          purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a EXFCT is not a law firm and does
          not provide legal, audit, or regulatory compliance advice.
        </p>
      </footer>
    </main>
  )
}
