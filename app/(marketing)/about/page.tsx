import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "About — EXFCT",
  description:
    "Corporate identity, contracting entity, and governance posture for CIVITAS GROUP LLC d/b/a EXFCT.",
}

export default function AboutPage(): JSX.Element {
  return (
    <InfoPage
      eyebrow="Organization & Trust"
      title="CIVITAS GROUP LLC d/b/a EXFCT"
      tagline="Structural AI Accountability Infrastructure · Houston, Texas"
    >
      <div className="mx-auto max-w-3xl space-y-10 text-sm font-normal leading-relaxed text-prague-bone/80">
        <section className="space-y-4">
          <h2 className="font-montserrat text-xs font-normal uppercase tracking-[0.14em] text-prague-gold">
            OPERATING &amp; CONTRACTING ENTITY
          </h2>
          <p>
            EXFCT is operated by CIVITAS GROUP LLC, a Delaware limited liability company doing business as EXFCT.
            CIVITAS GROUP LLC is the sole operating and contracting entity for all commercial EXFCT subscriptions,
            Master Services Agreements, Service Level Addenda, Data Processing Addenda, and Partner Agreements.
          </p>
          <p>
            Core platform intellectual property is licensed from FYNYGRYF GROUP LLC, the holding entity, which may also
            act solely as parent licensor and authorized payment collection agent.
          </p>
        </section>

        <section className="grid gap-6 border-y border-white/50 py-8 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.14em] text-prague-gold">PRINCIPAL OFFICE</p>
            <address className="not-italic text-prague-bone/90">
              CIVITAS GROUP LLC d/b/a EXFCT
              <br />
              1501 Tulane Street
              <br />
              Houston, TX 77008
              <br />
              United States
            </address>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.14em] text-prague-gold">GOVERNING LAW &amp; VENUE</p>
            <p className="text-prague-bone/90">
              State of Texas. Exclusive venue in the state courts located in Harris County, Texas or the United States
              District Court for the Southern District of Texas (Houston Division).
            </p>
          </div>
        </section>

        {/* PLACEHOLDER — MAIN SESSION OWNS TRUST & EVIDENTIARY ARCHITECTURE SUMMARY COPY */}
        <section
          aria-label="Trust and Evidentiary Architecture"
          className="border border-white/50 bg-[#050505] p-6 space-y-2"
        >
          <h2 className="font-montserrat text-xs font-normal uppercase tracking-[0.14em] text-prague-gold">
            TRUST &amp; EVIDENTIARY ARCHITECTURE
          </h2>
          <p className="text-xs text-prague-bone/60">
            Trust &amp; Evidentiary Architecture summary pending publication.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-montserrat text-xs font-normal uppercase tracking-[0.14em] text-prague-gold">
            CANONICAL DOCUMENTATION
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/legal/msa" className="prague-btn">
              <span className="a-btn-line" />
              MASTER SERVICES AGREEMENT
            </Link>
            <Link href="/trust/security" className="prague-btn">
              <span className="a-btn-line" />
              SECURITY &amp; TRUST
            </Link>
            <Link href="/plans" className="prague-btn">
              <span className="a-btn-line" />
              LICENSING &amp; PLANS
            </Link>
            <Link href="/contact" className="prague-btn">
              <span className="a-btn-line" />
              CONTACT
            </Link>
          </div>
        </section>
      </div>
    </InfoPage>
  )
}
