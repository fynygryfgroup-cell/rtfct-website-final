import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function CryptographicWarrantySections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Cryptographic Integrity &amp; Verification Warranty</DocTitle>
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
          This guide specifies the cryptographic algorithms, key-management boundaries, hash-chain architecture, and
          evidentiary verification artifacts that protect every record sealed across the EXFCT infrastructure.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. DETERMINISTIC SEALING AT THE MOMENT OF CAPTURE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Every interaction, policy verdict, or agent gate event ingested into the
              VLT is hashed with SHA3-256, signed with Ed25519 digital signatures, and chained into an append-only
              per-tenant Merkle tree with monotonic timestamps.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. ZERO-KNOWLEDGE ENCRYPTION &amp; FIPS 140-3 HSM / BYOK:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Payloads are encrypted at rest with AES-256-GCM inside FIPS 140-3 Level
              3 Hardware Security Modules, with Customer-Managed Keys (BYOK) available so CIVITAS GROUP LLC never holds
              plaintext access to your data.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. INDEPENDENT, CLIENT-SIDE CRYPTOGRAPHIC VERIFICATION:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Every export includes a machine-verifiable Cryptographic Hash &amp;
              Merkle Verification Receipt and Chain-of-Custody Certificate allowing auditors, regulators, or opposing
              counsel to verify integrity mathematically without trusting a UI dashboard.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: Scope of cryptographic warranty</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Cryptographic Integrity &amp; Verification Warranty applies to records
          sealed within the EXFCT VLT (Verified Ledger Trail) across Record, Clearance, and Tribunal deployments
          governed by an executed EXFCT Master Services Agreement (&quot;MSA&quot;) and Order Form with CIVITAS GROUP
          LLC, a Delaware limited liability company doing business as EXFCT (&quot;CIVITAS&quot;).
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. CRYPTOGRAPHIC SEALING &amp; HASH-CHAIN ARCHITECTURE</SectionH2>
        <DocP>
          <Strong>1.1 Deterministic Capture Pipeline.</Strong> At the moment an event is captured by Record, evaluated
          by Clearance, or gated by Tribunal, the EXFCT sealing engine executes a deterministic four-step cryptographic
          pipeline before committing the record to persistent storage:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>(a) Canonical Serialization &amp; SHA3-256 Digest:</Strong> The payload and associated metadata
            (tenant identifier, monotonic sequence number, UTC timestamp, and active policy-pack hash) are canonically
            serialized and hashed using SHA3-256 (FIPS 202) to produce a collision-resistant 256-bit cryptographic
            digest.
          </li>
          <li>
            <Strong>(b) Ed25519 Digital Signature:</Strong> Each record digest is signed using Ed25519 (RFC 8032)
            elliptic-curve digital signatures bound to the tenant&apos;s isolated signing key context, establishing
            non-repudiable origin and timestamp authenticity.
          </li>
          <li>
            <Strong>(c) Append-Only Per-Tenant Merkle Hash Chain:</Strong> Each signed record is linked to the
            immediately preceding record digest within a dedicated, append-only per-tenant Merkle hash chain. Any
            post-capture alteration, deletion, or reordering of a single bit invalidates all subsequent Merkle root
            proofs in the chain.
          </li>
          <li>
            <Strong>(d) AES-256-GCM Envelope Encryption:</Strong> Sealed payloads are encrypted at rest using
            AES-256-GCM authenticated encryption with unique per-record data encryption keys (DEKs) wrapped by
            tenant-isolated key encryption keys (KEKs).
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>2. KEY MANAGEMENT, HSM BOUNDARIES &amp; ZERO-KNOWLEDGE CUSTODY</SectionH2>
        <DocP>
          <Strong>2.1 FIPS 140-3 Level 3 Hardware Security Modules.</Strong> All tenant KEKs and Ed25519 signing keys
          are generated, stored, and executed within FIPS 140-3 Level 3 validated Hardware Security Modules (HSMs) with
          strict logical and cryptographic tenant partitioning.
        </DocP>
        <DocP>
          <Strong>2.2 Customer-Managed Keys (BYOK).</Strong> Enterprise and Sovereign tier clients may bind their own
          external Key Management Service (AWS KMS, Azure Key Vault, Google Cloud KMS, or HashiCorp Vault). Under BYOK
          configurations, CIVITAS holds no independent decryption capability; if Client revokes key access, encrypted
          payloads become cryptographically unrecoverable.
        </DocP>
        <DocP>
          <Strong>2.3 Transport Security.</Strong> All API ingestion endpoints, Clearance reverse-proxy gateways, and
          Tribunal runtime connectors enforce TLS 1.3 with Perfect Forward Secrecy (PFS).
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. VERIFICATION ARTIFACTS &amp; EVIDENTIARY AUTHENTICATION</SectionH2>
        <DocP>
          <Strong>3.1 Official Cryptographic Outputs.</Strong> Every VLT record and discovery export is accompanied by
          machine-verifiable cryptographic proof artifacts:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>(a) Cryptographic Hash &amp; Merkle Verification Receipt:</Strong> A standalone JSON/CLI-verifiable
            proof package containing the record&apos;s SHA3-256 digest, Ed25519 signature, public verification key
            fingerprint, monotonic counter, and Merkle inclusion path.
          </li>
          <li>
            <Strong>(b) Chain-of-Custody Certificate:</Strong> An immutable lineage record documenting capture
            timestamp, ingestion source (Record, Clearance, or Tribunal), storage replication events, access logs, and
            export verification.
          </li>
          <li>
            <Strong>(c) Policy Pack &amp; Rule Snapshot Hash:</Strong> For Clearance and Tribunal events, a
            cryptographic hash binding the exact version of the jurisdictional rulebook active at the millisecond of
            evaluation.
          </li>
        </ul>
        <DocP>
          <Strong>3.2 Independent Verification &amp; FRE 902(13)/(14) Support.</Strong> Clients, external auditors, and
          opposing counsel can independently recompute SHA3-256 digests and validate Ed25519 signatures and Merkle
          proofs offline using standard open-source cryptographic libraries, supporting authentication of certified
          electronic records under Federal Rules of Evidence 902(13) and 902(14).
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. CRYPTOGRAPHIC INTEGRITY WARRANTY &amp; LEGAL QUALIFICATIONS</SectionH2>
        <DocP>
          <Strong>4.1 Technical Integrity Warranty.</Strong> CIVITAS warrants that: (a) the cryptographic sealing,
          hashing, signing, and encryption mechanisms described in Sections 1 and 2 operate continuously for all
          production VLT records during the contracted subscription term and any active VLT Legal Escrow period; and (b)
          any post-capture alteration of a sealed VLT record will be mathematically detectable through Merkle hash-chain
          verification.
        </DocP>
        <DocP>
          <Strong>4.2 Legal &amp; Evidentiary Qualification.</Strong> Cryptographic verification proves mathematical
          integrity and non-alteration from the moment of capture; it does not verify the underlying truthfulness of
          third-party inputs prior to capture, constitute legal advice, or guarantee that a court or regulatory body will
          admit a specific record or deem Client&apos;s AI systems compliant with applicable law.
        </DocP>
        <DocP>
          Contact: CIVITAS GROUP LLC d/b/a EXFCT · 1501 Tulane Street, Houston, TX 77008 ·{" "}
          <a href="mailto:security@exfct.com" className={linkClass}>
            security@exfct.com
          </a>{" "}
          ·{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          · (+1) 954-685-2960.
        </DocP>
      </section>
    </>
  )
}
