"use client"

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Prague's `startBtnAnimate` (theme js/all.js): every `.a-btn.creative` gains
 * `.anima` once the viewport has scrolled to within 1.4 screen heights of it,
 * which is what makes the outline draw itself in. The same trigger is expressed
 * here as an IntersectionObserver with a 40% bottom margin.
 */
const CTA_SELECTOR = '.prague-btn, .prague-btn-bone, .prague-btn-light'
const ANIMA = 'anima'

export default function CtaReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLElement>(CTA_SELECTOR))

    if (typeof IntersectionObserver === 'undefined') {
      buttons.forEach((button) => button.classList.add(ANIMA))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add(ANIMA)
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px 40% 0px', threshold: 0 },
    )

    buttons.forEach((button) => observer.observe(button))

    return () => observer.disconnect()
  }, [pathname])

  return null
}
