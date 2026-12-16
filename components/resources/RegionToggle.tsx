'use client'

import { useEffect, useState } from 'react'
import type { RegionKey, VerticalRegion } from '@/lib/content'
import TableOfContents from './TableOfContents'

const isRegionKey = (value: string): value is RegionKey => value === 'us' || value === 'eu' || value === 'global'

/**
 * US / EU / Global switch for an industry vertical. All three bodies are
 * prerendered from their MD source; the toggle swaps them client-side and
 * mirrors the selection into the URL hash (#us, #eu, #global).
 */
export default function RegionToggle({ regions }: { regions: VerticalRegion[] }) {
  const [active, setActive] = useState<RegionKey>(regions[0]?.key ?? 'us')

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase()
      if (isRegionKey(hash) && regions.some((region) => region.key === hash)) setActive(hash)
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [regions])

  const select = (key: RegionKey) => {
    setActive(key)
    window.history.replaceState(null, '', `#${key}`)
  }

  const current = regions.find((region) => region.key === active) ?? regions[0]
  if (!current) return null

  return (
    <div>
      <div
        role="tablist"
        aria-label="Jurisdiction"
        className="flex flex-wrap border-y border-white/15"
      >
        {regions.map((region) => {
          const selected = region.key === current.key
          return (
            <button
              key={region.key}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`region-${region.key}`}
              onClick={() => select(region.key)}
              className={`flex-1 border-r border-white/15 px-4 py-4 text-[10px] font-light uppercase tracking-[0.22em] last:border-r-0 ${
                selected ? 'bg-[#0A0A1A] text-[#C9A227]' : 'text-white/45 hover:text-white/80'
              }`}
            >
              <span className="block">{region.flag}</span>
              <span className="mt-1 block text-[9px] tracking-[0.16em] text-white/35">{region.label}</span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-12 pt-12 lg:grid-cols-[minmax(0,1fr)_220px]">
        <article id={`region-${current.key}`} role="tabpanel" aria-label={current.label}>
          <div className="rft-prose" dangerouslySetInnerHTML={{ __html: current.html }} />
        </article>
        <aside className="order-first lg:order-last">
          <TableOfContents entries={current.toc} />
        </aside>
      </div>
    </div>
  )
}
