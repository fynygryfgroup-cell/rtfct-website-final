"use client"
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Lines up the copy in rows of cards: in every row of bordered cards inside a
// grid, the Nth text block of each card gets the same min-height, so eyebrows,
// titles, bodies and links sit on one horizontal line across the row.
const TEXT = 'h2, h3, h4, h5, h6, p, ul, ol, dl'
const MAX_BLOCKS = 6

function isCard(el: HTMLElement) {
  const cs = getComputedStyle(el)
  return ['Top', 'Right', 'Bottom', 'Left'].every((s) => parseFloat(cs.getPropertyValue(`border-${s.toLowerCase()}-width`)) > 0)
}

function blocks(card: HTMLElement) {
  const all = [...card.querySelectorAll<HTMLElement>(TEXT)]
  return all.filter((e) => !all.some((o) => o !== e && o.contains(e))).slice(0, MAX_BLOCKS)
}

function align(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-card-align]').forEach((e) => {
    e.style.minHeight = ''
    delete e.dataset.cardAlign
  })
  for (const grid of root.querySelectorAll<HTMLElement>('*')) {
    if (getComputedStyle(grid).display !== 'grid') continue
    const cards = [...grid.children].filter((c): c is HTMLElement => c instanceof HTMLElement && isCard(c))
    if (cards.length < 2) continue
    const rows = new Map<number, HTMLElement[]>()
    for (const c of cards) {
      const top = Math.round(c.getBoundingClientRect().top)
      rows.set(top, [...(rows.get(top) ?? []), c])
    }
    for (const row of rows.values()) {
      if (row.length < 2) continue
      const cols = row.map(blocks)
      const n = Math.min(...cols.map((b) => b.length))
      for (let i = 0; i < n; i++) {
        const h = Math.max(...cols.map((b) => b[i].getBoundingClientRect().height))
        for (const b of cols) {
          b[i].style.minHeight = `${h}px`
          b[i].dataset.cardAlign = ''
        }
      }
    }
  }
}

export default function CardAlign() {
  const pathname = usePathname()
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.rft-content')
    if (!root) return
    let frame = 0
    const run = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => align(root))
    }
    run()
    document.fonts?.ready.then(run)
    window.addEventListener('resize', run)
    const mo = new MutationObserver((m) => {
      if (m.some((r) => r.type === 'childList')) run()
    })
    mo.observe(root, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', run)
      mo.disconnect()
    }
  }, [pathname])
  return null
}
