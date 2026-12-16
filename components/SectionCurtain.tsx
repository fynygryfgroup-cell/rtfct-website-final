"use client"
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { LEGAL_FOOTER_COLUMNS, PRIMARY_GROUPS, RAIL_SECTIONS } from './SystemConsole'

// The E-X-F-C-T curtain from the home Preloader, replayed whenever a visitor
// clicks into a different major section. Prague shows its loader on every page
// load; this site navigates without reloads, so the curtain is driven by clicks.
const LETTERS = [
  { char: 'E', weight: 100 },
  { char: 'X', weight: 200 },
  { char: 'F', weight: 300 },
  { char: 'C', weight: 300 },
  { char: 'T', weight: 400 },
]
/** 5 × 110 + 350 + 700 = 1.6s. */
const TIMING = { letter: 110, hold: 350, exit: 700 } as const
const COVER_MS = LETTERS.length * TIMING.letter + TIMING.hold
const GIVE_UP_MS = 4000

// Each console column is one major section; the legal footer columns are one.
const SECTION_BY_HREF: [string, string][] = [
  ...PRIMARY_GROUPS.map((col) => [col, col.label] as const),
  ...LEGAL_FOOTER_COLUMNS.map((col) => [col, 'LEGAL'] as const),
  ...RAIL_SECTIONS.map((col) => [col, col.label] as const),
].flatMap(([col, section]) =>
  col.links.filter((l) => l.href.startsWith('/')).map((l): [string, string] => [l.href, section]),
)

export function sectionOf(path: string): string {
  if (path === '/') return 'HOME'
  let best = ''
  let section = ''
  for (const [href, s] of SECTION_BY_HREF) {
    if ((path === href || path.startsWith(href + '/')) && href.length > best.length) {
      best = href
      section = s
    }
  }
  return section || path.split('/')[1] || 'HOME'
}

type Phase = 'idle' | 'cover' | 'lift'

export default function SectionCurtain() {
  const pathname = usePathname()
  const [phase, setPhase] = useState<Phase>('idle')
  const [lit, setLit] = useState(-1)
  const [reduced, setReduced] = useState(false)
  const started = useRef(0)
  const from = useRef(pathname)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      // The home page plays its own Preloader.
      if (url.pathname === '/' || sectionOf(url.pathname) === sectionOf(window.location.pathname)) return
      from.current = window.location.pathname
      started.current = performance.now()
      setReduced(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
      setLit(-1)
      setPhase('cover')
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    if (phase !== 'cover') return
    const ids = LETTERS.map((_, i) => setTimeout(() => setLit(i), reduced ? 0 : i * TIMING.letter))
    ids.push(setTimeout(() => setPhase('lift'), GIVE_UP_MS))
    return () => ids.forEach(clearTimeout)
  }, [phase, reduced])

  useEffect(() => {
    if (phase !== 'cover' || pathname === from.current) return
    const wait = Math.max(0, COVER_MS - (performance.now() - started.current))
    const id = setTimeout(() => setPhase('lift'), wait)
    return () => clearTimeout(id)
  }, [pathname, phase])

  useEffect(() => {
    if (phase !== 'lift') return
    const id = setTimeout(() => setPhase('idle'), TIMING.exit)
    return () => clearTimeout(id)
  }, [phase])

  if (phase === 'idle') return null
  const lifting = phase === 'lift'
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 flex items-center justify-center bg-[#050505]"
      style={{
        zIndex: 130,
        transform: !reduced && lifting ? 'translateY(-100%)' : 'translateY(0)',
        opacity: reduced && lifting ? 0 : 1,
        transition: lifting
          ? reduced
            ? `opacity ${TIMING.exit}ms ease`
            : `transform ${TIMING.exit}ms cubic-bezier(0.77,0,0.175,1)`
          : 'none',
      }}
    >
      <div className="flex items-center gap-4 md:gap-8">
        {LETTERS.map((l, i) => (
          <span
            key={l.char + i}
            className="select-none font-['Montserrat',sans-serif] text-7xl tracking-[0.15em] md:text-9xl"
            style={{ fontWeight: l.weight, color: i <= lit ? '#FFFFFF' : '#050505', transition: 'color 200ms ease' }}
          >
            {l.char}
          </span>
        ))}
      </div>
    </div>
  )
}
