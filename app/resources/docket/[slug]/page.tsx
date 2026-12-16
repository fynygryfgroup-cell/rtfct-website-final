import { PageBanner } from '@/components/templates'
import { IntelligenceDisclaimerBanner } from '@/components/resources/ResourceChrome'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getDocketEntries, getDocketEntry } from '@/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams(): { slug: string }[] {
  return getDocketEntries().map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getDocketEntry(slug)
  if (!entry) return { title: 'Enforcement Docket — Intelligence — EXFCT' }
  return {
    title: `${entry.title} — Enforcement Docket — EXFCT`,
    description: entry.summary,
  }
}

export default async function ResourcesDocketPostPage({ params }: PageProps) {
  const { slug } = await params
  const entry = getDocketEntry(slug)
  if (!entry) notFound()

  const next = entry.nextSlug ? getDocketEntry(entry.nextSlug) : undefined

  return (
    <main className="rft-brief">
      <article className="rft-docket">
        <PageBanner
          size="info"
          eyebrow={entry.category}
          title={entry.headline}
          tagline={`Docket No. ${entry.docketNumber} · ${formatDate(entry.docketDate)}`}
        />
        <IntelligenceDisclaimerBanner />
        {entry.enforcementBody ? (
          <p className="rft-docket-enforcement text-center">{entry.enforcementBody}</p>
        ) : null}

        <div
          className="rft-docket-body rft-brief-body"
          dangerouslySetInnerHTML={{ __html: entry.html }}
        />

        <footer className="rft-docket-footer">
          <div className="rft-docket-evidence">
            <h2>About the Enforcement Docket</h2>
            <p>
              The EXFCT Enforcement Docket is a series of Statutory Autopsies — primary-source analyses of
              AI enforcement actions examining what went wrong, what the regulator asked, and what the
              evidentiary record should have shown.
            </p>
            <p>
              <strong>Classification:</strong> Primary-Source Verified | Citation Standard: Bluebook
              / OSCOLA | Evidence Standard: FRE 902(13)-(14)
            </p>
          </div>

          {entry.nextTitle ? (
            <div className="rft-brief-body">
              <h2>Next Docket</h2>
              {next ? (
                <p>
                  <Link href={`/resources/docket/${next.slug}`}>{entry.nextTitle}</Link>
                </p>
              ) : (
                <p>{entry.nextTitle} — forthcoming.</p>
              )}
            </div>
          ) : null}

          <p className="rft-brief-source">
            <Link href="/resources/docket">Back to the Enforcement Docket</Link>
          </p>
        </footer>
      </article>

      <p className="rft-brief-classification">
        Document Classification: EXFCT Enforcement Docket | Statutory Autopsy | Primary-Source Verified | Last
        Updated: {formatDate(entry.docketDate)}
      </p>
    </main>
  )
}
