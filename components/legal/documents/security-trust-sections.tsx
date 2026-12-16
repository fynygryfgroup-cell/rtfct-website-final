import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function SecurityTrustSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Security &amp; Trust</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted enterprise clients, your executed Master Services Agreement (MSA) and Security
          Exhibit control.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide outlines how CIVITAS GROUP LLC protects evidence integrity, tenant isolation, cryptographic keys,
          and infrastructure across VLT, Record, Clearance, and Tribunal.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. MULTI-LAYER CRYPTOGRAPHIC SEALING:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Every record captured in the VLT is hashed with SHA3-256, signed with
              Ed25519 cryptographic signatures, linked into a per-tenant append-only Merkle hash chain, and encrypted at
              rest with AES-256-GCM.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. STRICT TENANT ISOLATION &amp; BYOK / HSM:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Every tenant receives isolated encryption contexts in FIPS 140-3 Level
              3 KMS/HSM boundaries, with Customer-Managed Keys (BYOK) and dedicated single-tenant nodes available for
              Enterprise and Sovereign tiers.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. 24/7 MONITORING &amp; 48-HOUR INCIDENT SLA:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Continuous intrusion detection, annual independent penetration testing,
              strict CVSS patch SLAs, and contractual notification within 48 hours of confirming a security incident.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: Contractual incorporation</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Security &amp; Trust overview describes the technical and organizational
          safeguards maintained by CIVITAS GROUP LLC d/b/a EXFCT (&quot;CIVITAS&quot;) and serves as the Security and
          Incident Response Exhibit under the EXFCT Master Services Agreement and Software DPA.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. CRYPTOGRAPHIC ARCHITECTURE &amp; KEY MANAGEMENT</SectionH2>
        <DocP>
          <Strong>1.1 Encryption in Transit.</Strong> All external APIs, Clearance reverse-proxy gateways, Tribunal
          runtime connectors, and inter-service channels enforce TLS 1.3 with strong cipher suites and Perfect Forward
          Secrecy (PFS).
        </DocP>
        <DocP>
          <Strong>1.2 Evidentiary Sealing &amp; Encryption at Rest.</Strong>
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>(a) Cryptographic Hashing &amp; Signatures:</Strong> Upon capture, every VLT record is hashed using
            SHA3-256, signed with Ed25519 cryptographic signatures, stamped with monotonic timestamps, and anchored into
            an append-only per-tenant Merkle hash chain to prevent silent alteration or deletion.
          </li>
          <li>
            <Strong>(b) Payload Encryption:</Strong> All stored records, object storage blobs, and databases are
            encrypted at rest using AES-256-GCM envelope encryption.
          </li>
          <li>
            <Strong>(c) Key Management (FIPS 140-3 HSM &amp; BYOK):</Strong> Tenant keys are generated and protected
            within FIPS 140-3 Level 3 validated Hardware Security Modules (HSMs). Enterprise and Sovereign clients may
            configure Bring Your Own Key (BYOK) via AWS KMS, Azure Key Vault, GCP Cloud KMS, or HashiCorp Vault;
            revoking a BYOK key renders encrypted payloads cryptographically unreadable.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>2. TENANT ISOLATION &amp; INFRASTRUCTURE SECURITY</SectionH2>
        <DocP>
          <Strong>2.1 Multi-Tenant &amp; Sovereign Isolation.</Strong> Multi-tenant tiers (Emergent, Practice, Firm)
          enforce strict logical isolation via unique Tenant_UUID partitioning, isolated KMS encryption contexts,
          row-level security policies, and scoped API credentials. Enterprise (Dedicated Add-On) and Sovereign tiers
          provide isolated single-tenant compute namespaces, dedicated VPC peering, dedicated KMS roots, and regional
          geofencing (US, EU, and UK endpoints).
        </DocP>
        <DocP>
          <Strong>2.2 Physical &amp; Cloud Infrastructure.</Strong> Production workloads operate in SOC 2 Type II and
          ISO 27001 certified Tier-IV data centers featuring 24/7 physical security, biometric access controls, and
          redundant power and network infrastructure.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. IDENTITY, ACCESS CONTROL &amp; PERSONNEL SECURITY</SectionH2>
        <DocP>
          <Strong>3.1 Zero-Trust Production Access.</Strong> Production administrative access follows least-privilege
          principles, requires phishing-resistant hardware MFA (FIDO2 / WebAuthn), runs over encrypted zero-trust
          tunnels, and is logged to immutable audit trails.
        </DocP>
        <DocP>
          <Strong>3.2 Client Portal Identity Controls.</Strong> Supports SAML 2.0 / OIDC Single Sign-On (Okta, Microsoft
          Entra ID, Google Workspace), SCIM v2 automated user provisioning/deprovisioning, hardware MFA enforcement, and
          granular Role-Based Access Control (Legal Auditor, Compliance Officer, DevOps Engineer, Billing Admin).
        </DocP>
        <DocP>
          <Strong>3.3 Personnel Vetting.</Strong> CIVITAS conducts background checks (as permitted by law) on personnel
          with production system access and mandates annual security and privacy training.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. SECURE SDLC, VULNERABILITY MANAGEMENT &amp; PENETRATION TESTING</SectionH2>
        <DocP>
          <Strong>4.1 Secure Development.</Strong> All code changes undergo peer review, static application security
          testing (SAST), software composition analysis (SCA), and container image vulnerability scanning prior to
          deployment.
        </DocP>
        <DocP>
          <Strong>4.2 Remediation SLAs.</Strong> Confirmed vulnerabilities are remediated per CVSS v3.1 severity:
          Critical (9.0–10.0) within 48 hours; High (7.0–8.9) within 14 calendar days; Medium (4.0–6.9) within 30
          calendar days.
        </DocP>
        <DocP>
          <Strong>4.3 Independent Penetration Testing.</Strong> CIVITAS engages an independent third-party security firm
          at least annually to perform application and network penetration testing; executive summaries are available to
          clients under NDA.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. LOGGING, BUSINESS CONTINUITY &amp; INCIDENT RESPONSE</SectionH2>
        <DocP>
          <Strong>5.1 Audit Logging &amp; SIEM Relays.</Strong> System access logs, Clearance policy verdicts, and
          Tribunal agent gate decisions are immutably logged and can be streamed in real time to Splunk, Microsoft
          Sentinel, or Datadog.
        </DocP>
        <DocP>
          <Strong>5.2 Backups &amp; Disaster Recovery.</Strong> Every tenant vault is copied off-platform each night
          to the backup targets described in Section 6. Every backup run reports to a monitoring service, and a failed or
          missed run raises an operator alert.
        </DocP>
        <DocP>
          <Strong>5.3 48-Hour Security Incident Notification &amp; Vulnerability Reporting.</Strong> Upon confirming a
          Security Incident affecting unencrypted Client Data, CIVITAS notifies Client&apos;s designated security
          contact within forty-eight (48) hours, contains and remediates the issue, and delivers a written root-cause
          report within ten (10) business days.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. TRUST &amp; EVIDENTIARY ARCHITECTURE</SectionH2>
        <DocP>
          <Strong>6.1 Evidence Sealing.</Strong> Record captures each AI interaction asynchronously, without runtime
          inference latency impact. Every record is hashed with SHA3-256, signed with Ed25519 and appended to a
          per-tenant hash chain, so any later change, deletion or reordering is detectable. Default retention is 1,095
          days; employment-related records are retained for 1,460 days.
        </DocP>
        <DocP>
          <Strong>6.2 Tenant Isolation.</Strong> Each tenant has its own evidence vault, its own signing chain and its
          own scoped credentials. No tenant&apos;s evidence is stored in, or readable from, another tenant&apos;s vault.
        </DocP>
        <DocP>
          <Strong>6.3 Backup Topology.</Strong> Evidence is held in the tenant&apos;s primary vault and copied to four
          backup targets outside the production account: an isolated evidentiary depot in a separate cloud account, where
          tenant evidence is held under a 1,095-day object-lock retention rule, two operational mirrors on independent
          bare-metal hosts, and an off-site copy with a separate storage provider.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>6. TECHNICAL SPECIFICATIONS &amp; MSA § 7.4 DISCLAIMER</SectionH2>
        <DocP>
          <Strong>6.1 Technical Specifications Only (No Express Warranty).</Strong> The cryptographic controls described
          on this page—including SHA3-256 append-only hashing, Merkle tree attestation, AES-256-GCM encryption at rest,
          TLS 1.3 in transit, and BYOK/HSM key custody—are technical specifications of the EXFCT platform and do not
          constitute an express warranty of regulatory compliance, legal sufficiency, or judicial admissibility.
        </DocP>
        <DocP>
          <Strong>6.2 No Legal Advice; No Warranty of Judicial Admissibility (MSA § 7.4).</Strong> CIVITAS GROUP LLC
          d/b/a EXFCT is a technology infrastructure provider and does not provide legal, regulatory, or audit advice.
          The admissibility, authentication, and evidentiary weight of any Cryptographic Attestation Record (CAR) or VLT record
          in any judicial, arbitral, or administrative proceeding are determined solely by the presiding tribunal under
          applicable rules of evidence.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>REPORT A SECURITY ISSUE</SectionH2>
        <DocP>
          To report a suspected security vulnerability or incident, contact our Security Response Team at{" "}
          <a href="mailto:security@exfct.com" className={linkClass}>
            security@exfct.com
          </a>{" "}
          (or call CIVITAS GROUP LLC at (+1) 954-685-2960).
        </DocP>
      </section>
    </>
  )
}
