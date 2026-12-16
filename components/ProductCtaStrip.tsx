import Link from 'next/link'
import { ContextRule } from '@/components/standard'

export const SUITE_LINKS = [
  { label: 'VLT', href: '/product/vlt' },
  { label: 'Record', href: '/product/record' },
  { label: 'Clearance', href: '/product/clearance' },
  { label: 'Tribunal', href: '/product/tribunal' },
] as const

// Closing strip shared by /product and the product sub-pages. `current` drops
// the page's own product from the suite row.
export default function ProductCtaStrip({
  heading = 'Select your tier. Commit when ready.',
  current,
  showSuite = true,
}: {
  heading?: string
  current?: string
  showSuite?: boolean
}) {
  const suite = SUITE_LINKS.filter((l) => l.href !== current)
  return (
    <section className="py-20 px-8 lg:px-20">
      <div className="max-w-4xl mx-auto text-center">
        <ContextRule className="mb-16" />
        <h2 className="text-3xl lg:text-4xl font-light uppercase mb-10 leading-tight">{heading}</h2>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          <Link href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            Licensing &amp; Plans
            <span className="opacity-50">&rarr;</span>
          </Link>
          <Link href="/exposure" className="prague-btn-bone">
            <span className="a-btn-line" />
            Map Your Exposure
            <span className="opacity-50">&rarr;</span>
          </Link>
          <Link href="/founder-pass" className="prague-btn-bone">
            <span className="a-btn-line" />
            Apply for Founder&rsquo;s Pass
            <span className="opacity-50">&rarr;</span>
          </Link>
        </div>
        {showSuite && (
          <nav aria-label="The four products" className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {suite.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs uppercase tracking-[0.18em] text-[#C9A227] hover:text-white transition-colors"
              >
                {l.label} &rarr;
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  )
}
