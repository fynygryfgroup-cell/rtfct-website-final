import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function AcceptableUseSections(props: { primitives: LegalPrimitives }): JSX.Element {
  const {
    DocTitle,
    LastUpdatedLine,
    RadicalWrap,
    RadicalH2,
    LeadH2,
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
        <DocTitle>Acceptable Use Policy (AUP)</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted enterprise clients, your executed Master Services Agreement (MSA) and Order Form
          control.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide sets forth the mandatory security and conduct standards governing all users of{" "}
          <a href="https://exfct.com" className={linkClass}>
            exfct.com
          </a>{" "}
          and all EXFCT Products (VLT, Record, Clearance, and Tribunal).
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. BOUNDARIES THAT PROTECT EVERY TENANT:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Strict prohibitions on unauthorized penetration testing,
              tenant-isolation bypasses, malware, and scraping keep the shared and sovereign infrastructure reliable for
              every customer.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. NO PROHIBITED AI PRACTICES OR UNLAWFUL SURVEILLANCE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> EXFCT infrastructure is engineered for lawful AI governance and
              evidentiary accountability—not for powering prohibited AI practices (such as EU AI Act Art. 5) or
              unauthorized data harvesting.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. PROPORTIONATE ENFORCEMENT &amp; 24/7 SECURITY REPORTING:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Violations are investigated promptly and handled under MSA § 10.2
              suspension rules, with direct escalation to{" "}
              <a href="mailto:security@exfct.com" className={linkClass}>
                security@exfct.com
              </a>
              .
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: Incorporation into Customer Agreements</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Acceptable Use Policy (&quot;AUP&quot;) applies to all visitors to
          exfct.com and all Clients, Authorized Users, and White-Label Partners accessing VLT, Record, Clearance,
          Tribunal, or related services provided by CIVITAS GROUP LLC d/b/a EXFCT (&quot;CIVITAS&quot;).
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. PROHIBITED ACTIVITIES</SectionH2>
        <DocP>
          You may not, and may not permit any Authorized User, end customer, or third party to, use the EXFCT website or
          Services to:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>(a) Violate Law or Regulatory Mandates:</Strong> Process, store, transmit, or route data in
            violation of applicable local, state, federal, or international laws, U.S. export control laws (EAR),
            economic sanctions (OFAC), or third-party intellectual property, privacy, or publicity rights;
          </li>
          <li>
            <Strong>(b) Operate Without Required Legal Authority:</Strong> Submit Personal Data, Protected Health
            Information (PHI), biometric identifiers, or regulated employment/financial records without having provided
            all legally required notices and obtained all necessary consents, authorizations, or statutory bases (and an
            executed HIPAA BAA where required);
          </li>
          <li>
            <Strong>(c) Compromise Infrastructure or Cryptographic Security:</Strong> Probe, scan, penetration-test,
            overload, disrupt, or attempt to bypass tenant isolation boundaries, FIPS 140-3 KMS/HSM encryption controls,
            rate limits, authentication mechanisms, or Clearance/Tribunal policy gates without CIVITAS&apos;s prior
            written authorization;
          </li>
          <li>
            <Strong>(d) Reverse Engineer or Benchmark:</Strong> Decompile, disassemble, decode, or reverse engineer any
            EXFCT Product, Cryptographic Attestation Record (CAR) schema, cryptographic signing pipeline, or policy engine, or
            publish unauthorized competitive benchmarks;
          </li>
          <li>
            <Strong>(e) Scrape or Harvest Public Resources:</Strong> Deploy unauthorized bots, spiders, or automated
            scrapers against exfct.com, documentation portals, or the Regulation Registry;
          </li>
          <li>
            <Strong>(f) Transmit Malware or Adversarial Exploits:</Strong> Upload or route viruses, worms, Trojan
            horses, ransomware, denial-of-service floods, or malicious payloads intended to compromise host
            infrastructure; or
          </li>
          <li>
            <Strong>(g) Facilitate Prohibited AI Practices:</Strong> Use the Services to deploy or facilitate prohibited
            artificial intelligence practices under Article 5 of the EU AI Act, unlawful discrimination, fraud,
            harassment, or unauthorized covert surveillance.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>2. MONITORING, ENFORCEMENT &amp; REPORTING</SectionH2>
        <DocP>
          CIVITAS reserves the right to investigate suspected violations of this AUP and may temporarily suspend or
          restrict access where reasonably necessary to prevent security harm, legal liability, or service disruption in
          accordance with Section 10.2 of the EXFCT Master Services Agreement. To report suspected abuse or a security
          vulnerability, contact{" "}
          <a href="mailto:security@exfct.com" className={linkClass}>
            security@exfct.com
          </a>{" "}
          (or call CIVITAS GROUP LLC at (+1) 954-685-2960).
        </DocP>
      </section>
    </>
  )
}
