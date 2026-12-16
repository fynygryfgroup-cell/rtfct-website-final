import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Prose, ResourceHeader } from '@/components/resources/ResourceChrome'
import { formatDate, getWebinar, getWebinars } from '@/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getWebinars().map((webinar) => ({ slug: webinar.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const webinar = getWebinar(slug)
  if (!webinar) return {}
  return {
    title: `${webinar.title} — Webinars — EXFCT`,
    description: webinar.subtitle,
  }
}

export default async function WebinarPage({ params }: PageProps) {
  const { slug } = await params
  const webinar = getWebinar(slug)
  if (!webinar) notFound()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[
          { label: 'Resources', href: '/resources' },
          { label: 'Webinars', href: '/resources/webinars' },
          { label: webinar.title },
        ]}
        kicker="Recorded Briefing"
        title={webinar.title}
        intro={webinar.subtitle}
        meta={[formatDate(webinar.date), webinar.duration.toUpperCase(), webinar.presenter.toUpperCase()]}
        actions={
          <a href={`/downloads/webinars/${webinar.slug}.pdf`} className="prague-btn" download>
            <span className="a-btn-line" aria-hidden="true" />
            Download slides (PDF)
          </a>
        }
      />

      <div className="px-8 pb-24 lg:px-20">
        <div className="max-w-4xl">
          {webinar.videoUrl ? (
            <div className="aspect-video w-full border border-white/15">
              <iframe
                src={webinar.videoUrl}
                title={webinar.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center border border-white/15 bg-[#0A0A1A] px-6 text-center">
              <p className="text-[10px] font-light uppercase tracking-[0.25em] text-[#CC5500]">Video in production</p>
              <p className="mt-4 max-w-md text-sm font-normal leading-relaxed text-white/50">
                The recorded session is being produced. The full slide script is published below and the deck is
                available as a PDF download.
              </p>
            </div>
          )}

          <div className="mt-12">
            <Prose html={webinar.html} />
          </div>

          <section className="mt-12">
            <h2 className="mb-6 border-t border-[#C9A227]/35 pt-6 text-sm font-light uppercase tracking-[0.18em] text-[#C9A227]">
              Slide script
            </h2>
            <div className="border-t border-white/15">
              {webinar.slides.map((slide) => (
                <details key={slide.number} className="group border-b border-white/15">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-4 text-left">
                    <span className="text-[10px] font-light uppercase tracking-[0.2em] text-white/35">
                      {slide.number}
                    </span>
                    <span className="flex-1 text-sm font-light uppercase text-white/80 group-open:text-[#C9A227]">
                      {slide.title}
                    </span>
                    <span aria-hidden="true" className="text-[#C9A227]">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">—</span>
                    </span>
                  </summary>
                  <div className="pb-8 pl-0 md:pl-12">
                    <Prose html={slide.html} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
