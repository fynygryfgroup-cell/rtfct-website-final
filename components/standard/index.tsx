import type { ReactNode } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

// The EXFCT standard: three page templates and the modules they share.
//   T1 Landing  — tall banner, then section cards and splits.
//   T2 Detail   — shorter banner, then label | content rows, splits, key squares, tables.
//   T3 Document — compact banner, reading column + sticky contents rail.
// Colour: black substrate; every divider and card edge is the frame's white
// hairline (50%); yellow-gold for secondary emphasis and primary hover; orange only
// on status labels. Eyebrows are JUST Sans Outline at 40% of the title size.

export const BLACK = '#050505'
export const GOLD = '#C9A227'
export const GOLD_LIGHT = '#E6CE7E'
export const ORANGE = '#CC5500'
export { HAIRLINE }

const STICKY_TOP = FRAME.top + FRAME.subBar + 32
const CONTAINER = 'mx-auto w-full max-w-6xl px-8 lg:px-20'
const OUTLINE = 'var(--font-just-outline), var(--font-montserrat), sans-serif'

const H2 = 'text-[clamp(1.6rem,2.6vw,2.25rem)]'
// Eyebrows never go below 16pt.
const H2_EYEBROW = 'text-[16pt]'

export function Eyebrow({ children, size = 'title', className = '' }: { children: ReactNode; size?: 'title' | 'h2'; className?: string }) {
  return (
    <p
      className={`uppercase tracking-[0.14em] leading-none ${size === 'title' ? 'text-[clamp(16pt,1.6vw,1.4rem)]' : H2_EYEBROW} ${className}`}
      style={{ color: GOLD_LIGHT, fontFamily: OUTLINE }}
    >
      {children}
    </p>
  )
}

export function Status({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-block px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white"
      style={{ border: `1px solid ${ORANGE}`, background: 'rgba(204,85,0,0.18)' }}
    >
      {children}
    </span>
  )
}

export function Button({ href, children, secondary }: { href: string; children: ReactNode; secondary?: boolean }) {
  return (
    <Link href={href} className={secondary ? 'prague-btn-bone std-btn' : 'prague-btn std-btn'}>
      <span className="a-btn-line" />
      {children}
    </Link>
  )
}

export function Actions({ children, center }: { children: ReactNode; center?: boolean }) {
  return <div className={`std-actions mt-12 flex flex-wrap gap-[50px] ${center ? 'justify-center' : ''}`}>{children}</div>
}

export interface BannerProps {
  eyebrow: string
  title: string
  tagline?: string
  status?: string
  actions?: ReactNode
  /** Optional photograph behind a T1 sub-home banner. */
  image?: string
}

type BannerSize = 'landing' | 'detail' | 'document'

// Newspaper hierarchy: T1 is the section front ("sub-home"), T2 and T3 are
// quieter. Every template shares the same start point and the same gaps; only
// the type scale and the banner's depth change. Eyebrow = 40% of the title.
const SCALE: Record<BannerSize, { title: string; eyebrow: string; declaration: string; height: string }> = {
  landing: {
    title: 'text-[clamp(2.75rem,5.2vw,4.5rem)]',
    eyebrow: 'text-[clamp(16pt,2.08vw,1.8rem)]',
    declaration: 'text-[15px] tracking-[0.24em]',
    height: 'min-h-[78vh]',
  },
  detail: {
    title: 'text-[clamp(2.25rem,4vw,3.5rem)]',
    eyebrow: 'text-[clamp(16pt,1.6vw,1.4rem)]',
    declaration: 'text-[13px] tracking-[0.22em]',
    height: 'min-h-[56vh]',
  },
  document: {
    title: 'text-[clamp(1.9rem,3.2vw,2.75rem)]',
    eyebrow: 'text-[16pt]',
    declaration: 'text-[12px] tracking-[0.22em]',
    height: 'min-h-[44vh]',
  },
}

export const BANNER_STACK = {
  /** Sub-bar bottom divider → top of the eyebrow. */
  eyebrow: 96,
  /** Eyebrow → hero title. */
  title: 40,
  /** Hero title → white declaration. */
  declaration: 40,
  /** Declaration → status label. */
  status: 32,
  /** Last line above → CTA buttons. */
  actions: 64,
  /** Last line → banner's bottom divider (minimum). */
  bottom: 120,
} as const

export function Banner({ size, eyebrow, title, tagline, status, actions, image }: BannerProps & { size: BannerSize }) {
  const S = BANNER_STACK
  const T = SCALE[size]
  return (
    <header
      className={`relative overflow-hidden text-center ${T.height}`}
      style={{ borderColor: HAIRLINE, paddingTop: S.eyebrow, paddingBottom: S.bottom }}
    >
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0.35) 45%, #050505 100%)' }} />
        </>
      )}
      <div className={`relative ${CONTAINER}`}>
        <p className={`uppercase leading-none tracking-[0.14em] ${T.eyebrow}`} style={{ color: GOLD_LIGHT, fontFamily: OUTLINE }}>
          {eyebrow}
        </p>
        <h1 className={`mx-auto max-w-5xl font-light uppercase leading-[1.06] text-white ${T.title}`} style={{ marginTop: S.title, minHeight: '2.12em' }}>
          {title}
        </h1>
        {tagline && (
          <p className={`uppercase leading-none text-white/85 ${T.declaration}`} style={{ marginTop: S.declaration }}>
            {tagline}
          </p>
        )}
        {status && (
          <div style={{ marginTop: S.status }}>
            <Status>{status}</Status>
          </div>
        )}
        {actions && (
          <div className="std-actions flex flex-wrap justify-center gap-[50px]" style={{ marginTop: S.actions }}>
            {actions}
          </div>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0" aria-hidden="true">
        <div className={CONTAINER}>
          <div className="h-[5px] border-y" style={{ borderColor: HAIRLINE }} />
        </div>
      </div>
    </header>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-full font-montserrat text-white" style={{ background: BLACK }}>
      {children}
    </main>
  )
}

/** T1 — section landing. */
export function Landing({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <Banner size="landing" {...banner} />
      <div className={`${CONTAINER} pb-24`}>{children}</div>
    </Shell>
  )
}

/** T2 — detail page. */
export function Detail({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <Banner size="detail" {...banner} />
      <div className={`${CONTAINER} pb-24`}>{children}</div>
    </Shell>
  )
}

/** T3 — document page with an optional sticky contents rail. */
export function Document({ rail, children, ...banner }: BannerProps & { rail?: ReactNode; children: ReactNode }) {
  return (
    <Shell>
      <Banner size="document" {...banner} />
      <div className={`${CONTAINER} pb-24 pt-16`}>
        <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-12">
          <article className={`std-prose ${rail ? 'lg:col-span-8' : 'lg:col-span-12'}`}>{children}</article>
          {rail && (
            <aside className="hidden border-l pl-8 lg:col-span-4 lg:block" style={{ borderColor: HAIRLINE }}>
              <div className="lg:sticky" style={{ top: STICKY_TOP }}>
                {rail}
              </div>
            </aside>
          )}
        </div>
      </div>
    </Shell>
  )
}

export function Contents({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Contents">
      <p className="mb-5 text-[11px] uppercase tracking-[0.2em] text-white/50">Contents</p>
      <ol className="space-y-3 text-[13px] uppercase tracking-[0.1em]">
        {items.map((i, n) => (
          <li key={i.href}>
            <a href={i.href} className="flex gap-3 text-white/70 transition-colors hover:text-[#C9A227]">
              <span className="text-white/40">{String(n + 1).padStart(2, '0')}</span>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Section heading used by every module: outline eyebrow at 40% of the heading. */
export function Heading({ eyebrow, title, lede }: { eyebrow?: string; title: string; lede?: ReactNode; center?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <Eyebrow size="h2" className="mb-6">{eyebrow}</Eyebrow>}
      <h2 className={`font-light uppercase leading-[1.12] text-white ${H2}`}>{title}</h2>
      {lede && <div className="mt-8 text-base leading-relaxed text-white/70">{lede}</div>}
    </div>
  )
}

/** A full-width band separated by a white hairline. */
export function Band({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <section id={id} className="border-t py-28 first:border-t-0" style={{ borderColor: HAIRLINE }}>
      {children}
    </section>
  )
}

/** T2 row: centred heading over a centred reading column. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="border-t py-20 first:border-t-0" style={{ borderColor: HAIRLINE }}>
      <h2 className="text-center text-sm font-light uppercase tracking-[0.2em] text-white">{label}</h2>
      <div className="mx-auto mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-white/70">{children}</div>
    </section>
  )
}

/** 65/35 split. `flip` puts the 65 side on the right; `Splits` alternates automatically. */
export function Split({ main, side, flip }: { main: ReactNode; side: ReactNode; flip?: boolean }) {
  return (
    <div className={`grid grid-cols-1 items-stretch gap-0 border ${flip ? 'lg:grid-cols-[35fr_65fr]' : 'lg:grid-cols-[65fr_35fr]'}`} style={{ borderColor: HAIRLINE }}>
      <div className={`flex flex-col justify-center p-12 text-center lg:px-20 lg:py-24 ${flip ? 'lg:order-2' : ''}`}>{main}</div>
      <div className={`relative min-h-[280px] border-t lg:border-t-0 ${flip ? 'lg:order-1 lg:border-r' : 'lg:border-l'}`} style={{ borderColor: HAIRLINE }}>
        {side}
      </div>
    </div>
  )
}

export function Splits({ items }: { items: { main: ReactNode; side: ReactNode }[] }) {
  return (
    <div className="space-y-16">
      {items.map((s, i) => (
        <Split key={i} main={s.main} side={s.side} flip={i % 2 === 1} />
      ))}
    </div>
  )
}

export function Plate({ src, alt }: { src: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
}

/** Prague key-information squares: small caps label, short rule, value. */
export function KeySquares({ items }: { items: { label: string; value: ReactNode; note?: string; status?: boolean }[] }) {
  return (
    <div className="grid grid-cols-2 border-l border-t lg:grid-cols-4" style={{ borderColor: HAIRLINE }}>
      {items.map((k) => (
        <div key={k.label} className="flex min-h-[260px] flex-col items-center border-b border-r px-8 py-12 text-center" style={{ borderColor: HAIRLINE }}>
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">
            <span className="h-px w-6" style={{ background: GOLD }} aria-hidden="true" />
            {k.label}
            <span className="h-px w-6" style={{ background: GOLD }} aria-hidden="true" />
          </p>
          <div className="mt-10">
            {k.status ? <Status>{k.value}</Status> : <p className="text-[clamp(1.05rem,1.5vw,1.4rem)] font-light uppercase leading-snug text-white">{k.value}</p>}
            {k.note && <p className="mt-3 text-[13px] leading-relaxed text-white/50">{k.note}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Cards: black, white hairline edge, gold on hover when linked. */
export function Cards({ items, columns = 3 }: { items: { eyebrow?: string; title: string; body: ReactNode; href?: string; status?: string }[]; columns?: 2 | 3 }) {
  return (
    <div className={`grid grid-cols-1 gap-10 md:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
      {items.map((c) => {
        const inner = (
          <>
            {c.eyebrow && <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">{c.eyebrow}</p>}
            {c.status && (
              <div className="mt-4">
                <Status>{c.status}</Status>
              </div>
            )}
            <h3 className="mt-6 text-lg font-light uppercase leading-snug text-white transition-colors group-hover:text-[#C9A227]">{c.title}</h3>
            <div className="mt-5 text-sm leading-relaxed text-white/65">{c.body}</div>
            {c.href && <p className="mt-auto pt-8 text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors group-hover:text-[#C9A227]">Open →</p>}
          </>
        )
        const cls = 'group flex flex-col border px-10 py-12 text-center transition-colors hover:border-[#C9A227]'
        return c.href ? (
          <Link key={c.title} href={c.href} className={cls} style={{ borderColor: HAIRLINE, background: BLACK }}>
            {inner}
          </Link>
        ) : (
          <div key={c.title} className="flex flex-col border px-10 py-12 text-center" style={{ borderColor: HAIRLINE, background: BLACK }}>
            {inner}
          </div>
        )
      })}
    </div>
  )
}

/** The one table style. */
export function Table({ columns, rows, caption }: { columns: string[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto border" style={{ borderColor: HAIRLINE }}>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        {caption && <caption className="px-6 pt-5 text-left text-[11px] uppercase tracking-[0.18em] text-white/50">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="border-b px-8 py-5 text-[11px] font-medium uppercase tracking-[0.18em]" style={{ borderColor: HAIRLINE, color: GOLD }}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b last:border-b-0" style={{ borderColor: HAIRLINE }}>
              {r.map((cell, j) => (
                <td key={j} className={`px-8 py-6 align-top leading-relaxed ${j === 0 ? 'uppercase text-white' : 'text-white/70'}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Closing call to action, centred. */
/** Double gold rule: marks the context switch into a page's closing call to action. */
export function ContextRule({ className = '' }: { className?: string }) {
  return <div className={`std-context-rule h-[5px] w-full border-y ${className}`} style={{ borderColor: GOLD }} aria-hidden="true" />
}

export function Closing({ eyebrow, title, lede, actions }: { eyebrow: string; title: string; lede?: string; actions: ReactNode }) {
  return (
    <section className="pb-28">
      <ContextRule className="mb-28" />
      <Heading eyebrow={eyebrow} title={title} lede={lede} center />
      <Actions center>{actions}</Actions>
    </section>
  )
}
