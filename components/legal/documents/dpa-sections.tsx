import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function DpaSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Data Processing Addendum (DPA)</DocTitle>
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
          This guide summarizes how CIVITAS GROUP LLC processes personal data on your behalf across VLT, Record,
          Clearance, and Tribunal.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. STRICT PROCESSOR / SERVICE PROVIDER ROLE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> You remain the Data Controller (or Business). CIVITAS GROUP LLC
              processes personal data strictly on your documented instructions and never sells, shares, or uses your
              data for AI training.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. GLOBAL TRANSFER MECHANISMS INCLUDED:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Incorporates GDPR Article 28 terms, EU Standard Contractual Clauses
              (Module Two: Controller-to-Processor), the UK International Data Transfer Addendum, and CCPA/CPRA &amp;
              Texas TDPSA Service Provider covenants.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. 48-HOUR BREACH NOTICE &amp; 30-DAY SUBPROCESSOR NOTICE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Confirmed security incidents affecting unencrypted personal data are
              reported within 48 hours, and new subprocessors require 30 days&apos; advance written notice with a right
              to object.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: Incorporation into Customer Agreements</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Software Data Processing Addendum (&quot;DPA&quot;) is incorporated into
          and forms part of the EXFCT Master Services Agreement (&quot;Agreement&quot;) between CIVITAS GROUP LLC, a
          Delaware limited liability company doing business as EXFCT (&quot;CIVITAS&quot;), and the counterparty
          identified on the applicable Order Form (&quot;Client&quot;).
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. DEFINITIONS &amp; ROLES</SectionH2>
        <DocP>
          <Strong>1.1 Roles of the Parties.</Strong> With respect to Personal Data contained within Client Data
          (including prompts, completions, Clearance review queues, Tribunal agent traces, VLT records, metadata, and
          support tickets), Client acts as Controller (or Business) and CIVITAS acts as Processor (or Service Provider).
          Even where Client Data is encrypted using customer-managed keys (BYOK/HSM), CIVITAS&apos;s receipt, routing,
          cryptographic hashing, and storage of encrypted payloads and metadata are governed by this DPA.
        </DocP>
        <DocP>
          <Strong>1.2 Documented Instructions.</Strong> CIVITAS shall Process Client Personal Data solely on
          Client&apos;s documented instructions as set forth in the Agreement, Order Form, this DPA, and Client&apos;s
          technical configurations, unless required by applicable law.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. U.S. STATE PRIVACY COVENANTS (CCPA/CPRA, TDPSA, CPA)</SectionH2>
        <DocP>
          <Strong>2.1 Service Provider Restrictions.</Strong> With respect to Personal Information subject to U.S. state
          privacy laws, CIVITAS acts strictly as a Service Provider / Processor and shall not: (a) &quot;sell&quot; or
          &quot;share&quot; Client Personal Data; (b) retain, use, or disclose Client Personal Data for any purpose
          other than performing, maintaining, and securing the Services; (c) retain, use, or disclose Client Personal
          Data outside the direct business relationship between CIVITAS and Client; or (d) combine Client Personal Data
          with personal information from other sources except as permitted by law.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. SECURITY MEASURES &amp; 48-HOUR BREACH NOTIFICATION</SectionH2>
        <DocP>
          <Strong>3.1 Technical and Organizational Measures.</Strong> CIVITAS maintains the administrative, physical,
          and technical safeguards set forth in the EXFCT Security and Incident Response Exhibit (AES-256-GCM encryption
          at rest, TLS 1.3 in transit, SHA3-256 hashing, Ed25519 signatures, and per-tenant isolation).
        </DocP>
        <DocP>
          <Strong>3.2 Personal Data Breach Notice.</Strong> Upon confirming a Personal Data Breach affecting unencrypted
          Client Personal Data in CIVITAS&apos;s or a Subprocessor&apos;s custody, CIVITAS shall notify Client without
          undue delay and within forty-eight (48) hours after confirmation, providing all information reasonably
          available to support Client&apos;s reporting duties under GDPR Articles 33–34 and U.S. breach notification
          laws.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. SUBPROCESSORS (30-DAY NOTICE &amp; OBJECTION RIGHT)</SectionH2>
        <DocP>
          <Strong>4.1 Authorization &amp; Notice.</Strong> Client authorizes CIVITAS to engage the Subprocessors listed
          at{" "}
          <a href="/trust/subprocessors" className={linkClass}>
            exfct.com/trust/subprocessors
          </a>{" "}
          (including FYNYGRYF GROUP LLC for ecosystem infrastructure operations). CIVITAS shall provide at least thirty
          (30) days&apos; advance written notice before authorizing any new Subprocessor. Client may object on
          reasonable data-protection grounds within fifteen (15) days; if CIVITAS cannot reasonably accommodate the
          objection, Client may terminate the affected Services and receive a pro-rata refund of prepaid, unused fees.
          CIVITAS remains liable for each Subprocessor&apos;s performance.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. DATA SUBJECT RIGHTS, DPIAs &amp; AUDITS</SectionH2>
        <DocP>
          <Strong>5.1 Assistance.</Strong> Taking into account cryptographic immutability and BYOK constraints, CIVITAS
          shall provide reasonable technical assistance to help Client fulfill Data Subject rights requests (access,
          correction, deletion, portability, restriction, objection) and conduct Data Protection Impact Assessments
          (DPIAs).
        </DocP>
        <DocP>
          <Strong>5.2 Audit Assurance.</Strong> Upon written request (once annually), CIVITAS will provide summaries of
          independent security audits, penetration-test summaries, and security questionnaires. Where required by
          mandatory law or after a confirmed Personal Data Breach, Client may conduct a targeted compliance audit upon
          thirty (30) days&apos; notice.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. POST-TERMINATION DELETION &amp; 1,095-DAY VLT LEGAL ESCROW</SectionH2>
        <DocP>
          <Strong>6.1 Retrieval &amp; Sanitization.</Strong> Following termination, CIVITAS makes Client Personal Data
          available for export during the 90-day retrieval window (MSA § 10.2) and thereafter irreversibly sanitizes
          remaining copies per NIST SP 800-88 standards, unless Client elects VLT Legal Escrow preservation to satisfy
          statutory retention floors (1,095 or 1,460 days) or active litigation holds.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>7. INTERNATIONAL DATA TRANSFERS (EU SCCs, UK ADDENDUM &amp; SWISS FADP)</SectionH2>
        <DocP>
          <Strong>7.1 EU Standard Contractual Clauses.</Strong> For Restricted Transfers subject to the GDPR, the EU
          Standard Contractual Clauses (Decision (EU) 2021/914, Module Two: Controller to Processor) are incorporated by
          reference: Clause 7 (Docking) applies; Clause 9(a) Option 2 applies (30 days&apos; notice); Clause 11(a)
          optional redress is omitted; Clause 17 is governed by the laws of Ireland; and Clause 18(b) forum is the
          courts of Ireland.
        </DocP>
        <DocP>
          <Strong>7.2 UK &amp; Swiss Transfers.</Strong> For Restricted Transfers subject to UK Data Protection Laws,
          the UK International Data Transfer Addendum (Version B1.0) is incorporated by reference and completed by this
          DPA. For Swiss FADP transfers, the EU SCCs apply with references construed to refer to Switzerland and the
          FDPIC.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>ANNEX I: DETAILS OF PROCESSING</SectionH2>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Data Exporter (Controller):</Strong> Client (as identified on the Order Form).
          </li>
          <li>
            <Strong>Data Importer (Processor):</Strong> CIVITAS GROUP LLC d/b/a EXFCT, 1501 Tulane Street, Houston, TX
            77008 |{" "}
            <a href="mailto:privacy@exfct.com" className={linkClass}>
              privacy@exfct.com
            </a>{" "}
            | (+1) 954-685-2960.
          </li>
          <li>
            <Strong>Data Subjects &amp; Categories:</Strong> Client personnel, end users, and individuals whose data
            appears in AI prompts, completions, agent traces, or support tickets (identifiers, IP addresses, interaction
            payloads, and audit metadata). Special categories of data (GDPR Art. 9) are prohibited unless expressly
            authorized on the Order Form.
          </li>
          <li>
            <Strong>Nature, Purpose &amp; Duration:</Strong> SHA3-256 hashing, Ed25519 signing, AES-256-GCM storage
            (VLT), asynchronous capture (Record), inline policy gating (Clearance), and agent runtime gating (Tribunal)
            for the subscription term plus 90-day export and any elected VLT Legal Escrow period.
          </li>
        </ul>
      </section>
    </>
  )
}
