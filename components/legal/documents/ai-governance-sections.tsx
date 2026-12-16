import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function AiGovernanceSections(props: { primitives: LegalPrimitives }): JSX.Element {
  const {
    DocTitle,
    LastUpdatedLine,
    RadicalWrap,
    RadicalH2,
    SectionH2,
    ItalicLead,
    PlainEm,
    DocP,
    Strong,
    Hr,
    linkClass,
  } = props.primitives

  return (
    <>
      <header className="space-y-4">
        <DocTitle>How We Govern Our AI</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted enterprise clients, your executed Master Services Agreement (MSA) and Software
          DPA control.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide explains how CIVITAS GROUP LLC governs its own internal AI workflows using the exact same EXFCT
          architecture offered to enterprise customers.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. ZERO CUSTOMER DATA TRAINING:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> CIVITAS GROUP LLC never uses customer prompts, completions, VLT records,
              Clearance payloads, or Tribunal agent traces to train, fine-tune, or improve AI models.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. INTERNAL DOGFOODING IN BLOCKING MODE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Our own internal AI workforce and automated workflows run through
              Clearance in blocking mode and Tribunal at the agent runtime, with every decision sealed into the VLT.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. DETERMINISTIC, AUDITABLE POLICY EXECUTION:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Clearance and Tribunal enforce explicit, version-controlled rulebooks
              rather than opaque &quot;black-box&quot; guesswork, ensuring every allow, hold, or block decision is
              reproducible.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. WE RUN ON OUR OWN INFRASTRUCTURE</SectionH2>
        <DocP>
          CIVITAS GROUP LLC d/b/a EXFCT (&quot;CIVITAS&quot;) operates its internal AI workflows, engineering
          assistants, and compliance research tools through the same EXFCT infrastructure deployed by our enterprise
          customers:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Inline Perimeter Enforcement (Clearance):</Strong> Internal prompts and completions pass through
            Clearance in active blocking and redaction mode under version-controlled policy packs that prevent leakage
            of confidential information, credentials, or personal data.
          </li>
          <li>
            <Strong>Runtime Agentic Gating (Tribunal):</Strong> Internal autonomous agents operate behind Tribunal
            pre-execution guards that validate every proposed tool invocation, database query, and file mutation before
            execution.
          </li>
          <li>
            <Strong>Immutable Evidentiary Sealing (VLT):</Strong> Every internal policy evaluation and agent
            adjudication decision is hashed with SHA3-256, signed with Ed25519 signatures, and sealed into an
            append-only VLT ledger.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>2. STRICT ZERO-TRAINING &amp; TENANT ISOLATION MANDATE</SectionH2>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>No Training on Customer Data:</Strong> By both contractual covenant (MSA § 3.1 / DPA § 2) and
            architectural design, customer payloads, prompts, completions, custom policy packs, and sealed VLT records
            are strictly isolated per tenant and are never ingested, inspected, or used to train or fine-tune foundation
            models or shared machine-learning models.
          </li>
          <li>
            <Strong>Deterministic Policy Packs:</Strong> EXFCT enforcement engines evaluate traffic against explicit,
            human-authored, version-controlled jurisdictional policy rules (backed by the Regulation Registry). Every
            enforcement verdict records the exact rule ID and policy snapshot active at the millisecond of execution.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>3. CHANGE CONTROL &amp; GOVERNANCE OVERSIGHT</SectionH2>
        <DocP>
          Updates to internal policy packs and Regulation Registry rulebooks undergo dual-review engineering and legal
          validation, versioned release tagging, and cryptographic audit logging. For governance inquiries, contact{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          or (+1) 954-685-2960.
        </DocP>
      </section>
    </>
  )
}
