import type { ReactNode } from 'react'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { Banner, GOLD, GOLD_LIGHT, ORANGE, Row as StandardRow } from '@/components/standard'
import type { BannerProps } from '@/components/standard'

// The legacy template names, kept so every routed page renders through the
// EXFCT standard (components/standard):
//   T1 SectionHome / size="section" -> Landing banner
//   T2 SubSection  / size="sub"     -> Detail banner
//   T3 InfoPage    / size="info"    -> Document banner
// Every banner starts at the same fixed offset below the frame.

export { GOLD, GOLD_LIGHT, HAIRLINE, ORANGE }
export type { BannerProps }
export type BannerSize = 'section' | 'sub' | 'info'

const STANDARD = { section: 'landing', sub: 'detail', info: 'document' } as const
const STICKY_TOP = FRAME.top + FRAME.subBar + 32
const CONTAINER = 'mx-auto w-full max-w-6xl px-8 lg:px-20'
const H2 = 'text-center text-sm font-light uppercase tracking-[0.2em] text-white'

export function PageBanner({ size, ...banner }: BannerProps & { size: BannerSize }) {
  return <Banner size={STANDARD[size]} {...banner} />
}

function Shell({ children }: { children: ReactNode }) {
  return <main className="min-h-full bg-[#050505] font-montserrat text-white">{children}</main>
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
    <section className="pt-20">
      {heading && <h2 className={`mb-8 ${H2}`}>{heading}</h2>}
      <div className="space-y-5 text-base font-normal leading-relaxed text-white/70">{children}</div>
    </section>
  )
}

/** T2 — sub-section page. Children are `<Row>`s or `<Wide>` blocks. */
export function SubSection({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="sub" {...banner} />
      <div className={`${CONTAINER} pb-24`}>{children}</div>
    </Shell>
  )
}

export const Row = StandardRow

/** Full-width block inside a T2 page (tables, exhibits, widgets). */
export function Wide({ heading, children }: { heading?: string; children: ReactNode }) {
  return (
    <section className="border-t py-20 first:border-t-0" style={{ borderColor: HAIRLINE }}>
      {heading && <h2 className={`mb-10 ${H2}`}>{heading}</h2>}
      {children}
    </section>
  )
}

/** T3 — information/document page: compact banner, then document + optional rail. */
export function InfoPage({ rail, children, ...banner }: BannerProps & { rail?: ReactNode; children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="info" {...banner} />
      <div className={`${CONTAINER} pb-24 pt-16`}>
        <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-12">
          <div className={rail ? 'lg:col-span-8' : 'lg:col-span-12'}>{children}</div>
          {rail && (
            <aside className="hidden border-l pl-8 lg:col-span-4 lg:block" style={{ borderColor: HAIRLINE }}>
              <div className="lg:sticky" style={{ top: STICKY_TOP }}>{rail}</div>
            </aside>
          )}
        </div>
      </div>
    </Shell>
  )
}
