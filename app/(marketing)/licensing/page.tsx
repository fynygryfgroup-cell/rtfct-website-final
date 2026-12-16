import { PageBanner } from '@/components/templates'
const childVaults = [
  {
    name: "Alder & Finch",
    status: "Coverage Active",
    audit: "2026-07-08 14:32 UTC",
    retention: "1,042 days remaining",
  },
  {
    name: "Northstar Health",
    status: "Audit Pending",
    audit: "2026-06-29 09:14 UTC",
    retention: "987 days remaining",
  },
  {
    name: "Meridian Capital",
    status: "Coverage Active",
    audit: "2026-07-09 18:06 UTC",
    retention: "1,081 days remaining",
  },
  {
    name: "Civic Transit Authority",
    status: "Coverage Active",
    audit: "2026-07-09 16:22 UTC",
    retention: "1,067 days remaining",
  },
]

const masterSettings = [
  ["PARTNER LEVEL", "Founding Partner"],
  ["BILLING", "Wholesale, per sub-client"],
  ["GLOBAL POLICIES", "14 enforced"],
  ["RETENTION FLOOR", "1,095 days"],
  ["SUB-VAULTS", "4 provisioned"],
]

const partnerLevels = [
  {
    name: "Standard Partner",
    access: "By application",
    billing: "Annual platform fee + wholesale per sub-client",
    includes:
      "Your branded portal, reports and domain. Pay as you go: each client is billed to you at the partner discount, including add-ons and overage.",
  },
  {
    name: "Founding Partner",
    access: "Invitation only",
    billing: "Prepaid annual commitment, drawn down per sub-client",
    includes:
      "A deeper partner discount, a dedicated sovereign node for your client tenants, and wholesale resale rights for Tribunal and the Forensic Module.",
  },
  {
    name: "Global Partner",
    access: "Invitation only",
    billing: "Prepaid annual commitment, drawn down per sub-client",
    includes:
      "The deepest partner discount, everything in Founding Partner, multi-region sovereign deployment and optional territory or vertical exclusivity.",
  },
]

function StatusBadge({ status }: { status: string }) {
  const active = status === "Coverage Active"

  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1 font-montserrat text-[10px] font-light uppercase tracking-[0.15em] ${
        active
          ? "border-prague-gold/50 text-prague-gold"
          : "border-prague-slate/70 text-prague-bone/70"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-prague-gold" : "bg-prague-slate"
        }`}
      />
      {status}
    </span>
  )
}

export default function LicensingPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="sub" eyebrow={"Lift As We Climb"} title={"White-Label Licensing"} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <div className="mx-auto max-w-3xl [&_p]:mx-auto">
          <p className="mt-8 max-w-3xl font-montserrat text-xl font-light leading-relaxed text-prague-bone/70 lg:text-2xl">
            Provision, govern, and audit client vaults under your firm&apos;s
            sovereign license.
          </p>
          <p className="mt-10 max-w-3xl border-l border-prague-gold pl-6 font-montserrat text-base font-light leading-relaxed text-prague-bone/60">
            The white-label program is one partner model with one rule: every
            client you provision is billed to you at a flat wholesale discount off
            the direct list price for its tier. A partner maintains the governing
            parent vault. Each client receives an isolated Sub-Vault with
            inherited policy and independent Coverage.
          </p>
        
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-24 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-montserrat text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            MASTER GOVERNANCE VIEW
          </p>
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            One governing vault. Isolated client records.
          </h2>
          <p className="mt-4 font-montserrat text-xs font-light uppercase tracking-[0.15em] text-prague-bone/40">
            Illustrative mockup — sample data, not live client vaults.
          </p>

          <div className="mt-16">
            <div className="mx-auto max-w-xl border border-prague-gold/60 bg-prague-obsidian p-8 text-center">
              <p className="font-montserrat text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                PARENT VAULT
              </p>
              <h2 className="mt-3 font-montserrat text-2xl font-light text-white">
                Hartwell Legal Group
              </h2>
              <p className="mt-2 font-montserrat text-sm font-light text-prague-bone/60">
                White-label partner · master policy authority
              </p>
            </div>

            <div className="mx-auto h-12 w-px bg-prague-gold/50" />
            <div className="mx-auto hidden h-px w-3/4 bg-prague-gold/50 md:block" />

            <div className="grid gap-5 md:grid-cols-4">
              {childVaults.map((vault) => (
                <article
                  key={vault.name}
                  className="relative border border-prague-slate/50 bg-prague-obsidian p-5 md:before:absolute md:before:-top-5 md:before:left-1/2 md:before:h-5 md:before:w-px md:before:bg-prague-gold/50"
                >
                  <p className="font-montserrat text-[10px] font-light uppercase tracking-[0.18em] text-prague-gold">
                    CHILD SUB-VAULT
                  </p>
                  <h2 className="mt-3 min-h-12 font-montserrat text-lg font-light leading-snug text-white">
                    {vault.name}
                  </h2>
                  <div className="mt-5">
                    <StatusBadge status={vault.status} />
                  </div>
                  <dl className="mt-6 space-y-4 border-t border-prague-slate/30 pt-5">
                    <div>
                      <dt className="font-montserrat text-[9px] font-light uppercase tracking-[0.15em] text-prague-bone/40">
                        LAST AUDIT
                      </dt>
                      <dd className="mt-1 font-montserrat text-xs font-light text-prague-bone/70">
                        {vault.audit}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-montserrat text-[9px] font-light uppercase tracking-[0.15em] text-prague-bone/40">
                        VLT RETENTION
                      </dt>
                      <dd className="mt-1 font-montserrat text-xs font-light text-prague-gold">
                        {vault.retention}
                      </dd>
                      <dd className="mt-1 font-montserrat text-[10px] font-light text-prague-bone/40">
                        1,095-day anchor
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-24 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-montserrat text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            LICENSING
          </p>
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            One wholesale discount. Every tier. Every client.
          </h2>

          <p className="mt-6 max-w-3xl font-montserrat text-base font-light leading-relaxed text-prague-bone/60">
            Your clients use the same tiers as direct clients (Emergent, Practice,
            Firm, Enterprise and Sovereign, with Record or Record + Clearance), so a
            client can grow from one tier to the next without new terms. There are
            no capacity pools, usage audits or graduation triggers. You set your
            own resale price and keep the difference.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {partnerLevels.map((level) => (
              <article key={level.name} className="border border-prague-gold/60 p-8">
                <p className="font-montserrat text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                  {level.access}
                </p>
                <h2 className="mt-4 font-montserrat text-2xl font-light uppercase leading-snug text-white">
                  {level.name}
                </h2>
                <p className="mt-2 font-montserrat text-sm font-light text-prague-bone/70">
                  {level.billing}
                </p>
                <p className="mt-5 font-montserrat text-sm font-light leading-relaxed text-prague-bone/60">
                  {level.includes}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 font-montserrat text-xs font-light uppercase tracking-[0.15em] text-prague-bone/40">
            Partner pricing is provided on application under the Partner Pricing Schedule.
          </p>
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-24 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-montserrat text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            CONTROL PLANE
          </p>
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            Firm authority with client-level visibility.
          </h2>

          <div className="mt-14 grid overflow-hidden border border-prague-slate/50 lg:grid-cols-[320px_1fr]">
            <aside className="border-b border-prague-slate/50 bg-prague-obsidian p-7 lg:border-b-0 lg:border-r">
              <p className="font-montserrat text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                FIRM MASTER SETTINGS
              </p>
              <dl className="mt-7 space-y-5">
                {masterSettings.map(([label, value]) => (
                  <div
                    key={label}
                    className="border-b border-prague-slate/30 pb-4"
                  >
                    <dt className="font-montserrat text-[9px] font-light uppercase tracking-[0.15em] text-prague-bone/40">
                      {label}
                    </dt>
                    <dd className="mt-1 font-montserrat text-sm font-light text-prague-bone/80">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>

            <div className="max-h-[520px] overflow-y-auto p-7">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="font-montserrat text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                  CLIENT SUB-VAULTS
                </p>
                <span className="font-montserrat text-[10px] font-light uppercase tracking-[0.15em] text-prague-bone/40">
                  ILLUSTRATIVE MOCKUP · SAMPLE DATA
                </span>
              </div>

              <div className="space-y-4">
                {childVaults.map((vault, index) => (
                  <article
                    key={vault.name}
                    className="grid gap-5 border border-prague-slate/40 p-5 xl:grid-cols-[1fr_auto_auto] xl:items-center"
                  >
                    <div>
                      <p className="font-montserrat text-[9px] font-light uppercase tracking-[0.15em] text-prague-bone/40">
                        SV-{String(index + 1).padStart(3, "0")}
                      </p>
                      <h2 className="mt-1 font-montserrat text-lg font-light text-white">
                        {vault.name}
                      </h2>
                      <p className="mt-1 font-montserrat text-xs font-light text-prague-bone/50">
                        Audit {vault.audit}
                      </p>
                    </div>
                    <StatusBadge status={vault.status} />
                    <button
                      type="button"
                      disabled
                      title="Illustrative mockup — not a live vault"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 border border-prague-slate/60 bg-transparent px-5 py-3 font-montserrat text-xs font-light uppercase tracking-[0.15em] text-prague-bone/50"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-prague-slate" />
                      MOCKUP · ILLUSTRATIVE
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-24 text-center lg:px-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            Lift as we climb.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-montserrat text-base font-light leading-relaxed text-prague-bone/60">
            Standard Partner is open by application. Founding Partner and Global
            Partner are by invitation.
          </p>
          <a
            href="/contact?interest=partner"
            className="prague-btn mt-10"
          >
            <span className="a-btn-line" aria-hidden="true" />
            APPLY AS A PARTNER →
          </a>
        </div>
      </section>
    </main>
  )
}
