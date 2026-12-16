"use client"
import { PageBanner } from '@/components/templates'
import OmnibusSource from '@/components/OmnibusSource';

export default function InterceptorPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <PageBanner size="section" eyebrow={"The Evolution"} title={"We are evolving as the laws evolve."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <div className="mx-auto max-w-3xl [&_p]:mx-auto">
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            From Passive Records to Active Enforcement. The shift from Documentation to Prevention is the threshold every enterprise must cross. The question is not whether you will cross it. The question is whether your evidence substrate makes the crossing defensible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="prague-btn">
              <span className="a-btn-line" />
              GET STARTED →
            </a>
            <a href="#gateway-architecture" className="prague-btn-bone">
              <span className="a-btn-line" />
              SEE THE ARCHITECTURE →
            </a>
          </div>
        
        </div>
      </section>

      {/* SECTION 1.5: EVOLUTION NARRATIVE */}
      <section className="py-20 px-8 lg:px-20 border-t border-prague-slate/20">
        <div className="max-w-4xl mx-auto">
          <p className="text-prague-bone/80 text-lg lg:text-xl leading-relaxed mb-8">
            The competitors are selling Governance as a static state. We are selling Wave Survival.
          </p>
          <div className="space-y-6 text-prague-bone/60 leading-relaxed">
            <p>
              <span className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">August 2, 2026:</span>{" "}
              Article 50 Transparency. The foundation is the record.
            </p>
            <p>
              <span className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">January 1, 2027:</span>{" "}
              US State AI Laws. The gate is active enforcement.
            </p>
            <p>
              <span className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">December 2, 2027:</span>{" "}
              Annex III High-Risk. The reckoning is structural.
              <OmnibusSource />
            </p>
          </div>
          <div className="border-l-2 border-prague-gold pl-6 mt-10">
            <p className="text-prague-bone/80 italic text-lg">
              You cannot buy prevention in 2027 with a log file from 2026. The Clearance is the evolution of the VLT from witness to sentry.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT IS CLEARANCE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                WHAT IS CLEARANCE
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                The enforcement gateway
              </h2>
              <p className="text-prague-bone/60 mb-8">
                Clearance sits between your applications and AI systems as a transparent enforcement layer. Every inference request passes through Clearance, where it is evaluated against your coverage policy matrix in real-time.
              </p>
              <p className="text-prague-bone/60 mb-8">
                Every inference request is logged to the VLT with a cryptographic signature and forwarded, whether it is allowed or held for review. Every interaction generates a tamper-evident evidentiary artifact, regardless of the enforcement outcome.
              </p>
              <div className="border-l-2 border-prague-gold pl-6">
                <p className="text-prague-bone/80 italic">
                  &ldquo;The shift from Documentation to Prevention is not a single threshold. It is a structural evolution. Every wave you survive makes the next one survivable.&rdquo;
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                {
                  label: "REAL-TIME EVALUATION",
                  desc: "Every inference request evaluated against your policy matrix before reaching the AI system.",
                },
                {
                  label: "CRYPTOGRAPHIC SIGNING",
                  desc: "SHA3-256 signature on every interaction. Every request, response, and policy evaluation cryptographically sealed.",
                },
                {
                  label: "POLICY MATRIX",
                  desc: "Jurisdiction-specific coverage rules. Industry-specific enforcement. Custom evaluation logic for your organization.",
                },
              ].map((item, i) => (
                <div key={i} className="border border-prague-slate/40 p-4">
                  <p className="text-prague-gold font-montserrat text-xs tracking-wider uppercase mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm text-prague-bone/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GATEWAY ARCHITECTURE */}
      <section id="gateway-architecture" className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            ARCHITECTURE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            How Clearance works
          </h2>

          <div className="border border-prague-slate/30 p-12 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-6">
              {/* Architecture flow */}
              <div className="w-full grid grid-cols-5 gap-4 items-center text-center">
                <div className="border border-prague-slate/40 p-4">
                  <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">YOUR APP</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Inference Request</p>
                </div>
                <div className="flex justify-center">
                  <span className="text-prague-gold font-montserrat text-lg">&rarr;</span>
                </div>
                <div className="border-2 border-prague-gold p-4">
                  <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">CLEARANCE</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Policy Evaluation</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">SHA3-256 Signing</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Allow / Hold</p>
                </div>
                <div className="flex justify-center">
                  <span className="text-prague-gold font-montserrat text-lg">&rarr;</span>
                </div>
                <div className="border border-prague-slate/40 p-4">
                  <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">AI MODEL</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Covered Request</p>
                </div>
              </div>

              <div className="flex justify-center">
                <span className="text-prague-bronze font-montserrat text-lg">&darr;</span>
              </div>

              <div className="border border-prague-slate/40 p-4 w-64 text-center">
                <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">VLT VAULT</p>
                <p className="font-montserrat text-[9px] text-prague-bone/40">1,095-Day Immutable Storage</p>
                <p className="font-montserrat text-[9px] text-prague-bone/40">Signed Artifacts</p>
              </div>
            </div>
          </div>

          <p className="text-center font-montserrat text-xs text-prague-bone/40 mt-8">
            Simplified architecture diagram. Full technical specification available in Documentation.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
            {[
              {
                num: "01",
                title: "INTERCEPT",
                desc: "Every inference request is intercepted in the request path before it reaches the AI system. The gateway is designed so every request passes through the enforcement layer.",
              },
              {
                num: "02",
                title: "EVALUATE",
                desc: "The request is evaluated against your active coverage policy matrix at inference time. Jurisdiction-specific rules resolve before the request is forwarded.",
              },
              {
                num: "03",
                title: "LOG & FORWARD",
                desc: "Every request is logged to the VLT with a SHA3-256 signature and forwarded — allowed or held for review. The evidentiary artifact is created regardless of the outcome.",
              },
            ].map((item) => (
              <div key={item.num} className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-3xl font-light mb-3">{item.num}</p>
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">{item.title}</p>
                <p className="text-sm text-prague-bone/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3.5: COMPETITIVE INTERCEPT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            WHY CLEARANCE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Not parity. Intercept.
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                label: "TOXIC ASSET DETECTION",
                narrative: "If it is not in the VLT, it is a Toxic Asset.",
                desc: "Unlogged inference is not just an inventory gap. It is liability. Every shadow AI call is an evidentiary hole a regulator will find.",
              },
              {
                label: "THE JURISDICTIONAL ENGINE",
                narrative: "We do not map risks. We map enforcement dates.",
                desc: "Our coverage graph is a timeline, not a diagram. Every policy is pinned to a statutory deadline, not a best-practice framework.",
              },
              {
                label: "THE 13 DEADLINES AS CODE",
                narrative: "Every wave gets a versioned policy package.",
                desc: "Not a PDF. A versioned exfct-policy-wave-N package deployed to your enforcement layer. Coverage as infrastructure, not documentation.",
              },
              {
                label: "FORENSIC RELAY",
                narrative: "One-click export to your SIEM.",
                desc: "Splunk, Sentinel, Datadog. If the VLT does not show up in the CISO\u2019s existing security stack, we do not exist to them.",
              },
              {
                label: "PROOF OF CHAIN",
                narrative: "Proof of Decision vs. Proof of Architecture.",
                desc: "Others sign decisions. EXFCT signs the entire evidentiary chain. Every request, every evaluation, every policy version, cryptographically sealed.",
              },
              {
                label: "PARTNER POSITION",
                narrative: "Explainability is not our lane.",
                desc: "Fiddler tells you why the model drifted. EXFCT proves you knew it drifted and did nothing. We are the accountability layer, not the observability layer.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-xs tracking-wider uppercase mb-2">
                  {item.label}
                </p>
                <p className="text-prague-bone/90 font-montserrat text-lg font-light mb-3">
                  {item.narrative}
                </p>
                <p className="text-sm text-prague-bone/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CLEARANCE AVAILABILITY */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            AVAILABLE · STARTS IN WATCH MODE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Clearance availability
          </h2>
          <p className="text-prague-bone/60 max-w-3xl mx-auto">
            The Clearance is an enforcement overlay on a Record tier, not a standalone tier. It is
            available now: every deployment starts in watch mode, then moves rules to review or
            blocking when you are ready. It is sold as the + tier of every Record plan, from $44,000 a year.
          </p>
          <p className="text-prague-bone/60 max-w-3xl mx-auto mt-6">
            Record coverage is available today across five tiers, from $24,000 a year, each carrying
            exfct, the VLT, policy packs for all jurisdictions, and tamper-evident attestations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a href="/plans" className="prague-btn">
              <span className="a-btn-line" />
              SEE PRICING →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            ACTIVATE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Deploy inference-time enforcement
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Add enforcement to your Record tier: start in watch mode, see what it would catch, then switch on review or blocking per rule.
          </p>
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            GET STARTED →
          </a>
        </div>
      </section>
    </main>
  )
}
