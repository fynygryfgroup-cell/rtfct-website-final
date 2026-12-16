import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { AcceptableUseSections } from "@/components/legal/documents/acceptable-use-sections"

export const metadata: Metadata = {
  title: "Acceptable Use Policy (AUP) — EXFCT",
  description: "Permitted use, security boundaries, and prohibited conduct for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function LegalAupPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Legal"
      title="Acceptable Use Policy (AUP)"
      lastUpdated="December 4, 2026"
      tagline="Permitted Use, Security Boundaries & Prohibited Conduct · Last updated December 4, 2026"
    >
      <AcceptableUseSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
