import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function SubprocessorsSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Subprocessors</DocTitle>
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
          This registry identifies the authorized subprocessors engaged by CIVITAS GROUP LLC d/b/a EXFCT to support
          delivery of VLT, Record, Clearance, and Tribunal.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. STRICT CONTRACTUAL FLOW-DOWN:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Every subprocessor is bound by written data-protection and
              confidentiality obligations at least as protective as our Software Data Processing Addendum (DPA).
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. REGIONAL DATA RESIDENCY OPTIONS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Enterprise and Sovereign clients can pin VLT storage and Clearance
              gateways to US, EU, or UK cloud regions.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. 30-DAY ADVANCE CHANGE NOTICE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Customers with an executed Software DPA receive at least 30 days&apos;
              advance written notice before any new subprocessor is authorized, with a contractual right to object.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. AUTHORIZED INFRASTRUCTURE &amp; ECOSYSTEM SUBPROCESSORS</SectionH2>
        <DocP>
          CIVITAS GROUP LLC d/b/a EXFCT (&quot;CIVITAS&quot;) engages the following entities to process Client Data and
          operational telemetry in connection with the EXFCT Services:
        </DocP>
        <ul className="list-disc space-y-4 pl-6 text-prague-bone/80">
          <li>
            <Strong>FYNYGRYF GROUP LLC</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Role &amp; Purpose:</Strong> Ecosystem infrastructure engineering, KMS/HSM cryptographic
                orchestration, and authorized treasury/payment collection administration.
              </li>
              <li>
                <Strong>Processing Location:</Strong> United States (Houston, TX / U.S. Cloud Regions).
              </li>
              <li>
                <Strong>Safeguards:</Strong> Intercompany IP &amp; Infrastructure Governance Agreements, zero-trust
                RBAC, and strict tenant partitioning.
              </li>
            </ul>
          </li>
          <li>
            <Strong>Amazon Web Services, Inc. (AWS)</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Role &amp; Purpose:</Strong> Core cloud compute, VPC tenant isolation, FIPS 140-3 Level 3
                KMS/HSM key management, and encrypted object/ledger storage for VLT, Record, Clearance, and Tribunal.
              </li>
              <li>
                <Strong>Processing Location:</Strong> United States (us-east / us-west), European Union (eu-central /
                eu-west), or United Kingdom (eu-west-2), based on Client&apos;s contracted region.
              </li>
              <li>
                <Strong>Safeguards:</Strong> AWS DPA, EU SCCs, SOC 2 Type II, ISO 27001, and FedRAMP High accredited
                infrastructure.
              </li>
            </ul>
          </li>
          <li>
            <Strong>Cloudflare, Inc.</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Role &amp; Purpose:</Strong> Edge TLS 1.3 termination, DDoS mitigation, web application firewall
                (WAF), and low-latency Clearance perimeter routing.
              </li>
              <li>
                <Strong>Processing Location:</Strong> Global Edge / Regionalized Jurisdictional Routing (US / EU / UK).
              </li>
              <li>
                <Strong>Safeguards:</Strong> Cloudflare DPA, EU SCCs, SOC 2 Type II, and ISO 27001 certification.
              </li>
            </ul>
          </li>
          <li>
            <Strong>Stripe, Inc.</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Role &amp; Purpose:</Strong> PCI-DSS Level 1 corporate card and automated ACH payment processing
                for self-service subscriptions (administered via FYNYGRYF GROUP LLC as collection agent).
              </li>
              <li>
                <Strong>Processing Location:</Strong> United States.
              </li>
              <li>
                <Strong>Safeguards:</Strong> PCI-DSS Level 1 Service Provider, Stripe DPA, and encrypted tokenization
                (processes billing metadata only; never receives AI inference payloads or VLT records).
              </li>
            </ul>
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>2. SUBPROCESSOR UPDATES &amp; NOTIFICATIONS</SectionH2>
        <DocP>
          Pursuant to Section 4 of the EXFCT Software Data Processing Addendum (DPA), CIVITAS updates this registry and
          notifies subscribed enterprise contacts at least thirty (30) days prior to authorizing any new Subprocessor to
          process Client Personal Data. To subscribe to subprocessor change notifications or submit a DPA inquiry,
          contact{" "}
          <a href="mailto:privacy@exfct.com" className={linkClass}>
            privacy@exfct.com
          </a>{" "}
          (or call CIVITAS GROUP LLC at (+1) 954-685-2960).
        </DocP>
      </section>
    </>
  )
}
