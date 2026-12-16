import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import Link from 'next/link'
import PricingCta from '@/components/marketing/PricingCta'
import ResourcesPageBody from '@/components/marketing/ResourcesPageBody'
import { ResourceCard } from '@/components/resources/ResourceChrome'
import {
  formatDate,
  getBlogPosts,
  getVerticals,
  getWebinars,
  getWhitepapers,
  readingMinutes,
} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Resources — EXFCT',
  description:
    'The EXFCT intelligence archive: whitepapers, industry briefings by jurisdiction, recorded webinars, and regulatory commentary.',
}

export default function ResourcesPage() {
  const whitepapers = getWhitepapers()
  const verticals = getVerticals()
  const webinars = getWebinars()
  const posts = getBlogPosts().slice(0, 3)

  const archive = [
    {
      href: '/resources/whitepapers',
      title: 'Whitepapers',
      description: 'Long-form regulatory and technical analysis, published from markdown and downloadable as PDF.',
      meta: `${whitepapers.length} PAPERS`,
    },
    {
      href: '/resources/industry',
      title: 'Industry',
      description: 'Sector briefings with United States, European Union, and global jurisdiction views.',
      meta: `${verticals.length} VERTICALS`,
    },
    {
      href: '/resources/webinars',
      title: 'Webinars',
      description: 'Recorded briefings with the full slide script and downloadable deck.',
      meta: `${webinars.length} SESSION${webinars.length === 1 ? '' : 'S'}`,
    },
    {
      href: '/resources/blog',
      title: 'Blog',
      description: 'Regulatory analysis and engineering notes, in chronological order.',
      meta: `${getBlogPosts().length} POSTS`,
    },
  ]

  return (
    <main className="min-h-full bg-prague-obsidian font-montserrat text-prague-bone">
      <PageBanner size="section" eyebrow={"Resources"} title={"Intelligence archive"} />
      <section className="px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          
          
          <p className="mx-auto text-center mb-16 max-w-3xl text-xl font-light leading-relaxed text-prague-bone/60 lg:text-2xl">
            Technical documentation, regulatory analysis, and architectural guidance for organizations building
            structural AI coverage.
          </p>

          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-4">
            {archive.map((item) => (
              <ResourceCard
                key={item.href}
                href={item.href}
                kicker="Section"
                title={item.title}
                description={item.description}
                meta={item.meta}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="white-papers" className="border-t border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">Whitepapers</p>
          <h2 className="mb-12 text-4xl font-light leading-tight lg:text-5xl">Regulatory intelligence</h2>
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
          </div>
        </div>
      </section>

      <section id="sector-briefs" className="border-t border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">Sector briefs</p>
          <h2 className="mb-12 text-4xl font-light leading-tight lg:text-5xl">
            Enforcement intelligence by operating sector.
          </h2>
          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">
            {verticals.map((vertical) => (
              <ResourceCard
                key={vertical.slug}
                href={`/resources/industry/${vertical.slug}`}
                kicker="Vertical"
                title={vertical.name}
                description={vertical.summary}
                badge={vertical.status === 'pending' ? 'Coming Soon' : undefined}
                meta={vertical.regions.map((region) => region.flag).join('  ·  ')}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="webinars" className="border-t border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">Webinars</p>
          <h2 className="mb-12 text-4xl font-light leading-tight lg:text-5xl">Recorded briefings</h2>
          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2">
            {webinars.map((webinar) => (
              <ResourceCard
                key={webinar.slug}
                href={`/resources/webinars/${webinar.slug}`}
                kicker="Briefing"
                title={webinar.title}
                description={webinar.subtitle}
                meta={`${formatDate(webinar.date)}  ·  ${webinar.slides.length} SLIDES`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="latest" className="border-t border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">Latest analysis</p>
          <h2 className="mb-12 text-4xl font-light leading-tight lg:text-5xl">From the blog</h2>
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
              All posts
            </Link>
          </div>
        </div>
      </section>

      <ResourcesPageBody />

      <PricingCta
        heading="The archive is free. The coverage it describes starts here."
        label="See Pricing"
        secondary={{ label: 'Get Started', href: '/plans' }}
      />
    </main>
  )
}
