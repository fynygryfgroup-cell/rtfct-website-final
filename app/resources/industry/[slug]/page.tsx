import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ResourceHeader } from '@/components/resources/ResourceChrome'
import RegionToggle from '@/components/resources/RegionToggle'
import { getVertical, getVerticals } from '@/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getVerticals().map((vertical) => ({ slug: vertical.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const vertical = getVertical(slug)
  if (!vertical) return {}
  return {
    title: `${vertical.name} — Industry — EXFCT`,
    description: vertical.summary,
  }
}

export default async function IndustryVerticalPage({ params }: PageProps) {
  const { slug } = await params
  const vertical = getVertical(slug)
  if (!vertical) notFound()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[
          { label: 'Resources', href: '/resources' },
          { label: 'Industry', href: '/resources/industry' },
          { label: vertical.name },
        ]}
        kicker="Sector Intelligence"
        title={vertical.name}
        intro={vertical.summary}
      />

      <div className="px-8 pb-24 lg:px-20">
        <div className="max-w-6xl">
          {vertical.regions.length > 0 ? (
            <RegionToggle regions={vertical.regions} />
          ) : (
            <div className="border border-white/50 bg-[#050505] p-8">
              <p className="mb-4 text-[10px] font-light uppercase tracking-[0.25em] text-[#CC5500]">Coming Soon</p>
              <p className="max-w-2xl text-sm font-normal leading-relaxed text-white/60">
                The {vertical.name.toLowerCase()} briefing is in preparation. The whitepaper library covers the
                cross-sector position in the meantime.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/resources/whitepapers" className="prague-btn">
                  <span className="a-btn-line" aria-hidden="true" />
                  Read the whitepapers
                </Link>
                <Link href="/contact" className="prague-btn">
                  <span className="a-btn-line" aria-hidden="true" />
                  Request a briefing
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
