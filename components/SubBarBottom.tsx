import { FRAME } from '@/lib/frame"use client"
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { useHomeView } from './HomeViewContext'
import { DECK_SLIDES } from './SubBar'

/**
 * The lower sub-nav bar: the mirror of the upper one. It always carries the
 * copyright, and on slides 2..10 of the deck it carries the three ways out.
 * The actions arrive at full opacity on every new slide and recede to 10% over
 * five seconds so they never sit on top of the reading experience — hovering or
 * tabbing brings them straight back.
 */
export default function SubBarBottom() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { view, activeSlide, setView, nextSlide, goToSlide } = useHomeView()

  const actionsVisible = isHome && view === 'deck' && activeSlide >= 1 && activeSlide < DECK_SLIDES - 1

  return (
    <div className="rft-subbar-bottom-wrap">
      <nav className="rft-subbar-bottom" aria-label="Deck exits">
        <span className="rft-subbar-bottom-copy">
          © 2026 FYNYGRYF GROUP, LLC. All Rights Reserved.
        </span>

        {actionsVisible && (
          <div
            key={activeSlide}
            className="rft-deck-exit"
            role="group"
            aria-label="Skip the deck"
          >
            <button type="button" className="rft-deck-exit-btn" data-primary="true" onClick={nextSlide}>
              CONTINUE
            </button>
            <button type="button" className="rft-deck-exit-btn" onClick={() => setView('executive')}>
              OVERVIEW
            </button>
            <button
              type="button"
              className="rft-deck-exit-btn"
              onClick={() => goToSlide(DECK_SLIDES - 1)}
            >
              JURISDICTIONS
            </button>
          </div>
        )}
      </nav>

      <style dangerouslySetInnerHTML={{ __html: BOTTOM_CSS }} />
    </div>
  )
}

const BOTTOM_CSS = `
.rft-subbar-bottom{position:fixed;bottom:${FRAME.bottomMobile}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-top:1px solid ${HAIRLINE};background:#050505;}
.rft-subbar-bottom-copy{display:flex;align-items:center;padding:0 16px;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.08em;color:rgba(255,255,255,0.5);white-space:nowrap;}
.rft-deck-exit{position:absolute;left:50%;transform:translateX(-50%);height:100%;display:flex;align-items:stretch;animation:rftDeckExitFade 5s linear forwards;}
.rft-deck-exit:hover,.rft-deck-exit:focus-within{animation:none;opacity:1;}
@keyframes rftDeckExitFade{0%{opacity:1;}100%{opacity:0.1;}}
@media (prefers-reduced-motion:reduce){
  .rft-deck-exit{animation:none;opacity:1;}
}
.rft-deck-exit-btn{display:flex;align-items:center;background:transparent;border:0;border-left:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;white-space:nowrap;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-deck-exit-btn:last-child{border-right:1px solid ${HAIRLINE};}
.rft-deck-exit-btn:hover,.rft-deck-exit-btn:focus-visible{color:#CC5500;outline:none;}
.rft-deck-exit-btn[data-primary="true"]{color:#C9A227;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar-bottom{bottom:${FRAME.bottom}px;left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-subbar-bottom-copy{font-size:7px;padding:0 10px;}
  .rft-deck-exit-btn{padding:0 10px;font-size:8px;letter-spacing:0.08em;}
}
/* A phone has no room to center the exits against the copyright, so the row
   simply divides instead. The copyright shows at every width — it is the only
   place it lives now. */
@media (max-width:479px){
  .rft-subbar-bottom-copy{font-size:6px;letter-spacing:0.02em;padding:0 6px;}
  .rft-deck-exit{position:static;transform:none;}
  .rft-deck-exit-btn{padding:0 7px;font-size:7px;letter-spacing:0.04em;}
}
`
