"use client"

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Prague's `startBtnAnimate` (theme js/all.js): every `.a-btn.creative` gains
 * `.anima` once the viewport has scrolled to within 1.4 screen heights of it,
 * which is what makes the outline draw itself in. The same trigger is expressed
 * here as an IntersectionObserver with a 40% bottom margin. Buttons rendered
 * after mount are picked up by a MutationObserver.
 */
const CTA_SELECTOR = '.prague-btn, .prague-btn-bone, .prague-btn-light'
const ANIMA = 'anima'

export default function CtaReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const io =
      typeof IntersectionObserver === 'undefined' || reduced
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue
                entry.target.classList.add(ANIMA)
                io?.unobserve(entry.target)
              }
            },
            { rootMargin: '0px 0px 40% 0px', threshold: 0 },
          )

    const watch = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(CTA_SELECTOR).forEach((button) => {
        if (button.classList.contains(ANIMA) || button.dataset.ctaWatched) return
        if (!io) {
          button.classList.add(ANIMA)
          return
        }
        button.dataset.ctaWatched = '1'
        io.observe(button)
      })
    }

    watch(document)
    const mo = new MutationObserver(() => watch(document))
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io?.disconnect()
      document.querySelectorAll<HTMLElement>('[data-cta-watched]').forEach((b) => delete b.dataset.ctaWatched)
    }
  }, [pathname])

  return null
}
