import Link from 'next/link'
import FutureOfExfct from '@/components/marketing/FutureOfExfct'

// Static Product page surface below the hero: a discovery index of the six
// canonical products. Pricing lives on /plans; this page is discovery only.
interface ProductEntry {
  name: string
  subtitle: string
  status?: string
  body: string
  href: string
}

const PRODUCTS: ProductEntry[] = [
  {
    name: 'exfct',
    subtitle: 'Machine-Readable Artifact',
    body: 'The cryptographic proof format. Every AI interaction captured as a self-verifying record — it cannot be altered without invalidating the chain.',
    href: '/product/exfct',
  },
  {
    name: 'VLT',
    subtitle: 'The Vault',
    body: 'Hash-chained, time-locked, and geographically distributed. Jurisdiction-aware retention. 1,095 days meets or exceeds most current AI-specific retention floors, and extends to 1,460 days where California’s 4-year AI hiring retention applies. Scales to HIPAA, SOX, and DORA windows where applicable.',
    href: '/product/vlt',
  },
  {
    name: 'Clearance',
    subtitle: 'Inference-Time Enforcement',
    status: 'Pre-Order',
    body: 'Evaluate every AI interaction at inference time. Bring Your Own Policy — custom rules in standard YAML/JSON, no vendor lock-in. Hosted edge gateway; integration is a base-URL change.',
    href: '/product/clearance',
  },
  {
    name: 'Boundary',
    subtitle: 'The Edge Protocol',
    status: 'Roadmap',
    body: 'The exfct standard extended to every edge node. Mobile apps, IoT sensors, and autonomous systems generate exfcts and file to VLT. Offline-first.',
    href: '/product/roadmap-2-boundary',
  },
  {
    name: 'White-Label',
    subtitle: 'Partner Distribution',
    body: 'Cooperative distribution. You sell EXFCT to your clients under your brand. We manage the process; the artifact never leaves our cryptographic perimeter.',
    href: '/product/white-label',
  },
]

export default function ProductSections() {
  return (
    <>
      {/* THE SUITE — discovery index */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4">
              The Suite
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
              One standard. Capture, store, enforce.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              exfct is the machine-readable artifact. VLT is the vault that holds it. Clearance is
              inference-time enforcement. Boundary carries the standard to the edge, and Civitas
              Heart sits above legal compliance. White-Label puts it all under your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="group border border-[#1A1A1A] p-8 flex flex-col transition-colors duration-300 hover:border-[#C9A227]/50"
              >
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-[#C9A227] text-xs font-light tracking-[0.18em] uppercase">
                    {p.subtitle}
                  </p>
                  {p.status && (
                    <span className="px-2 py-1 text-[10px] tracking-[0.14em] uppercase border border-[#C9A227]/30 text-[#C9A227]">
                      {p.status}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-light uppercase mb-4">{p.name}</h2>
                <p className="text-sm text-white/60 leading-relaxed flex-grow">{p.body}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#C9A227]">
                  Explore
                  <span className="opacity-50 transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* THE FUTURE OF EXFCT — the product horizons behind the suite above */}
      <section className="pb-8">
        <FutureOfExfct />
      </section>

      {/* CLOSING CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#C9A227] mb-12" />
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Select your tier. Commit when ready.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/plans" className="prague-btn">
              <span className="a-btn-line" />
              View Pricing
              <span className="opacity-50">&rarr;</span>
            </Link>
            <Link href="/plans" className="prague-btn-bone">
              <span className="a-btn-line" />
              Get Started
              <span className="opacity-50">&rarr;</span>
            </Link>
            <Link href="/founder-pass" className="prague-btn-bone">
              <span className="a-btn-line" />
              Apply for Founder Pass
              <span className="opacity-50">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
