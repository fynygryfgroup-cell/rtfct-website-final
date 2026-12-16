import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function MasterServicesAgreementSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Master Services Agreement</DocTitle>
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
          This guide summarizes how our Master Services Agreement (MSA) governs enterprise software deployments across
          the EXFCT product suite.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. FOUR CANONICAL PRODUCTS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Your Order Form specifies which EXFCT Products you license—VLT
              (evidentiary storage), Record (passive capture), Clearance (active inline gateway), and Tribunal (agent
              runtime guard)—under one unified agreement.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. ZERO-KNOWLEDGE CUSTODY &amp; NO AI TRAINING:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Your payloads are encrypted with AES-256-GCM and tenant-isolated
              KMS/HSM keys. CIVITAS GROUP LLC never uses your data to train AI models.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. CLEAR LIABILITY CAPS &amp; 1,095-DAY ESCROW:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Balanced mutual liability caps (with a 2x super-cap for security,
              confidentiality, and IP indemnity) plus guaranteed post-termination export and VLT Legal Escrow
              preservation.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: Execution &amp; Order Form supremacy</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This public reading copy reflects Version 3.0 of the EXFCT Master Services
          Agreement. Enterprise and self-service deployments become binding upon execution of an Order Form referencing
          this Agreement. In the event of any conflict between this Agreement and a signed Order Form or Software Data
          Processing Addendum (DPA), the DPA (for personal data) and the expressly negotiated terms of the Order Form
          control.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>EXFCT MASTER SERVICES AGREEMENT (VERSION 3.0)</SectionH2>
        <DocP>
          This Master Services Agreement (&quot;Agreement&quot;) is entered into as of the date of the last signature on
          the applicable Order Form (&quot;Effective Date&quot;) by and between CIVITAS GROUP LLC, a Delaware limited
          liability company doing business as EXFCT (&quot;CIVITAS&quot;), with principal offices at 1501 Tulane Street,
          Houston, TX 77008, and the counterparty identified on the applicable Order Form (&quot;Client&quot;). CIVITAS
          and Client are each a &quot;Party&quot; and collectively the &quot;Parties.&quot;
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>1. DEFINITIONS</SectionH2>
        <DocP>
          <Strong>1.1 &quot;Affiliate&quot;</Strong> means any entity that directly or indirectly controls, is controlled
          by, or is under common control with a Party (greater than 50% voting ownership).
        </DocP>
        <DocP>
          <Strong>1.2 &quot;Authorized Users&quot;</Strong> means Client&apos;s employees, officers, directors, and
          individual contractors authorized by Client to use the Services on Client&apos;s behalf.
        </DocP>
        <DocP>
          <Strong>1.3 &quot;CIVITAS Materials&quot;</Strong> means the Products, software, source and object code, APIs,
          SDKs, Documentation, system architecture, Cryptographic Attestation Record (CAR) schemas, policy-pack frameworks,
          templates, methodologies, reports, and improvements supplied or developed by CIVITAS or its licensors.
        </DocP>
        <DocP>
          <Strong>1.4 &quot;Client Data&quot;</Strong> means all data, content, prompts, model completions, inference
          payloads, telemetry, records, configurations, policies, and Logic Gates submitted to or generated specifically
          for Client through the Services, excluding Usage Data and CIVITAS Materials.
        </DocP>
        <DocP>
          <Strong>1.5 &quot;Documentation&quot;</Strong> means CIVITAS&apos;s official technical manuals, user guides,
          and API specifications for the EXFCT Products.
        </DocP>
        <DocP>
          <Strong>1.6 &quot;Order Form&quot;</Strong> means an ordering document or authorized online checkout schedule
          executed by both Parties referencing this Agreement and specifying the licensed Products, deployment tier,
          usage allowances, VLT retention period, subscription term, and fees.
        </DocP>
        <DocP>
          <Strong>1.7 &quot;Products&quot;</Strong> means the four canonical EXFCT software products identified on the
          applicable Order Form:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>(a) &quot;VLT&quot; (Verified Ledger Trail):</Strong> CIVITAS&apos;s append-only, SHA3-256
            cryptographically sealed, Ed25519-signed evidentiary storage substrate and per-tenant Merkle attestation
            engine;
          </li>
          <li>
            <Strong>(b) &quot;Record&quot;:</Strong> CIVITAS&apos;s passive, out-of-band asynchronous inference capture
            and evidentiary recording service that ingests telemetry and seals records directly into the VLT without
            affecting runtime latency;
          </li>
          <li>
            <Strong>(c) &quot;Clearance&quot;:</Strong> CIVITAS&apos;s active inline perimeter reverse-proxy gateway
            evaluating inbound prompts and outbound completions against live jurisdictional policy packs prior to
            delivery, supporting real-time human-in-the-loop review holds and provenance/disclosure tagging; and
          </li>
          <li>
            <Strong>(d) &quot;Tribunal&quot;:</Strong> CIVITAS&apos;s embedded runtime execution guard operating within
            autonomous agent loops to evaluate and gate proposed tool invocations, memory mutations, and sub-actions
            prior to execution.
          </li>
        </ul>
        <DocP>
          <Strong>1.8 &quot;Services&quot;</Strong> means the Products, cloud hosting, maintenance, technical support,
          Documentation, and Professional Services provided under an Order Form.
        </DocP>
        <DocP>
          <Strong>1.9 &quot;Usage Data&quot;</Strong> means technical, diagnostic, telemetry, security, and performance
          metadata generated from operating the Services that does not identify Client or any natural person, or that
          has been aggregated and de-identified.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. ACCESS RIGHTS, USE RESTRICTIONS &amp; ARCHITECTURAL SCOPE</SectionH2>
        <DocP>
          <Strong>2.1 Grant of Access Rights.</Strong> Subject to Client&apos;s timely payment of fees and compliance
          with this Agreement, CIVITAS grants Client during the Order Form term a limited, non-exclusive,
          non-transferable, non-sublicensable right for Client and its Authorized Users to access and use the Products
          specified on the Order Form solely for Client&apos;s internal business operations.
        </DocP>
        <DocP>
          <Strong>2.2 Use Restrictions.</Strong> Client shall not, and shall not permit any third party to: (a) resell,
          sublicense, rent, lease, white-label, or provide sub-tenant access to the Services except under a separately
          executed EXFCT Channel &amp; Reseller Partner Agreement; (b) reverse engineer, decompile, disassemble, or attempt to
          derive source code, cryptographic schemas, CAR formats, or enforcement algorithms; (c) circumvent security
          controls, tenant isolation boundaries, or usage limits; (d) use the Services to build, train, or benchmark a
          competing product or conduct unauthorized penetration testing; (e) transmit malware or harmful code; or (f)
          use the Services in violation of applicable law or third-party rights.
        </DocP>
        <DocP>
          <Strong>2.3 Architectural Isolation &amp; Sovereign Steward Role.</Strong> CIVITAS is the sole contracting
          party under this Agreement; upstream ecosystem licensors (including FYNYGRYF GROUP LLC) have no direct
          contractual duty or liability to Client. CIVITAS acts as a technical infrastructure steward and does not
          validate the legal sufficiency of Client Data or Client-authored policies.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. INTELLECTUAL PROPERTY, DATA OWNERSHIP &amp; FEEDBACK</SectionH2>
        <DocP>
          <Strong>3.1 Client Data Ownership.</Strong> Client retains all right, title, and interest in Client Data.
          Client grants CIVITAS a limited, non-exclusive right during the term (and any post-termination retrieval or
          VLT Legal Escrow period) to host, encrypt, hash, process, and display Client Data solely to provide, secure,
          and support the Services and comply with law.
        </DocP>
        <DocP>
          <Strong>3.2 CIVITAS Intellectual Property.</Strong> CIVITAS and its licensors retain all right, title, and
          interest in the Products, Services, CIVITAS Materials, Usage Data, and all derivative works thereof. Where
          CIVITAS translates Client policies into technical manifests, Client owns its underlying business policy text,
          while CIVITAS retains ownership of reusable rule-engine templates, policy-pack frameworks, CAR schemas, and
          implementation methodologies.
        </DocP>
        <DocP>
          <Strong>3.3 Client Data Responsibilities &amp; Feedback.</Strong> Client warrants that it has provided all
          notices and obtained all permissions required for CIVITAS to process Client Data. CIVITAS may freely use any
          voluntary enhancement suggestions or Feedback without restriction or compensation.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. ORDER FORMS, FEES &amp; PAYMENT TERMS</SectionH2>
        <DocP>
          <Strong>4.1 Fees &amp; Integrated Pricing.</Strong> Client shall pay all fees specified on the Order Form in
          USD. Subscription fees represent a single integrated annual fee for the contracted tier and usage allowances
          and are non-cancellable and non-refundable except as expressly stated in Sections 7.3, 8.1(a), or 10.4(a).
          Overages exceeding Order Form request or token allowances are billed monthly in arrears at the Order Form
          overage rates.
        </DocP>
        <DocP>
          <Strong>4.2 Invoicing, Payment Rails &amp; Collection Agent.</Strong> Unless stated otherwise on an Order
          Form, annual subscription invoices are due Net 30 days via ACH or wire transfer, and self-service checkout
          orders settle immediately via corporate card or automated ACH. CIVITAS may designate its affiliate, FYNYGRYF
          GROUP LLC, as its authorized payment processing and treasury collection agent; receipt of cleared funds by
          FYNYGRYF GROUP LLC fully discharges Client&apos;s corresponding payment obligation to CIVITAS.
        </DocP>
        <DocP>
          <Strong>4.3 Invoice Disputes, Late Payments &amp; Taxes.</Strong> Good-faith invoice disputes must be notified
          in writing within ten (10) days of invoice date, with all undisputed amounts paid timely. Undisputed overdue
          balances accrue interest at the lesser of 1.5% per month or the maximum lawful rate. Fees exclude sales, use,
          VAT, GST, and withholding taxes, which are Client&apos;s responsibility (excluding taxes on CIVITAS&apos;s net
          income). Non-public pricing constitutes CIVITAS&apos;s Confidential Information.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. CONFIDENTIALITY</SectionH2>
        <DocP>
          <Strong>5.1 Protection &amp; Exclusions.</Strong> Each Party shall protect the other Party&apos;s non-public
          Confidential Information using at least reasonable care and use it solely to perform under this Agreement.
          Standard exclusions apply for public, prior-known, independently developed, or rightfully third-party-received
          information. Confidentiality obligations survive for five (5) years, except that trade secrets (including
          source code, CAR formats, cryptographic schemas, and deployment methodologies) remain protected for so long as
          they qualify as trade secrets under applicable law.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. DATA PROTECTION, SECURITY &amp; INCIDENT RESPONSE</SectionH2>
        <DocP>
          <Strong>6.1 Software DPA &amp; Security Program.</Strong> Where CIVITAS processes Personal Data on
          Client&apos;s behalf, the EXFCT Software Data Processing Addendum (DPA) governs. CIVITAS maintains
          administrative, physical, and technical safeguards aligned with the Security and Incident Response Exhibit
          (AES-256-GCM at rest, TLS 1.3 in transit, SHA3-256 hashing, Ed25519 signatures, and FIPS 140-3 Level 3 KMS/HSM
          key management).
        </DocP>
        <DocP>
          <Strong>6.2 Security Incident Notification.</Strong> Upon confirming a Security Incident affecting unencrypted
          Client Data in CIVITAS&apos;s or its subprocessors&apos; custody, CIVITAS shall notify Client without undue
          delay and within forty-eight (48) hours of confirmation, investigate, remediate, and cooperate with
          Client&apos;s statutory reporting duties.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>7. WARRANTIES &amp; DISCLAIMERS</SectionH2>
        <DocP>
          <Strong>7.1 Service Warranties.</Strong> CIVITAS warrants that: (a) the Products will perform materially in
          accordance with the Documentation during the subscription term; (b) Professional Services will be performed in
          a professional and workmanlike manner; and (c) CIVITAS scans for malicious code prior to release. For breach,
          CIVITAS will use commercially reasonable efforts to cure within thirty (30) days, failing which Client may
          terminate the affected Product and receive a pro-rata refund of prepaid, unused fees.
        </DocP>
        <DocP>
          <Strong>7.2 DISCLAIMERS; NO LEGAL ADVICE.</Strong> EXCEPT AS EXPRESSLY STATED IN SECTION 7.1, THE SERVICES ARE
          PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE,&quot; AND CIVITAS DISCLAIMS ALL IMPLIED WARRANTIES OF
          MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. CIVITAS DOES NOT PROVIDE LEGAL
          ADVICE AND DOES NOT WARRANT THAT CLIENT&apos;S POLICIES SATISFY APPLICABLE LAW OR THAT SEALED RECORDS WILL BE
          ADMITTED IN ANY PROCEEDING.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>8. INDEMNIFICATION</SectionH2>
        <DocP>
          <Strong>8.1 Mutual Indemnities.</Strong> CIVITAS will defend and indemnify Client against third-party IP
          infringement claims arising from authorized use of the Products (subject to standard exclusions for Client
          Data, Client policies, modifications, and unauthorized combinations, and remedies of procurement,
          modification, or pro-rata refund). Client will defend and indemnify CIVITAS against third-party claims arising
          from Client Data, Client-authored policies, unlawful use, or claims by Client&apos;s end users. Standard
          prompt-notice, defense-control, and settlement-consent procedures apply.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>9. LIMITATION OF LIABILITY</SectionH2>
        <DocP>
          <Strong>9.1 Consequential Damages &amp; Caps.</Strong> NEITHER PARTY IS LIABLE FOR INDIRECT, INCIDENTAL,
          SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES. EACH PARTY&apos;S GENERAL CUMULATIVE LIABILITY IS CAPPED AT THE
          FEES PAID OR PAYABLE IN THE PRECEDING TWELVE (12) MONTHS, WITH AN ENHANCED SUPER-CAP OF TWO TIMES (2X) SUCH
          12-MONTH FEES FOR BREACH OF CONFIDENTIALITY, DATA PROTECTION/SECURITY, OR INDEMNIFICATION OBLIGATIONS.
          UNCAPPED LIABILITY APPLIES ONLY TO FRAUD, GROSS NEGLIGENCE, WILLFUL MISCONDUCT, DEATH/BODILY INJURY, CLIENT
          PAYMENT OBLIGATIONS, IP MISAPPROPRIATION/USE-RESTRICTION BREACHES, AND LIABILITIES THAT CANNOT BE LIMITED BY
          LAW. SERVICE CREDITS ARE THE EXCLUSIVE MONETARY REMEDY FOR SLA FAILURES.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>10. TERM, RENEWAL, SUSPENSION &amp; TERMINATION</SectionH2>
        <DocP>
          <Strong>10.1 Term &amp; Termination.</Strong> Order Forms run for the stated Initial Term (12 or 36 months)
          and automatically renew annually unless written non-renewal notice is given at least thirty (30) days (or
          sixty (60) days for multi-year terms) before expiration. Either Party may terminate for uncured material
          breach (30 days&apos; notice) or insolvency. CIVITAS may suspend overdue accounts (&gt;15 days past due after
          10 days&apos; notice) or imminent security/legal threats.
        </DocP>
        <DocP>
          <Strong>10.2 Post-Termination Export &amp; 1,095-Day VLT Legal Escrow.</Strong> For ninety (90) days
          post-termination, Client may export sealed VLT records in machine-readable JSON/CSV formats with SHA3-256
          verification manifests. To satisfy statutory retention floors (1,095 or 1,460 days) or active litigation holds
          beyond 90 days, Client may elect VLT Legal Escrow cold storage at Order Form rates prior to final NIST SP
          800-88 sanitization.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>11. MANAGED SERVICE MODEL &amp; PARTNER CHANNELS</SectionH2>
        <DocP>
          <Strong>11.1 Managed Infrastructure &amp; Attribution.</Strong> All Products are delivered as managed services;
          Client receives outputs and attestations but acquires no right to inspect source code or CAR internals. Resale
          or white-label sub-tenant provisioning requires a separate EXFCT Channel &amp; Reseller Partner Agreement and mandatory
          display of the canonical &quot;Powered by EXFCT&quot; attribution mark.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>12. GENERAL PROVISIONS</SectionH2>
        <DocP>
          <Strong>12.1 Order of Precedence, Governing Law &amp; Venue.</Strong> Precedence: (1) Software DPA; (2) signed
          Order Form (where expressly overriding); (3) this Agreement; (4) Security Exhibit; (5) SLA; (6)
          SOW/Documentation. Pre-printed PO terms are void. This Agreement is governed by the internal laws of the State
          of Texas, with exclusive jurisdiction and venue in the state courts of Harris County, Texas, and the U.S.
          District Court for the Southern District of Texas (Houston Division).
        </DocP>
        <DocP>
          <Strong>12.2 Notices &amp; Contact.</Strong> Legal notices to CIVITAS: CIVITAS GROUP LLC d/b/a EXFCT, 1501
          Tulane Street, Houston, TX 77008, Attn: Legal Department, Email:{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>
          , Phone: (+1) 954-685-2960.
        </DocP>
      </section>
    </>
  )
}
