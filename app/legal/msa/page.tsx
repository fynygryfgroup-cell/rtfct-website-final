import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "Master Services Agreement — EXFCT",
  description: "MSA v2.6.",
}

export default function LegalMsaPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Agreements" title="Master Services Agreement" tagline="MSA v2.6" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>Every EXFCT engagement is governed by the CIVITAS GROUP LLC Master Services Agreement (v2.6). It is presented in full, and signed, during onboarding in EXFCT Connect.</p>
        <p>A public reading copy with a plain-English summary beside each section is in preparation.</p>
        <p className="pt-6">
          <a href="https://connect.rtfct.net" className="prague-btn" target="_blank" rel="noopener noreferrer">
            <span className="a-btn-line" />
            START ONBOARDING IN EXFCT CONNECT →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
