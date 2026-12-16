import type { ReactNode } from 'react'
import { FRAME } from '@/lib/frame'

// The three EXFCT page templates. Every routed page is one of:
//   T1 SectionHome — section landing: tall declarative banner, one centred column.
//   T2 SubSection  — sub-section: shorter declarative banner, then label | content rows.
//   T3 InfoPage    — document: compact banner, reading column + optional rail.
// Shared rules: one container, one headline style (Montserrat Light, caps,
// gold eyebrow), and a fixed start position below the frame for each template.

export const GOLD = '#C9A227'
export const ORANGE = '#CC5500'
export const GOLD_LIGHT = '#E6CE7E'
export const HAIRLINE = 'rgba(255,255,255,0.15)'
const RULE = 'rgba(201,162,39,0.25)'
const STICKY_TOP = FRAME.top + FRAME.subBar + 32

const CONTAINER = 'mx-auto w-full max-w-6xl px-8 lg:px-20'

export interface BannerProps {
  /** The single gold line above the title. */
  eyebrow: string
  title: string
  /** The single white uppercase line under the title. Keep it to one line. */
  tagline?: string
  /** Availability tag (outlined burnt-orange pill), e.g. "Available", "Roadmap". */
  status?: string
}

export type BannerSize = 'section' | 'sub' | 'info'

// Banner heights differ by template; everything inside starts at the same fixed
// offset from the top, so the eyebrow and title line up across every page.
const BANNER_HEIGHT: Record<BannerSize, string> = {
  section: 'min-h-[60vh]',
  sub: 'min-h-[40vh]',
  info: 'min-h-[25vh]',
}
const TITLE = 'text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.08]'

// Banner rules (all templates): centred; one gold eyebrow above the title; one
// white uppercase tagline under it; one short gold rule; orange only as a
// status pill. Paragraphs never go in the banner. Eyebrow is set in JUST Sans
// Outline (licensed accent face); everything else is Montserrat.
export function PageBanner({ size, eyebrow, title, tagline, status }: BannerProps & { size: BannerSize }) {
  return (
    <header
      className={`flex justify-center text-center border-b pt-24 pb-16 ${BANNER_HEIGHT[size]}`}
      style={{
        borderColor: HAIRLINE,
        background: 'radial-gradient(circle at 50% 45%, rgba(138,112,32,0.12), transparent 62%)',
      }}
    >
      <div className={CONTAINER}>
        <p
          className="h-12 mb-6 flex items-center justify-center text-[clamp(1.75rem,3vw,2.5rem)] uppercase tracking-[0.1em] leading-none"
          style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-just-outline), var(--font-montserrat), sans-serif' }}
        >
          {eyebrow}
        </p>
        <h1 className={`mx-auto max-w-4xl uppercase text-white ${TITLE}`}>{title}</h1>
        {tagline && (
          <p
            className="mt-5 text-[13px] uppercase tracking-[0.2em]"
            style={{ color: 'rgba(255,255,255,0.8)' }}
          >
            {tagline}
          </p>
        )}
        <div className="mx-auto mt-6 h-px w-12" style={{ background: GOLD }} aria-hidden="true" />
        {status && (
          <p
            className="mx-auto mt-6 inline-block px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white"
            style={{ background: 'rgba(204,85,0,0.18)', border: `1px solid ${ORANGE}` }}
          >
            {status}
          </p>
        )}
      </div>
    </header>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return <main className="bg-[#050505] text-white font-montserrat min-h-full">{children}</main>
}

/** T1 — section landing page. Children are stacked `<Block>`s in one centred column. */
export function SectionHome({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="section" {...banner} />
      <div className={`${CONTAINER} pb-24`}>
        <div className="mx-auto max-w-3xl">{children}</div>
      </div>
    </Shell>
  )
}

/** One-column block for T1 pages. */
export function Block({ heading, children }: { heading?: string; children: ReactNode }) {
  return (
    <section className="pt-16">
      {heading && <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">{heading}</h2>}
      <div className="text-base font-normal text-white/70 leading-relaxed space-y-4">{children}</div>
    </section>
  )
}

/** T2 — sub-section page. Children are `<Row>`s (label | content) or `<Wide>` blocks. */
export function SubSection({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="sub" {...banner} />
      <div className={`${CONTAINER} pt-4 pb-24`}>{children}</div>
    </Shell>
  )
}

/** Two-column row for T2 pages: sticky section label left, content right. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-4 border-t py-12 first:border-t-0" style={{ borderColor: RULE }}>
      <div className="md:col-span-4">
        <h2 className="md:sticky text-sm font-light uppercase tracking-[0.2em] text-white" style={{ top: STICKY_TOP }}>
          {label}
        </h2>
      </div>
      <div className="md:col-span-8 text-base font-normal text-white/70 leading-relaxed space-y-4">{children}</div>
    </section>
  )
}

/** Full-width block inside a T2 page (tables, exhibits, widgets). */
export function Wide({ heading, children }: { heading?: string; children: ReactNode }) {
  return (
    <section className="border-t py-12" style={{ borderColor: RULE }}>
      {heading && <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-8 text-white">{heading}</h2>}
      {children}
    </section>
  )
}

/** T3 — information/document page: compact banner, then document + optional rail. */
export function InfoPage({ rail, children, ...banner }: BannerProps & { rail?: ReactNode; children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="info" {...banner} />
      <div className={`${CONTAINER} pt-16 pb-24`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12">
          <div className={rail ? 'lg:col-span-8' : 'lg:col-span-12'}>{children}</div>
          {rail && (
            <aside className="lg:col-span-4 border-l pl-8 hidden lg:block" style={{ borderColor: HAIRLINE }}>
              <div className="lg:sticky" style={{ top: STICKY_TOP }}>{rail}</div>
            </aside>
          )}
        </div>
      </div>
    </Shell>
  )
}
