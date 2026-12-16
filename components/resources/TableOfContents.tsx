'use client'

import { useState } from 'react'
import type { TocEntry } from '@/lib/content'

/**
 * Sticky table of contents built from the H2/H3 headings of the rendered MD.
 * Collapses to an accordion below the large breakpoint.
 */
export default function TableOfContents({ entries }: { entries: TocEntry[] }) {
  const [open, setOpen] = useState(false)

  if (entries.length === 0) return null

  return (
    <nav aria-label="Table of contents" className="border-t border-white/15 pt-4 lg:sticky lg:top-8">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left text-[10px] font-light uppercase tracking-[0.25em] text-[#C9A227] lg:pointer-events-none lg:cursor-default"
      >
        Contents
        <span aria-hidden="true" className="lg:hidden">
          {open ? '—' : '+'}
        </span>
      </button>
      <ul className={`${open ? 'block' : 'hidden lg:block'} mt-4 space-y-2`}>
        {entries.map((entry) => (
          <li key={entry.id} className={entry.depth === 3 ? 'pl-4' : undefined}>
            <a
              href={`#${entry.id}`}
              onClick={() => setOpen(false)}
              className="block text-xs font-normal leading-snug text-white/50 hover:text-[#C9A227]"
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
