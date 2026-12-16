import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'SuperMenu — EXFCT',
  description: 'The complete EXFCT site index: every surface, in one place.',
}

const GOLD = '#C9A227'

const GROUPS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Product Overview', href: '/product' },
      { label: 'Vision — Today & Tomorrow', href: '/vision' },
      { label: 'EXFCT', href: '/product/exfct' },
      { label: 'VLT', href: '/product/vlt' },
      { label: 'Clearance', href: '/product/clearance' },
      { label: 'Roadmap 2 — Boundary', href: '/product/roadmap-2-boundary' },
      { label: 'White Label', href: '/product/white-label' },
    ],
  },
  {
    heading: 'Jurisdictions',
    links: [
      { label: 'All Jurisdictions', href: '/jurisdictions' },
      { label: 'United States', href: '/jurisdictions/united-states' },
      { label: 'European Union', href: '/jurisdictions/european-union' },
      { label: 'United Kingdom', href: '/jurisdictions/united-kingdom' },
      { label: 'Global Patchwork', href: '/jurisdictions/global-patchwork' },
    ],
  },
  {
    heading: 'Roadmap',
    links: [
      { label: 'Roadmap', href: '/roadmap' },
      { label: '2026', href: '/roadmap/2026' },
      { label: '2027', href: '/roadmap/2027' },
      { label: 'Past Milestones', href: '/roadmap/past-milestones' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Resources', href: '/resources' },
      { label: 'Whitepapers', href: '/resources/whitepapers' },
      { label: 'Industry', href: '/resources/industry' },
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Webinars', href: '/resources/webinars' },
      { label: 'Evidence Docket', href: '/evidence-docket' },
      { label: "What's New", href: '/changelog' },
    ],
  },
  {
    heading: 'How To',
    links: [
      { label: 'Zero-Contact', href: '/zero-contact' },
      { label: 'Onboarding', href: '/how-to/onboarding' },
      { label: 'Portal', href: '/how-to/portal' },
      { label: 'Integration Path', href: '/how-to/integration-path' },
      { label: 'Civitas GaaS vs SaaS', href: '/how-to/civitas-gaas-vs-saas' },
      { label: 'Provisioning', href: '/how-to/provisioning' },
    ],
  },
  {
    heading: 'Commercial',
    links: [
      { label: 'Plans', href: '/plans' },
      { label: 'Pricing', href: '/plans' },
      { label: 'Vanguard Cohort', href: '/vanguard' },
      { label: 'Founder Pass', href: '/founder-pass' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Account & Legal',
    links: [
      { label: 'Account', href: '/login' },
      { label: 'Terms', href: '/terms' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Cancellation', href: '/cancellation' },
    ],
  },
]

export default function SuperMenuPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif] min-h-full">
      <PageBanner size="info" eyebrow={"System Index"} title={"SuperMenu"} />
      <section className="px-8 lg:px-20 pt-16 pb-12 max-w-5xl">
        
        
        <p className="mx-auto text-center text-lg font-normal text-white/70 max-w-3xl leading-relaxed">
          Every surface on exfct.com, in one place. No anchors, no hidden routes.
        </p>
      </section>

      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {GROUPS.map((g) => (
            <div key={g.heading} className="border-t pt-6" style={{ borderColor: 'rgba(255,255,255,0.15)' }}>
              <h2 className="text-[11px] uppercase tracking-[0.14em] mb-4" style={{ color: GOLD }}>
                {g.heading}
              </h2>
              <ul className="flex flex-col gap-3">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#CC5500]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
