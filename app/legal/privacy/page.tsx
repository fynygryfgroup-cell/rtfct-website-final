import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { PrivacyPolicySections } from "@/components/legal/documents/privacy-policy-sections"

export const metadata: Metadata = {
  title: "Privacy Policy — EXFCT",
  description: "Privacy Policy for CIVITAS GROUP LLC (doing business as EXFCT).",
}

export default function LegalPrivacyPage(): JSX.Element {
  return (
    <LegalArticle title="Privacy Policy" lastUpdated="May 15, 2026">
      <PrivacyPolicySections primitives={createLegalPrimitives("May 15, 2026")} />
    </LegalArticle>
  )
}
