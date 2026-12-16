import Link from 'next/link'

export interface PricingCtaProps {
  /** Sentence above the buttons. Every surface states its own reason to price. */
  heading: string
  /** Primary label — always routes to /plans. */
  label?: string
  /** Optional bone-weight second action. */
  secondary?: { label: string; href: string }
}

// The single pricing exit used across the static surfaces. Every page carries a
// path to /plans; the wording changes, the destination does not.
export default function PricingCta({ heading, label = 'See Pricing', secondary }: PricingCtaProps) {
  return (
    <section className="px-8 lg:px-20 pb-24 pt-4">
      <div className="max-w-5xl">
        <div className="w-full h-px bg-[#C9A227] mb-10" />
        <h2 className="uppercase font-light leading-tight mb-8 text-[clamp(1.4rem,2.6vw,2.1rem)]">
          {heading}
        </h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            {label}
            <span className="opacity-50">&rarr;</span>
          </Link>
          {secondary && (
            <Link href={secondary.href} className="prague-btn-bone">
              <span className="a-btn-line" />
              {secondary.label}
              <span className="opacity-50">&rarr;</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
