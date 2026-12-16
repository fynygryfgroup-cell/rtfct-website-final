import Link from 'next/link'
import PricingCta from '@/components/marketing/PricingCta'
import { ResourceHeader } from './ResourceChrome'
import { formatDate, getBlogPage, getBlogPageCount, readingMinutes } from '@/lib/content'

/** Chronological blog index, ten posts per page. */
export default function BlogIndex({ page }: { page: number }) {
  const posts = getBlogPage(page)
  const pageCount = getBlogPageCount()
  const href = (target: number) => (target === 1 ? '/resources/blog' : `/resources/blog/page/${target}`)

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[
          { label: 'Resources', href: '/resources' },
          ...(page === 1 ? [{ label: 'Blog' }] : [{ label: 'Blog', href: '/resources/blog' }, { label: `Page ${page}` }]),
        ]}
        kicker="Intelligence Archive"
        title="Blog"
        intro="Regulatory analysis, engineering notes, and field perspectives on structural compliance."
        meta={[`PAGE ${page} OF ${pageCount}`]}
      />

      <section className="px-8 pb-16 lg:px-20">
        <div className="max-w-4xl border-t border-white/15">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-white/15 py-8">
              <p className="mb-3 text-[10px] font-light uppercase tracking-[0.2em] text-white/35">
                {formatDate(post.date)}
                {'  ·  '}
                <span className="text-[#C9A227]">{post.category}</span>
                {'  ·  '}
                {readingMinutes(post.words)} MIN READ
              </p>
              <h2 className="mb-3 max-w-3xl text-lg font-light uppercase leading-snug">
                <Link href={`/resources/blog/${post.slug}`} className="hover:text-[#C9A227]">
                  {post.title}
                </Link>
              </h2>
              <p className="max-w-2xl text-sm font-normal leading-relaxed text-white/55">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {pageCount > 1 && (
        <nav aria-label="Pagination" className="px-8 pb-24 lg:px-20">
          <div className="flex max-w-4xl flex-wrap items-center gap-4 text-[10px] font-light uppercase tracking-[0.2em]">
            {page > 1 && (
              <Link href={href(page - 1)} className="text-[#C9A227] hover:text-white">
                Newer
              </Link>
            )}
            <span className="flex flex-wrap gap-3">
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((target) => (
                <Link
                  key={target}
                  href={href(target)}
                  aria-current={target === page ? 'page' : undefined}
                  className={target === page ? 'text-white' : 'text-white/35 hover:text-[#C9A227]'}
                >
                  {String(target).padStart(2, '0')}
                </Link>
              ))}
            </span>
            {page < pageCount && (
              <Link href={href(page + 1)} className="text-[#C9A227] hover:text-white">
                Older
              </Link>
            )}
          </div>
        </nav>
      )}

      <PricingCta
        heading="The archive is free. The coverage it describes starts here."
        label="See Pricing"
        secondary={{ label: 'Get Started', href: '/plans' }}
      />
    </main>
  )
}
