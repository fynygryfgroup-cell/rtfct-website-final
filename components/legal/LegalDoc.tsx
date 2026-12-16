import type { ReactNode } from "react"
import { InfoPage } from '@/components/templates'

/**
 * Prague Architecture legal document primitives for rtfct-website.
 *
 * Canonical legal copy is ported verbatim from the legacy rtfct-vlt site; these
 * primitives render it inside the site's 4-frame chrome using Montserrat only
 * (no Times New Roman / Courier New) per the July 6, 2026 typography canon.
 */

export const legalLinkClass =
  "text-prague-gold underline underline-offset-4 transition-colors duration-200 hover:text-prague-bone"

export type LegalPrimitives = {
  DocTitle: (props: { children: ReactNode }) => JSX.Element
  LastUpdatedLine: () => JSX.Element
  RadicalWrap: (props: { children: ReactNode }) => JSX.Element
  RadicalH2: (props: { children: ReactNode }) => JSX.Element
  LeadH2: (props: { children: ReactNode }) => JSX.Element
  SectionH2: (props: { children: ReactNode }) => JSX.Element
  EmphasisH2: (props: { children: ReactNode }) => JSX.Element
  ItalicLead: (props: { children: ReactNode }) => JSX.Element
  PlainEm: (props: { children: ReactNode }) => JSX.Element
  AddressBlock: (props: { children: ReactNode }) => JSX.Element
  DocP: (props: { children: ReactNode }) => JSX.Element
  Strong: (props: { children: ReactNode }) => JSX.Element
  Hr: () => JSX.Element
  UsResidentsTable: () => JSX.Element
  linkClass: string
}

function UsResidentsTable(): JSX.Element {
  const rows: Array<[string, string, string]> = [
    ["A. Identifiers", "Real name, alias, postal address, telephone, IP address, email address", "YES"],
    ["B. Personal info categories", "Name, contact information, employment history, financial info", "YES"],
    ["C. Protected classification", "Gender, age, demographic data", "YES"],
    ["D. Commercial info", "Transaction information, purchase history", "YES"],
    ["E. Biometric info", "Fingerprints and voiceprints", "NO"],
    ["F. Internet activity", "Browsing history, interactions with websites/ads", "YES"],
    ["G. Geolocation data", "Device location (imprecise)", "YES"],
    ["H. Audio/Visual info", "Call recordings created in connection with business activities", "YES"],
    ["I. Professional info", "Business contact details, job titles", "YES"],
    ["J. Education info", "Student records", "NO"],
    ["K. Inferences", "Inferences drawn from collected personal information", "YES"],
    ["L. Sensitive info", "Account login info, financial info, precise geolocation", "YES"],
  ]
  const cell = "border border-prague-slate/50 px-3 py-2 align-top"
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-prague-slate/50 text-left text-sm">
        <thead>
          <tr className="border-b border-prague-slate/50 bg-prague-slate/20">
            <th className={`${cell} text-prague-bone`}>Category</th>
            <th className={`${cell} text-prague-bone`}>Examples</th>
            <th className={`${cell} text-prague-bone`}>Collected</th>
          </tr>
        </thead>
        <tbody className="text-prague-bone/80">
          {rows.map(([category, examples, collected]) => (
            <tr key={category}>
              <td className={`${cell} text-prague-bone`}>{category}</td>
              <td className={cell}>{examples}</td>
              <td className={`${cell} text-prague-bone`}>{collected}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function createLegalPrimitives(lastUpdated: string): LegalPrimitives {
  const DocTitle = (_props: { children: ReactNode }): JSX.Element => <></>

  const LastUpdatedLine = (): JSX.Element => <></>

  const RadicalWrap = ({ children }: { children: ReactNode }): JSX.Element => (
    <section className="mt-10 space-y-5 border-l-2 border-prague-gold pl-5">{children}</section>
  )

  const RadicalH2 = ({ children }: { children: ReactNode }): JSX.Element => (
    <h2 className="font-montserrat text-lg font-light uppercase tracking-wide text-prague-bone">{children}</h2>
  )

  const LeadH2 = ({ children }: { children: ReactNode }): JSX.Element => (
    <h2 className="font-montserrat text-lg font-light uppercase tracking-wide text-prague-bone">{children}</h2>
  )

  const SectionH2 = ({ children }: { children: ReactNode }): JSX.Element => (
    <h2 className="font-montserrat text-xl font-light uppercase tracking-wide text-prague-bone">{children}</h2>
  )

  const EmphasisH2 = ({ children }: { children: ReactNode }): JSX.Element => (
    <h2 className="font-montserrat text-xl font-light uppercase tracking-wide text-prague-gold">{children}</h2>
  )

  const ItalicLead = ({ children }: { children: ReactNode }): JSX.Element => (
    <p className="italic text-prague-bone/70">{children}</p>
  )

  const PlainEm = ({ children }: { children: ReactNode }): JSX.Element => (
    <em className="text-prague-bone/90">{children}</em>
  )

  const AddressBlock = ({ children }: { children: ReactNode }): JSX.Element => (
    <address className="not-italic leading-relaxed text-prague-bone/90">{children}</address>
  )

  const DocP = ({ children }: { children: ReactNode }): JSX.Element => (
    <p className="leading-relaxed text-prague-bone/80">{children}</p>
  )

  const Strong = ({ children }: { children: ReactNode }): JSX.Element => (
    <strong className="font-normal text-prague-bone">{children}</strong>
  )

  const Hr = (): JSX.Element => <hr className="my-10 border-prague-slate/40" />

  return {
    DocTitle,
    LastUpdatedLine,
    RadicalWrap,
    RadicalH2,
    LeadH2,
    SectionH2,
    EmphasisH2,
    ItalicLead,
    PlainEm,
    AddressBlock,
    DocP,
    Strong,
    Hr,
    UsResidentsTable,
    linkClass: legalLinkClass,
  }
}

/**
 * Outer article shell for a legal document. Sits inside GlobalFrame's content
 * area (which supplies the 4-frame chrome) and provides the obsidian field,
 * bone type, and a single gold rule.
 */
export function LegalArticle({
  title,
  lastUpdated,
  children,
}: {
  title: string
  lastUpdated: string
  children: ReactNode
}): JSX.Element {
  return (
    <InfoPage eyebrow="Legal" title={title} tagline={`Last updated ${lastUpdated}`}>
      <article className="mx-auto max-w-3xl space-y-5 text-[0.9375rem] font-normal leading-relaxed text-prague-bone/90">{children}</article>
    </InfoPage>
  )
}
