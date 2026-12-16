import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import Link from 'next/link'
import PricingCta from '@/components/marketing/PricingCta'
import ResourcesPageBody from '@/components/marketing/ResourcesPageBody'
import {
  IntelligenceDisclaimerBanner,
  RegulationRegistryBanner,
  ResourceCard,
} from '@/components/resources/ResourceChrome'
import {
  formatDate,
  getBlogPosts,
  getDocketEntries,
  getWebinars,
  getWhitepapers,
  readingMinutes,
} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Intelligence — EXFCT',
  description:
    'EXFCT Intelligence: white papers & briefings, the unified enforcement docket, engineering & analysis, and reference deployment architectures.',
}

export default function ResourcesPage() {
  const whitepapers = getWhitepapers()
  const briefings = getWebinars()
  const docketEntries = getDocketEntries()
  const allPosts = getBlogPosts()
  const posts = allPosts.slice(0, 3)

  const archive = [
    {
      href: '/resources/whitepapers',
      title: 'White Papers & Briefings',
      description:
        'Long-form architectural and regulatory analyses available for executive review and PDF download.',
      meta: `${whitepapers.length + briefings.length} PUBLICATIONS`,
    },
    {
      href: '/resources/docket',
      title: 'Enforcement Docket',
      description:
        'Primary-source statutory autopsies paired with VLT proof-pack specifications and retention anchors.',
      meta: `${docketEntries.length} AUTOPS${docketEntries.length === 1 ? 'Y' : 'IES'}  ·  PROOF PACK`,
    },
    {
      href: '/resources/blog',
      title: 'Engineering & Analysis',
      description: 'Regulatory analysis and engineering notes, in chronological order.',
      meta: `${allPosts.length} POSTS`,
    },
  ]

  return (
    <main className="min-h-full bg-prague-obsidian font-montserrat text-prague-bone">
      <PageBanner size="section" eyebrow="Intelligence" title="Intelligence Archive" />
      <IntelligenceDisclaimerBanner />

      <section className="std-band">
        <div className="mx-auto max-w-6xl">
          <p className="mx-auto mb-16 max-w-3xl text-center text-xl font-light leading-relaxed text-prague-bone/60 lg:text-2xl">
            Technical documentation, enforcement analysis, and reference architectures for organizations deploying
            structural AI accountability.
          </p>

          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-3">
            {archive.map((item) => (
              <ResourceCard
                key={item.href}
                href={item.href}
                kicker="Intelligence"
                title={item.title}
                description={item.description}
                meta={item.meta}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="white-papers" className="border-t border-white/50 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="std-eyebrow mb-8">
            WHITE PAPERS &amp; BRIEFINGS
          </p>
          <h2 className="std-h2 mb-14">
            REGULATORY INTELLIGENCE
          </h2>
          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2">
            {whitepapers.map((paper) => (
              <ResourceCard
                key={paper.slug}
                href={`/resources/whitepapers/${paper.slug}`}
                kicker={`WP${paper.order}`}
                title={paper.title}
                description={paper.subtitle || undefined}
                meta={`${formatDate(paper.published)}  ·  ${readingMinutes(paper.words)} MIN READ`}
              />
            ))}
            {briefings.map((briefing) => (
              <ResourceCard
                key={briefing.slug}
                href={`/resources/webinars/${briefing.slug}`}
                kicker="SLIDE BRIEFING"
                title={briefing.title}
                description={briefing.subtitle}
                meta={`${formatDate(briefing.date)}  ·  ${briefing.slides.length} SLIDES`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="latest" className="border-t border-white/50 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="std-eyebrow mb-8">
            ENGINEERING &amp; ANALYSIS
          </p>
          <h2 className="std-h2 mb-14">
            LATEST DISPATCHES
          </h2>
          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-3">
            {posts.map((post) => (
              <ResourceCard
                key={post.slug}
                href={`/resources/blog/${post.slug}`}
                kicker={post.category}
                title={post.title}
                description={post.excerpt}
                meta={formatDate(post.date)}
              />
            ))}
          </div>
          <div className="mt-10">
            <Link href="/resources/blog" className="prague-btn">
              <span className="a-btn-line" aria-hidden="true" />
              ALL POSTS →
            </Link>
          </div>
        </div>
      </section>

      <ResourcesPageBody />

      <RegulationRegistryBanner />

      <PricingCta
        heading="The intelligence archive is open. Structural coverage starts here."
        label="Licensing & Plans"
        secondary={{ label: 'Map Your Exposure', href: '/exposure' }}
      />
    </main>
  )
}
