import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function PartnerAgreementSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Partner Agreement</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted partners, your executed Channel &amp; Reseller Partner Agreement, Partner Order
          Form and Partner Pricing Schedule (Schedule A) control.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide sets forth the operative terms governing the two EXFCT partner tracks — Referral &amp; Co-Sell
          Partners and Authorized Resellers — including sublicensing, downstream customer protections, attribution,
          deal registration, and wholesale billing.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. TWO TRACKS, CLEAR AUTHORITY:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Referral &amp; Co-Sell Partners introduce clients who contract with
              CIVITAS directly and earn recurring origination credit. Authorized Resellers get the non-exclusive right to
              bundle and resell VLT, Record, Clearance (+), and Tribunal to their own clients, under their own domain and
              visual identity.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. INDEPENDENT CUSTODIAN &amp; &quot;POWERED BY EXFCT&quot; LOCK:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> CIVITAS GROUP LLC operates the underlying cryptographic VLT perimeter so
              your clients&apos; records retain independent third-party evidentiary credibility behind the canonical
              &quot;Powered by EXFCT&quot; attribution lock.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. REGISTERED DEALS, CLEAN BILLING &amp; NO GOVERNANCE ENTANGLEMENTS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Registered deals are protected, referral credit and reseller wholesale
              rates are set in the confidential Partner Pricing Schedule, resellers set their own resale pricing, and
              partner status grants commercial rights without equity or corporate governance obligations.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <Hr />

      <section className="space-y-4">
        <SectionH2>EXFCT CHANNEL &amp; RESELLER PARTNER AGREEMENT</SectionH2>
      </section>

      <section className="space-y-4">
        <SectionH2>1. Parties, Partner Tracks &amp; Grant</SectionH2>
        <DocP>
          This Channel &amp; Reseller Partner Agreement (&quot;Agreement&quot;) is entered into as of the Partner Order
          Form Effective Date between CIVITAS GROUP LLC, a Delaware limited liability company doing business as EXFCT
          (&quot;CIVITAS&quot;), with offices at 1501 Tulane Street, Houston, TX 77008, and the counterparty identified
          on the applicable Partner Order Form (&quot;Partner&quot;). The Partner Order Form designates Partner on one of
          two tracks:
        </DocP>
        <DocP>
          <Strong>Track 1 — Referral &amp; Co-Sell Partner.</Strong> CIVITAS grants Partner a non-exclusive,
          non-transferable, revocable right to market the EXFCT Products and introduce prospective clients. Each
          referred client contracts with, is billed by, and is supported by CIVITAS directly under the EXFCT Master
          Services Agreement at published rates. Partner earns the origination credit set out in the Partner Pricing
          Schedule on fees CIVITAS actually collects from registered referrals. Partner has no authority to bind CIVITAS
          or to resell, re-brand, or sublicense the EXFCT Products.
        </DocP>
        <DocP>
          <Strong>Track 2 — Authorized Reseller &amp; Managed Compliance Provider.</Strong> Subject to Partner&apos;s
          payment of fees and compliance with this Agreement, CIVITAS grants Partner a non-exclusive, non-transferable,
          revocable right to market, re-brand, bundle, and resell the EXFCT Products identified on the Partner Order
          Form (VLT, Record, Clearance (+), and/or Tribunal) to Partner&apos;s downstream business clients (&quot;End
          Customers&quot;), provision isolated Sub-Tenant Environments, and grant non-exclusive end-user sublicenses
          solely for each End Customer&apos;s internal business operations. Every End Customer interface — Portal,
          reports, and dashboards — may carry Partner&apos;s logo, color palette, and custom domain (CNAME), while
          CIVITAS operates the underlying cryptographic and enforcement infrastructure. Each Sub-Tenant Environment is a
          logically isolated tenant with its own vault bucket, gateway key, and signing chain.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. Cryptographic Perimeter &amp; Managed Service Integrity</SectionH2>
        <DocP>
          The Cryptographic Attestation Record (CAR) formats, enforcement engines, and KMS/HSM cryptographic signing keys never
          leave CIVITAS&apos;s managed cryptographic perimeter. End Customers see Partner&apos;s brand; CIVITAS operates
          the sovereign VLT ledger as an independent third-party custodian. Partner shall not alter, strip, or
          misrepresent SHA3-256 hashes, Ed25519 signatures, per-tenant Merkle proofs, or Chain-of-Custody attestations.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. Canonical Attribution Lock (&quot;Powered by EXFCT&quot;)</SectionH2>
        <DocP>
          &quot;Powered by EXFCT&quot; (and, where referencing statutory policy repositories, &quot;Backed by the
          Regulation Registry&quot;) must appear prominently in the footer of every White-Label interface, portal, audit
          report, API response header, and cryptographic certificate as the canonical attribution lock. Maintaining this
          attribution lock is a material condition of wholesale partner pricing and may not be removed, obscured, or
          altered. Failure to maintain the attribution lock after fifteen (15) days&apos; written notice entitles
          CIVITAS to suspend Partner&apos;s wholesale discount and revert Partner to standard direct retail pricing.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. Downstream Customer Terms &amp; Reseller Responsibilities</SectionH2>
        <DocP>
          This Section 4 applies to Track 2 Authorized Resellers. Before provisioning any Sub-Tenant Environment, Partner must bind each End Customer to a written Downstream
          Customer Agreement at least as protective of CIVITAS and its licensors (including FYNYGRYF GROUP LLC) as the
          EXFCT Master Services Agreement, including use restrictions, non-legal-advice disclaimers, limitations of
          liability, exclusion of personal liability, and an Acceptable Use Policy. Partner is the sole administrator of
          its Sub-Tenant Environments and bears sole responsibility for End Customer support, Notification Matrix
          configuration, Fault Line Report delivery, subpoena response coordination, and statutory data-breach
          notifications. CIVITAS has no contractual privity with, or direct duty to, End Customers.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. Invoicing, Origination Credit, Payment Agent &amp; Resale Pricing Freedom</SectionH2>
        <DocP>
          <Strong>Track 1.</Strong> CIVITAS invoices referred clients directly. Origination credit accrues only on fees
          CIVITAS actually collects from a registered referral, is calculated and paid as set out in the Partner Pricing
          Schedule, and is reversed for any amount CIVITAS refunds or credits to the client.
        </DocP>
        <DocP>
          <Strong>Track 2.</Strong> Partner invoices End Customers directly, and CIVITAS invoices Partner (directly or
          through its authorized payment processing and treasury collection agent, FYNYGRYF GROUP LLC). Partner pays the
          annual Platform Access commitment stated on the Partner Order Form, and every End Customer subscription,
          add-on, and overage is billed or debited at Partner&apos;s wholesale rate for its current margin tier per the
          Partner Pricing Schedule. Partner&apos;s payment obligations to CIVITAS are independent of Partner&apos;s
          collections from End Customers. Partner is free to determine its own resale prices and service bundles
          (subject to applicable competition law, including EEA/UK rules prohibiting resale price maintenance).
        </DocP>
        <DocP>
          The Partner Pricing Schedule (Schedule A) is CIVITAS Confidential Information under the EXFCT Master Services
          Agreement.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. Deal Registration, Client Graduation &amp; No Governance Rights</SectionH2>
        <DocP>
          Partner registers each opportunity with CIVITAS before introduction or provisioning. A registration CIVITAS
          accepts protects that opportunity for Partner for the period stated in the Partner Pricing Schedule; where two
          partners register the same organization, the first accepted registration controls. End Customers are
          provisioned at matching Direct Tiers (Emergent through Sovereign) with no capacity pools. When a client
          graduates into a dedicated Sovereign deployment, it is routed either as a Track 1 direct referral or as capped
          wholesale under Track 2, as set out in the Partner Pricing Schedule, so Partner&apos;s recurring economics on
          that client are preserved. Partner status grants commercial rights only and confers no voting, equity,
          management, fiduciary, or corporate governance rights in CIVITAS GROUP LLC or FYNYGRYF GROUP LLC.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>7. Term, Termination &amp; VLT Legal Escrow</SectionH2>
        <DocP>
          This Agreement continues for the term stated on the Partner Order Form. Upon termination, Partner&apos;s right
          to register opportunities and to provision new End Customers immediately ends, and active Sub-Tenant records remain subject to their
          contracted retention floor (1,095 or 1,460 days), 90-day data portability rights, and optional
          post-termination VLT Legal Escrow preservation.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>8. Trademarks, MSA Incorporation &amp; Governing Law</SectionH2>
        <DocP>
          EXFCT, VLT, Record, Clearance, Tribunal, and Regulation Registry are trademarks of CIVITAS GROUP LLC or its
          licensors. Except as expressly modified herein, the EXFCT Master Services Agreement (including
          Confidentiality, Security, Indemnification, Limitation of Liability, Texas governing law, and exclusive venue
          in Harris County, Texas / U.S. District Court for the Southern District of Texas) is incorporated by
          reference.
        </DocP>
        <DocP>
          Contact: CIVITAS GROUP LLC d/b/a EXFCT · 1501 Tulane Street, Houston, TX 77008 ·{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          · (+1) 954-685-2960.
        </DocP>
      </section>
    </>
  )
}
