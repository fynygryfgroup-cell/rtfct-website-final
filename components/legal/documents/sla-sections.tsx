import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function SlaSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Service Levels (SLA)</DocTitle>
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
          This guide summarizes our monthly uptime guarantees, Severity 1–4 incident response targets, and service
          credit remedies across all five EXFCT deployment tiers.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. TIERED CONTRACTUAL SLA COMMITMENTS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Contractual SLA availability commitments apply across Emergent,
              Practice, Firm, Enterprise, and Sovereign (and Dedicated Infrastructure) deployments as specified in your
              executed Order Form and SLA Schedule.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. 30-MINUTE 24/7 CRITICAL RESPONSE FOR FIRM+:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Firm, Enterprise, and Sovereign clients receive 24/7/365 coverage with a
              30-minute initial response target for Severity 1 production incidents.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. CLEAR SERVICE CREDITS &amp; TERMINATION RIGHT:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Uptime shortfalls earn automatic monthly invoice credits up to 35%, plus
              a right to terminate with a pro-rata refund if uptime misses target for three consecutive months.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: Incorporation into Customer Agreements</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Service Level Addendum (&quot;SLA&quot;) is incorporated into the EXFCT
          Master Services Agreement (&quot;Agreement&quot;) and applicable Order Form between CIVITAS GROUP LLC d/b/a
          EXFCT (&quot;CIVITAS&quot;) and Client.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. MONTHLY UPTIME COMMITMENTS</SectionH2>
        <DocP>
          <Strong>1.1 Target Availability.</Strong> CIVITAS commits to the Contractual SLA availability tier specified
          in Client&apos;s executed Order Form for the production VLT ingestion API, Clearance inline reverse-proxy
          gateway, and Tribunal runtime control plane during each calendar month:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Emergent &amp; Practice Tiers:</Strong> Standard Contractual SLA (as specified in the executed Order
            Form)
          </li>
          <li>
            <Strong>Firm &amp; Enterprise Tiers:</Strong> Priority Contractual SLA (as specified in the executed Order
            Form)
          </li>
          <li>
            <Strong>Sovereign Tier (and Dedicated Infrastructure Add-On):</Strong> Sovereign Contractual SLA (as
            specified in the executed Order Form)
          </li>
        </ul>
        <DocP>
          <Strong>1.2 Uptime Formula &amp; Exclusions.</Strong> Monthly Uptime Percentage equals ((Total Minutes in
          Month - Unscheduled Downtime Minutes) / Total Minutes in Month) x 100. Unscheduled Downtime means five (5) or
          more consecutive minutes of complete unavailability of production VLT ingestion, Clearance routing, or
          Tribunal evaluation, excluding: (a) Scheduled Maintenance (Sundays 00:00–04:00 UTC with at least 72
          hours&apos; prior notice, max 4 hours/month); (b) emergency CVSS &gt;= 9.0 security patching; (c) failures in
          Client&apos;s applications, networks, BYOK key revocation, misconfigured Client Logic Gates, or third-party
          foundation model providers (e.g., OpenAI, Anthropic, AWS Bedrock, Google Vertex, Azure AI); and (d) lawful
          suspension or Force Majeure Events.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. SUPPORT CHANNELS, SEVERITY LEVELS &amp; RESPONSE TARGETS</SectionH2>
        <DocP>
          <Strong>2.1 Support Coverage.</Strong>
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Standard Support (Emergent &amp; Practice):</Strong> Email and Client Portal ticketing during
            Business Hours (Monday–Friday, 08:00–18:00 Central Time, excluding U.S. federal holidays).
          </li>
          <li>
            <Strong>Priority Enterprise Support (Firm, Enterprise &amp; Sovereign):</Strong> 24/7/365 coverage for
            Severity 1 and Severity 2 incidents via Client Portal, priority email, phone/bridge escalation, and Named
            Technical Account Manager.
          </li>
        </ul>
        <DocP>
          <Strong>2.2 Incident Severity Matrix.</Strong>
        </DocP>
        <ul className="list-disc space-y-4 pl-6 text-prague-bone/80">
          <li>
            <Strong>
              Severity 1 (Critical — Production VLT ingestion halted, Clearance gateway blocking valid traffic, or
              confirmed Security Incident):
            </Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Emergent / Practice Initial Response: 4 Business Hours</li>
              <li>Firm / Enterprise / Sovereign Initial Response: 30 Minutes (24/7/365)</li>
              <li>
                Updates &amp; Target Resolution: Hourly updates; continuous engineering until workaround or fix (Target:
                &lt; 4 hours).
              </li>
            </ul>
          </li>
          <li>
            <Strong>
              Severity 2 (High — Material Clearance latency degradation, Tribunal rule evaluation error, or SIEM relay
              interruption with no workaround):
            </Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Emergent / Practice Initial Response: 8 Business Hours</li>
              <li>Firm / Enterprise / Sovereign Initial Response: 2 Hours (24/7/365)</li>
              <li>Updates &amp; Target Resolution: Every 4 hours; workaround or fix within 12 hours.</li>
            </ul>
          </li>
          <li>
            <Strong>
              Severity 3 (Medium — Non-critical UI issue or Fault Line Report delay where core ingestion/gating operates
              normally):
            </Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Emergent / Practice Initial Response: 1 Business Day</li>
              <li>Firm / Enterprise / Sovereign Initial Response: 8 Business Hours</li>
              <li>Updates &amp; Target Resolution: Daily updates; scheduled in next release sprint.</li>
            </ul>
          </li>
          <li>
            <Strong>
              Severity 4 (Low — General configuration inquiry, documentation question, or enhancement request):
            </Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Emergent / Practice Initial Response: 2 Business Days</li>
              <li>Firm / Enterprise / Sovereign Initial Response: 1 Business Day</li>
              <li>Updates &amp; Target Resolution: Handled during standard business hours.</li>
            </ul>
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>3. SERVICE CREDITS &amp; EXCLUSIVE REMEDY</SectionH2>
        <DocP>
          <Strong>3.1 Service Credit Schedule.</Strong> If Monthly Uptime falls below Client&apos;s tier commitment,
          Client may claim a Service Credit calculated as a percentage of one-twelfth (1/12th) of the annual
          subscription fee for the affected Product:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Band 1 Shortfall (Below Contractual SLA Target):</Strong> 10% monthly service credit
          </li>
          <li>
            <Strong>Band 2 Shortfall (Material Availability Miss):</Strong> 15%–25% monthly service credit per executed
            SLA Schedule
          </li>
          <li>
            <Strong>Band 3 Shortfall (Extended Unscheduled Downtime):</Strong> Up to 35% monthly service credit per
            executed SLA Schedule
          </li>
        </ul>
        <DocP>
          <Strong>3.2 Claim Procedure &amp; Chronic Failure Remedy.</Strong> Claims must be submitted via the Client
          Portal within thirty (30) days after the end of the affected month with supporting logs. Approved credits
          apply to Client&apos;s next invoice. Per MSA § 9.5, Service Credits are Client&apos;s sole and exclusive
          monetary remedy for availability or support shortfalls; however, if CIVITAS misses its Monthly Uptime
          commitment for three (3) consecutive months, Client may terminate the affected Order Form on thirty (30)
          days&apos; written notice and receive a pro-rata refund of prepaid, unused fees. For support escalation,
          contact{" "}
          <a href="mailto:support@exfct.com" className={linkClass}>
            support@exfct.com
          </a>{" "}
          or (+1) 954-685-2960.
        </DocP>
      </section>
    </>
  )
}
