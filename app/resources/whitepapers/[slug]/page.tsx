import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  AbstractCallout,
  PrevNext,
  Prose,
  ResourceHeader,
} from '@/components/resources/ResourceChrome'
import TableOfContents from '@/components/resources/TableOfContents'
import { formatDate, getWhitepaper, getWhitepapers, readingMinutes, renderMarkdown } from '@/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getWhitepapers().map((paper) => ({ slug: paper.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const paper = getWhitepaper(slug)
  if (!paper) return {}
  return {
    title: `${paper.title} — Whitepapers — EXFCT`,
    description: paper.subtitle || paper.abstract.slice(0, 180),
  }
}

export default async function WhitepaperPage({ params }: PageProps) {
  const { slug } = await params
  const paper = getWhitepaper(slug)
  if (!paper) notFound()

  const papers = getWhitepapers()
  const index = papers.findIndex((item) => item.slug === paper.slug)
  const previous = papers[index - 1]
  const next = papers[index + 1]

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[
          { label: 'Resources', href: '/resources' },
          { label: 'Whitepapers', href: '/resources/whitepapers' },
          { label: paper.title },
        ]}
        kicker={`Whitepaper ${String(paper.order).padStart(2, '0')}`}
        title={paper.title}
        intro={paper.subtitle}
        meta={[formatDate(paper.published), `${readingMinutes(paper.words)} MIN READ`]}
        actions={
          <a href={`/downloads/whitepapers/${paper.slug}.pdf`} className="prague-btn" download>
            <span className="a-btn-line" aria-hidden="true" />
            Download PDF
          </a>
        }
      />

      <div className="px-8 pb-24 lg:px-20">
        <div className="max-w-3xl">
          <AbstractCallout>
            <Prose html={renderMarkdown(paper.abstract)} />
          </AbstractCallout>
        </div>

        <div className="mt-12 grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_240px]">
          <article>
            <Prose html={paper.html} />
            <PrevNext
              previous={previous && { href: `/resources/whitepapers/${previous.slug}`, label: previous.title }}
              next={next && { href: `/resources/whitepapers/${next.slug}`, label: next.title }}
            />
          </article>
          <aside className="order-first lg:order-last">
            <TableOfContents entries={paper.toc} />
            <div className="mt-8 border-t border-white/15 pt-4">
              <Link
                href="/contact"
                className="block text-[10px] font-light uppercase tracking-[0.2em] text-[#C9A227] hover:text-white"
              >
                Request a compliance review
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
