import type { ReactNode } from 'react'
import PricingCta from '@/components/marketing/PricingCta'
import SupportFooter from '@/components/SupportFooter'
import { GOLD, HAIRLINE, Row, SubSection } from '@/components/templates'


export interface HowToPageProps {
  /** Small document label above the fold, e.g. "The Management Portal". */
  eyebrow: string
  subtitle: string
  title: string
  children: ReactNode
  /** Route recorded on support submissions. */
  source: string
  /** The strategic manifesto page carries no support footer. */
  supportFooter?: boolean
  /** Pricing exit, on by default — every how-to ends at a plan. */
  pricingCta?: boolean
}

// Shared scaffold for the HOW TO specifications: gold subtitle, uppercase H1,
// structured body, and the required support-disclosure footer.
export default function HowToPage({
  eyebrow,
  subtitle,
  title,
  children,
  source,
  supportFooter = true,
  pricingCta = true,
}: HowToPageProps) {
  return (
    <SubSection eyebrow={`How To · ${subtitle}`} title={title} tagline={eyebrow}>
      {children}

      {pricingCta && (
        <PricingCta
          heading="Ready to run this for real?"
          label="Choose Your Plan"
          secondary={{ label: 'What EXFCT Is Today', href: '/vision' }}
        />
      )}

      {supportFooter && <SupportFooter source={source} />}
    </SubSection>
  )
}

export function HowToSection({ heading, children }: { heading: string; children: ReactNode }) {
  return <Row label={heading}>{children}</Row>
}

export interface HowToTerm {
  term: string
  body: ReactNode
}

// Gold-termed definition list, matching the product dossiers.
export function HowToTerms({ items }: { items: HowToTerm[] }) {
  return (
    <dl>
      {items.map((i) => (
        <div key={i.term} className="border-t py-6 text-center" style={{ borderColor: HAIRLINE }}>
          <dt className="text-[13px] uppercase tracking-[0.12em] mb-2" style={{ color: GOLD }}>
            {i.term}
          </dt>
          <dd className="text-sm font-normal text-white/70 leading-relaxed">{i.body}</dd>
        </div>
      ))}
    </dl>
  )
}
