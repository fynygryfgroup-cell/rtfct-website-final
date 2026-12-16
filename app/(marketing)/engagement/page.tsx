import { PageBanner } from '@/components/templates'
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Engagement Models — EXFCT",
  description:
    "Three models. One structural standard. Deployed your way.",
}

const verticals = [
  "Legal: ABA Model Rules, Texas TRAIGA, eDiscovery, state bar ethics",
  "Healthcare: HIPAA, HITECH, PHI protection, clinical audit trails",
  "Finance: SEC, FINRA, DORA, MiFID II, market abuse detection",
  "Government: EO 14409, FedRAMP path, FISMA, FOIA, state procurement",
  "HR: Illinois, NYC, Colorado, EEOC, California ADM, candidate consent",
  "EU Standard: Article-by-Article EU AI Act coverage, GDPR alignment, multi-lingual transparency",
]

const models = [
  {
    eyebrow: "VERTICALS",
    title: "TURNKEY COMPLIANCE.",
    introduction:
      "The fastest path. Choose your industry. Deploy in 48 hours. Start with a pre-built enforcement layer mapped to your industry's primary regulations.",
    details: verticals,
    listLabel: "Each vertical includes:",
    included: [
      "Pre-built regulatory mapping",
      "Fixed base pricing + per-system rate",
      "Industry-specific evidentiary exports",
      "Priority regulatory update notifications",
      "12-month minimum commitment",
    ],
    bestFor:
      "Organizations with standard compliance needs who want immediate deployment without custom engineering.",
    cta: {
      label: "EXPLORE VERTICALS",
      href: "/verticals",
    },
  },
  {
    eyebrow: "BRING YOUR OWN POLICY",
    title: "DEDICATED SUBSTRATE.",
    introduction:
      "The custom path. You have your own regulatory framework, internal compliance policies, or proprietary risk models. We ingest them into the EXFCT enforcement layer and build a dedicated substrate around your requirements.",
    details: [],
    listLabel: "The Dedicated Substrate includes:",
    included: [
      "Custom policy ingestion and mapping",
      "Bespoke evidentiary export formats",
      "Private model hosting options",
      "Dedicated implementation engineering",
      "Custom audit trail structures",
      "Enterprise SLA and support",
    ],
    bestFor:
      "Enterprises with unique compliance frameworks, multi-jurisdictional requirements, or proprietary governance models that do not fit standard vertical templates.",
    cta: {
      label: "LEARN ABOUT DEDICATED SUBSTRATE",
      href: "/contact",
    },
  },
  {
    eyebrow: "WHITE LABEL",
    title: "SOVEREIGN VAULT.",
    introduction:
      "The channel path. You do not use EXFCT. You sell it. The infrastructure is invisible. Your brand is absolute. Your clients see your logo, your domain, your legal disclaimers. You deliver structural compliance as a managed service.",
    details: [],
    listLabel: "The white-label program (Lift As We Climb) includes:",
    included: [
      "One flat wholesale discount off list price on every sub-client tier",
      "Sub-vault architecture for client isolation",
      "Reseller billing and tenant management",
      "Custom branding and domain configuration",
      "Priority support and regulatory pipeline",
      "Managed evidentiary service delivery",
    ],
    bestFor:
      "Law firms, consultancies, compliance providers, and enterprise channel partners who want to resell structural compliance under their own authority.",
    cta: {
      label: "EXPLORE SOVEREIGN VAULT",
      href: "/licensing",
    },
  },
]

const ctaClass =
  "prague-btn"

export default function EngagementPage(): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <PageBanner size="sub" eyebrow={"Engagement Models"} title={"Choose Your Enforcement Path."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <div className="mx-auto max-w-3xl [&_p]:mx-auto">
          <p className="mt-8 max-w-3xl text-xl font-light leading-relaxed text-prague-bone/70 lg:text-2xl">
            Three models. One structural standard. Deployed your way.
          </p>
        
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            THE EXFCT ENGAGEMENT MODEL
          </p>
          <p className="mt-6 text-xl font-light leading-relaxed text-prague-bone/70">
            EXFCT is not a single product. It is a compliance infrastructure
            that adapts to your organization size, regulatory complexity, and
            operational maturity. Every path uses the same Sidecar Capture
            foundation, the same VLT ledger, and the same cryptographic
            standard. The difference is how quickly you deploy and how deeply
            you customize.
          </p>
        </div>
      </section>

      {models.map((model, index) => (
        <section
          key={model.eyebrow}
          className={`px-8 py-20 lg:px-20 ${
            index !== 0 ? "border-t border-prague-slate/30" : ""
          }`}
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              {model.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-light leading-tight text-white lg:text-5xl">
              {model.title}
            </h2>
            <p className="mt-6 max-w-4xl text-base font-light leading-relaxed text-prague-bone/60">
              {model.introduction}
            </p>

            <div
              className={`mt-12 grid gap-10 ${
                model.details.length > 0 ? "lg:grid-cols-2" : ""
              }`}
            >
              {model.details.length > 0 && (
                <div>
                  <div className="space-y-3">
                    {model.details.map((detail) => (
                      <p
                        key={detail}
                        className="border-l border-prague-slate/70 pl-4 text-sm font-light leading-relaxed text-prague-bone/60"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              <div className={model.details.length === 0 ? "max-w-2xl" : ""}>
                <p className="text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                  {model.listLabel}
                </p>
                <div className="mt-5 space-y-3">
                  {model.included.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 bg-prague-gold" />
                      <p className="text-sm font-light leading-relaxed text-prague-bone/60">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-prague-slate/30 pt-8">
              <p className="text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                BEST FOR
              </p>
              <p className="mt-3 max-w-4xl text-sm font-light leading-relaxed text-prague-bone/60">
                {model.bestFor}
              </p>
              <Link href={model.cta.href} className={`${ctaClass} mt-8`}>
                {model.cta.label}
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            THE VANGUARD COHORT
          </p>
          <h2 className="mt-4 text-4xl font-light leading-tight text-white lg:text-5xl">
            A co-development partnership.
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-prague-bone/60">
            Every vertical maintains a dedicated Vanguard cohort of early
            adopters. Vanguard membership is limited to 20 organizations per
            vertical. It is not a discount program. It is a co-development
            partnership.
          </p>

          <p className="mt-10 text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
            Vanguard members receive:
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {[
              "20% discounted base pricing for the first 12 months",
              "Priority regulatory update pipelines",
              "Direct implementation support",
              "Quarterly feedback sessions with the product team",
              "Early access to new vertical features and coverage expansions",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 bg-prague-gold" />
                <p className="text-sm font-light leading-relaxed text-prague-bone/60">
                  {item}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm font-light leading-relaxed text-prague-bone/50">
            Vanguard cohorts are reviewed quarterly. Application does not
            guarantee acceptance. Priority is given to organizations with
            complex regulatory exposure who are willing to provide structured
            feedback.
          </p>
          <Link href="/vanguard" className={`${ctaClass} mt-8`}>
            APPLY FOR THE VANGUARD COHORT
          </Link>
        </div>
      </section>

      <section className="px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            WHICH PATH IS RIGHT FOR YOU?
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              "If you need standard industry compliance and want to deploy this week, choose a Vertical.",
              "If you have proprietary policies or complex multi-jurisdictional requirements, choose Dedicated Substrate.",
              "If you are a law firm or consultancy who wants to resell compliance, choose Sovereign Vault.",
              "If you want to shape the product and get early access, apply for the Vanguard Cohort.",
            ].map((path) => (
              <p
                key={path}
                className="border border-prague-slate/50 p-6 text-sm font-light leading-relaxed text-prague-bone/60"
              >
                {path}
              </p>
            ))}
          </div>
          <p className="mt-10 border-l border-prague-gold pl-6 text-base font-light leading-relaxed text-prague-bone/70">
            All paths share the same foundation: Sidecar Capture, immutable VLT
            logging, and 1,095-day evidentiary retention. The difference is how
            you engage.
          </p>
          <Link href="/contact" className={`${ctaClass} mt-10`}>
            SCHEDULE A STRUCTURAL ASSESSMENT
          </Link>
        </div>
      </section>
    </main>
  )
}
