import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import Link from 'next/link'
import { formatDate, getDocketEntries } from '@/lib/content'

export const metadata: Metadata = {
  title: 'The Docket — EXFCT',
  description:
    'Statutory Autopsies: primary-source analyses of actual AI enforcement actions, what the regulator asked, and what the evidence should have shown.',
}

export default function DocketIndexPage() {
  const entries = getDocketEntries()

  return (
    <main className="rft-brief">
      <PageBanner size="section" eyebrow="Statutory Autopsy" title="The Docket" tagline="What the regulator asked, and what the evidence should have shown" />
      <section className="px-8 pt-16 text-center lg:px-20">
        <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-white/70">
            Each entry is a deep-dive analysis of an actual AI enforcement action, with
            primary-source citations, the architectural failure that produced it, and the log
            structure that would have answered the examiner.
          </p>
      </section>

      <section className="rft-brief-section rft-brief-section--lift">
        <div className="rft-brief-inner rft-brief-inner--narrow">
          {entries.map((entry) => (
            <article key={entry.slug} className="rft-brief-card">
              <p className="rft-brief-card-num" aria-hidden="true">
                {entry.docketNumber.split('-')[1] ?? entry.docketNumber}
              </p>
              <div>
                <div className="rft-docket-meta">
                  <span className="rft-docket-number">Docket No. {entry.docketNumber}</span>
                  <span className="rft-docket-date">{formatDate(entry.docketDate)}</span>
                </div>
                <h3>
                  <Link href={`/docket/${entry.slug}`}>{entry.headline}</Link>
                </h3>
                <p>{entry.summary}</p>
                <p className="rft-brief-source">
                  <Link href={`/docket/${entry.slug}`}>Read the autopsy</Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rft-brief-section rft-brief-cta">
        <div className="rft-brief-inner">
          <h2>Evidence Docket</h2>
          <p>
            The Docket analyses the enforcement record. The Evidence Docket holds the artifacts: the
            ledger specification, the retention anchor, and the sample contractual record.
          </p>
          <Link href="/evidence-docket" className="rft-brief-cta-btn">
            Open the Evidence Docket
          </Link>
        </div>
      </section>
    </main>
  )
}
