"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FRAME } from '@/lib/frame'
import { useHomeView } from './HomeViewContext'
import JurisdictionsHandoff from './JurisdictionsHandoff'
import JurisdictionsHero from './JurisdictionsHero'

interface Slide {
  id: number
  headline: string
  subhead: string
  image: string
  imageAlt: string
  cta: { label: string; href: string }
  contentType: 'image-first' | 'text-first'
}

const SLIDES: Slide[] = [
  {
    id: 1,
    contentType: 'image-first',
    headline: 'THE SUMMER ENDED',
    subhead: 'The grace period you were promised is over. Enforcement is already on the record.',
    image: '/assets/slides/slide-01.webp',
    imageAlt: 'A man in a dark suit stands in a hedge maze as winter arrives, a light dusting of snow on wilted orange flowers giving way to heavy snowfall across the maze behind him.',
    cta: { label: 'REVIEW MATRIX', href: '/exposure' },
  },
  {
    id: 2,
    contentType: 'image-first',
    headline: 'THE COMPLIANCE STORM',
    subhead: 'Wave 1 is already in force. Wave 2 landed August 2, 2026. Many organizations have obligations they haven’t mapped yet.',
    image: '/assets/slides/slide-02.webp',
    imageAlt: 'A storm breaking over a city skyline lit by lightning.',
    cta: { label: 'CALCULATE RISK', href: '/exposure' },
  },
  {
    id: 3,
    contentType: 'image-first',
    headline: '1,095 DAYS',
    subhead: 'The retention anchor. In court, history is evidence. Its absence is liability.',
    image: '/assets/slides/slide-03.webp',
    imageAlt: 'A minimalist clock face reading 1,095 against a radial glow.',
    cta: { label: 'SEE ARCHITECTURE', href: '/clearance' },
  },
  {
    id: 4,
    contentType: 'text-first',
    headline: 'COLORADO SB 26-189 — JANUARY 1, 2027',
    subhead: 'Automated Decision-Making Technology. Notice, disclosure, and opt-out for consequential decisions. The replacement for SB 24-205, repealed on May 14, 2026.',
    image: '/assets/slides/slide-04.webp',
    imageAlt: 'The Colorado State Capitol under a gathering sky, a statute date overlaid.',
    cta: { label: 'GET FRAMEWORK', href: '/resources' },
  },
  {
    id: 5,
    contentType: 'text-first',
    headline: 'A POLICY IS NOT A CONTROL',
    subhead: 'Enforcement turns on the controls you can prove. JPMorgan. Capital One. Memorial Healthcare.',
    image: '/assets/slides/slide-05.webp',
    imageAlt: 'A gavel coming down on a stack of papers labelled Policy.',
    cta: { label: 'REGULATORY FEED', href: '/coverage' },
  },
  {
    id: 6,
    contentType: 'image-first',
    headline: 'THE STATE PATCHWORK',
    subhead: '50 jurisdictions. Incompatible definitions. No preemption.',
    image: '/assets/slides/slide-06.webp',
    imageAlt: 'A fractured map of the United States, each state a different shade, cracks running between them.',
    cta: { label: 'REVIEW MATRIX', href: '/exposure' },
  },
  {
    id: 7,
    contentType: 'image-first',
    headline: 'THE GLOBAL PATCHWORK',
    subhead: 'EU AI Act. US Federal Rules. 50 State Laws. No two are the same.',
    image: '/assets/slides/slide-07.webp',
    imageAlt: 'A world map overlaid with intersecting jurisdiction circles.',
    cta: { label: 'GET FRAMEWORK', href: '/resources' },
  },
  {
    id: 8,
    contentType: 'text-first',
    headline: 'TRUMP EO 14409: JUNE 2, 2026',
    subhead: '"Voluntary" 30-day federal review. Submitted model documentation enters the federal record.',
    image: '/assets/slides/slide-08.webp',
    imageAlt: 'The US Capitol building with a clock overlay marking a countdown.',
    cta: { label: 'CALCULATE RISK', href: '/exposure' },
  },
  {
    id: 9,
    contentType: 'text-first',
    headline: 'EU VOTE: JUNE 16, 2026',
    subhead: 'Parliament delays high-risk enforcement to December 2027. Not a reprieve. A trap.',
    image: '/assets/slides/slide-09.webp',
    imageAlt: 'The EU flag with a countdown timer over its ring of stars.',
    cta: { label: 'GET DOCKET', href: '/resources' },
  },
  {
    id: 10,
    contentType: 'image-first',
    headline: 'THE EXFCT DIFFERENCE',
    subhead: 'Structural compliance as infrastructure. No more "reasonable effort."',
    image: '/assets/slides/slide-10.webp',
    imageAlt: 'A 3D render of the EXFCT architecture: VLT, Clearance, VLT, Clearance Gateway.',
    cta: { label: 'SEE PLANS', href: '/plans' },
  },
  {
    id: 11,
    contentType: 'image-first',
    headline: 'EXPLORE THE JURISDICTIONS',
    subhead: 'Dive into the global regulatory landscape and how EXFCT unifies compliance.',
    image: '/assets/slides/slide-11.webp',
    imageAlt: 'A globe with glowing latitude and longitude lines and hotspots over key jurisdictions.',
    cta: { label: 'EXPLORE', href: '/jurisdictions' },
  },
]

const SLIDER_CSS = `
.rfth{position:relative;width:100%;height:100%;overflow:hidden;background:#050505;}
.rfth-slides{position:absolute;inset:0;}
.rfth-slide{position:absolute;inset:0;opacity:0;visibility:hidden;z-index:0;transition:opacity 500ms ease-in-out,visibility 500ms ease-in-out;}
.rfth-slide.is-active{opacity:1;visibility:visible;z-index:1;}
.rfth-grid{display:flex;flex-direction:column;width:100%;height:100%;}
.rfth-half{position:relative;height:50%;overflow:hidden;}
.rfth-slide.is-active .rfth-half-left{animation:rfthEnterUp 500ms ease-in-out both;}
.rfth-slide.is-active .rfth-half-right{animation:rfthEnterDown 500ms ease-in-out both;}
@media (min-width:768px){
  .rfth-grid{flex-direction:row;}
  .rfth-half{height:100%;width:50%;}
}
@keyframes rfthEnterUp{from{opacity:0;transform:translateY(44px);}to{opacity:1;transform:translateY(0);}}
@keyframes rfthEnterDown{from{opacity:0;transform:translateY(-44px);}to{opacity:1;transform:translateY(0);}}
@media (prefers-reduced-motion:reduce){
  .rfth-slide.is-active .rfth-half-left,.rfth-slide.is-active .rfth-half-right{animation:none;}
}
.rfth-copy{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:96px 32px 120px;}
.rfth-copy-inner{width:100%;max-width:34rem;}
.rfth-headline{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.08;letter-spacing:0.01em;font-size:clamp(2rem,4.6vw,4rem);margin-bottom:1.5rem;}
.rfth-subhead{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.72;line-height:1.6;font-size:clamp(1rem,1.35vw,1.125rem);margin-bottom:2rem;}
.rfth-cta{display:inline-block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;color:#C9A227;border:1px solid #C9A227;padding:14px 22px;transition:background-color 300ms ease-in-out,color 300ms ease-in-out,border-color 300ms ease-in-out;}
.rfth-cta:hover,.rfth-cta:focus-visible{background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rfth-visual{position:relative;width:100%;height:100%;}
.rfth-visual-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(26,26,26,0.85) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);}
.rfth-visual-fallback::after{content:"";position:absolute;inset:0;background:radial-gradient(40% 40% at 68% 30%,rgba(201,162,39,0.28) 0%,rgba(9,9,9,0) 70%);}
.rfth-visual-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.rfth-divider{position:absolute;inset-block:0;left:50%;width:1px;background:rgba(201,162,39,0.18);z-index:10;pointer-events:none;}
.rfth-arrow{display:flex;align-items:center;justify-content:center;width:48px;height:48px;background:transparent;border:1px solid rgba(201,162,39,0.4);color:#C9A227;cursor:pointer;transition:background-color 300ms ease-in-out,border-color 300ms ease-in-out,color 300ms ease-in-out;padding:0;}
.rfth-arrow:hover:not(:disabled),.rfth-arrow:focus-visible:not(:disabled){background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rfth-arrow:disabled{opacity:0.3;cursor:default;}
.rfth-arrow svg{width:22px;height:22px;}
.rfth-counter{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;letter-spacing:0.12em;color:rgba(255,255,255,0.45);user-select:none;}
.rfth-counter span.rfth-counter-active{font-weight:400;color:#C9A227;}

.rfth-dot{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:7px;margin:-2px 0;background:transparent;border:0;}
.rfth-dot-mark{display:block;width:5px;height:5px;border-radius:9999px;background-color:rgba(255,255,255,0.3);transition:all 400ms ease-in-out;}
.rfth-dot:hover .rfth-dot-mark{background-color:#8AFF00;}
.rfth-dot[aria-current="true"] .rfth-dot-mark{width:8px;height:8px;background-color:#8AFF00;box-shadow:0 0 10px rgba(138,255,0,0.6);}

@media (max-width:767px){
  .rfth-divider{display:none;}
}

`

function Copy({ s, onCtaClick }: { s: Slide; onCtaClick?: (e: React.MouseEvent) => void }) {
  return (
    <div className="rfth-copy">
      <div className="rfth-copy-inner">
        <h2 className="rfth-headline">{s.headline}</h2>
        <p className="rfth-subhead">{s.subhead}</p>
        <a className="prague-btn" href={s.cta.href} onClick={onCtaClick}>
          <span className="a-btn-line" />
          {s.cta.label}
        </a>
      </div>
    </div>
  )
}

function Visual({ s }: { s: Slide }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="rfth-visual" role="img" aria-label={s.imageAlt}>
      <div className="rfth-visual-fallback" aria-hidden="true" />
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="rfth-visual-img"
          src={s.image}
          alt=""
          aria-hidden="true"
          loading={s.id === 1 ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

const EXEC_CSS = `
/* Pinned between the Prague rails so the twelve tiles always divide exactly the
   space the frame leaves them, whatever the surrounding layout box does. */
.rfth-brief{position:fixed;top:${FRAME.top + FRAME.subBar}px;bottom:${FRAME.bottomMobile + FRAME.subBar}px;left:0;right:0;background:#050505;overflow:hidden;z-index:100;}
@media (min-width:${FRAME.desktopMin}px){
  .rfth-brief{bottom:${FRAME.bottom + FRAME.subBar}px;}
}
/* No scrollbars anywhere on the home view: the brief owns the space between the
   rails and the page itself is locked while it is mounted. */
html.rfth-exec-lock,body.rfth-exec-lock{overflow:hidden;}
.rfth-exec-grid{display:grid;width:100%;height:100%;gap:8px;padding:10px;box-sizing:border-box;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(150px,auto);overflow-y:auto;scrollbar-width:none;-ms-overflow-style:none;scroll-behavior:smooth;}
.rfth-exec-grid::-webkit-scrollbar{display:none;width:0;height:0;}
@media (min-width:768px){
  .rfth-exec-grid{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));grid-auto-rows:auto;overflow:hidden;}
}
@media (min-width:1024px){
  .rfth-exec-grid{grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));padding:12px ${FRAME.left + 12}px 12px ${FRAME.right + 12}px;}
}
.rfth-exec-card{position:relative;display:block;min-height:0;min-width:0;overflow:hidden;background:#0A0A1A;border:1px solid rgba(255,255,255,0.08);text-decoration:none;color:inherit;transition:border-color 400ms ease-in-out;}
.rfth-exec-card:hover,.rfth-exec-card:focus-visible{border-color:#C9A227;outline:none;}

/* Imagery layer. Image-first cards carry it at rest; text-first cards reveal it. */
.rfth-exec-art{position:absolute;inset:0;overflow:hidden;}
.rfth-exec-art-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(26,26,26,0.9) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);opacity:0;transition:opacity 600ms ease-in-out;}
.rfth-exec-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1);transition:opacity 600ms ease-in-out,transform 900ms ease-in-out;}
.rfth-exec-scrim{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,5,5,0.88) 0%,rgba(5,5,5,0.35) 52%,rgba(5,5,5,0.06) 100%);transition:opacity 500ms ease-in-out;}
.rfth-exec-image-first .rfth-exec-art img,.rfth-exec-image-first .rfth-exec-art-fallback{opacity:1;}
.rfth-exec-text-first .rfth-exec-art img,.rfth-exec-text-first .rfth-exec-art-fallback{opacity:0;}
.rfth-exec-text-first .rfth-exec-scrim{opacity:0;}
/* At rest a text-first card is a lit slab, not a dead panel. */
.rfth-exec-text-first{background:linear-gradient(155deg,#0A0A1A 0%,#050505 68%);}
.rfth-exec-text-first .rfth-exec-face{background:radial-gradient(90% 70% at 12% 100%,rgba(201,162,39,0.10) 0%,rgba(5,5,5,0) 62%);}
.rfth-exec-card:hover .rfth-exec-art img,.rfth-exec-card:focus-visible .rfth-exec-art img{opacity:1;transform:scale(1.06);}
.rfth-exec-card:hover .rfth-exec-art-fallback,.rfth-exec-card:focus-visible .rfth-exec-art-fallback{opacity:1;}
.rfth-exec-card:hover .rfth-exec-scrim,.rfth-exec-card:focus-visible .rfth-exec-scrim{opacity:1;}

/* Resting face: headline over the art, or the full text block on text-first cards. */
.rfth-exec-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:18px;opacity:1;transition:opacity 350ms ease-in-out;}
.rfth-exec-card:hover .rfth-exec-face,.rfth-exec-card:focus-visible .rfth-exec-face{opacity:0;}
.rfth-exec-number{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.16em;color:#C9A227;margin-bottom:8px;}
.rfth-exec-title{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.16;letter-spacing:0.01em;font-size:clamp(0.9rem,1.2vw,1.15rem);margin:0;}
.rfth-exec-body{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.76;line-height:1.5;font-size:clamp(0.7rem,0.82vw,0.84rem);margin:10px 0 0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;}

/* Glassmorphic panel: emerges inset from the card edge, over the imagery. */
.rfth-exec-glass{position:absolute;inset:10px;display:flex;flex-direction:column;justify-content:flex-end;padding:18px;background:rgba(5,5,5,0.48);border:1px solid rgba(201,162,39,0.28);box-shadow:0 18px 40px rgba(0,0,0,0.45);backdrop-filter:blur(12px) saturate(130%);-webkit-backdrop-filter:blur(12px) saturate(130%);opacity:0;transform:scale(0.955);transition:opacity 400ms ease-in-out,transform 500ms ease-in-out;pointer-events:none;}
.rfth-exec-card:hover .rfth-exec-glass,.rfth-exec-card:focus-visible .rfth-exec-glass{opacity:1;transform:scale(1);}
.rfth-exec-glass .rfth-exec-body{-webkit-line-clamp:5;margin-bottom:14px;}
.rfth-exec-go{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;letter-spacing:0.18em;text-transform:uppercase;color:#C9A227;}
.rfth-exec-go::after{content:" \\2192";}
@media (prefers-reduced-motion:reduce){
  .rfth-exec-art img,.rfth-exec-art-fallback,.rfth-exec-scrim,.rfth-exec-face,.rfth-exec-glass{transition:none;}
  .rfth-exec-grid{scroll-behavior:auto;}
}

/* Scrollbar replacement: one arrow at the top right, one at the bottom right,
   nothing in between. Each only exists while there is grid left to travel in
   that direction. White at rest, gold on hover. */
.rfth-exec-step{position:absolute;right:6px;z-index:4;display:flex;align-items:center;justify-content:center;width:44px;height:30px;padding:0;background:rgba(5,5,5,0.55);border:1px solid rgba(255,255,255,0.35);color:#FFFFFF;cursor:pointer;backdrop-filter:blur(10px) saturate(140%);-webkit-backdrop-filter:blur(10px) saturate(140%);opacity:0;pointer-events:none;transition:opacity 320ms ease-in-out,box-shadow 260ms ease-in-out,border-color 260ms ease-in-out,color 260ms ease-in-out;}
.rfth-exec-step-up{top:6px;}
.rfth-exec-step-down{bottom:6px;}
.rfth-exec-step[data-live="true"]{opacity:1;pointer-events:auto;}
.rfth-exec-step:hover,.rfth-exec-step:focus-visible{color:#C9A227;border-color:#C9A227;box-shadow:0 0 18px rgba(201,162,39,0.45);outline:none;}
.rfth-exec-step svg{width:18px;height:18px;}
@media (prefers-reduced-motion:reduce){
  .rfth-exec-step{transition:none;}
}
`

interface ExecCard {
  id: number
  headline: string
  subhead: string
  image: string
  imageAlt: string
  cta: { label: string; href: string }
  contentType: Slide['contentType']
}

const EXEC_CARDS: ExecCard[] = [
  ...SLIDES,
  {
    id: 12,
    headline: 'WHITEPAPERS',
    subhead: 'Deep dive into structural compliance, regulatory theatre, and the cost of inaction.',
    image: '/assets/slides/slide-12.webp',
    imageAlt: 'Light breaking through a dark corridor of foliage.',
    cta: { label: 'READ WHITEPAPERS', href: '/resources/whitepapers' },
    contentType: 'text-first',
  },
]

function ExecTile({ card, index, total }: { card: ExecCard; index: number; total: number }) {
  const [failed, setFailed] = useState(false)
  const number = `${String(index + 1).padStart(2, '0')} / ${total}`
  const textFirst = card.contentType === 'text-first'
  return (
    <a
      className={`rfth-exec-card ${textFirst ? 'rfth-exec-text-first' : 'rfth-exec-image-first'}`}
      href={card.cta.href}
    >
      <div className="rfth-exec-art" aria-hidden="true">
        <div className="rfth-exec-art-fallback" />
        {card.image && !failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.image} alt="" loading="lazy" onError={() => setFailed(true)} />
        )}
        <div className="rfth-exec-scrim" />
      </div>

      <div className="rfth-exec-face">
        <p className="rfth-exec-number">{number}</p>
        <h3 className="rfth-exec-title">{card.headline}</h3>
        {textFirst && <p className="rfth-exec-body">{card.subhead}</p>}
      </div>

      <div className="rfth-exec-glass">
        <p className="rfth-exec-number">{number}</p>
        <h3 className="rfth-exec-title">{card.headline}</h3>
        <p className="rfth-exec-body">{card.subhead}</p>
        <span className="rfth-exec-go">{card.cta.label}</span>
      </div>
    </a>
  )
}

function Chevron({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={up ? 'M5 15l7-7 7 7' : 'M5 9l7 7 7-7'} strokeLinecap="square" />
    </svg>
  )
}

function ExecutiveBrief() {
  const gridRef = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState({ up: false, down: false })

  // The grid never shows a scrollbar. Where it can still move — narrow
  // viewports, where twelve tiles cannot divide the space — a single arrow
  // appears at whichever edge has grid left behind it.
  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const measure = () => {
      const slack = grid.scrollHeight - grid.clientHeight
      setTravel({
        up: grid.scrollTop > 4,
        down: slack > 4 && grid.scrollTop < slack - 4,
      })
    }

    measure()
    grid.addEventListener('scroll', measure, { passive: true })
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(grid)
    window.addEventListener('resize', measure)
    return () => {
      grid.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      observer?.disconnect()
    }
  }, [])

  // Nothing on the home view scrolls the document itself, so no page scrollbar.
  useEffect(() => {
    document.documentElement.classList.add('rfth-exec-lock')
    document.body.classList.add('rfth-exec-lock')
    return () => {
      document.documentElement.classList.remove('rfth-exec-lock')
      document.body.classList.remove('rfth-exec-lock')
    }
  }, [])

  const step = (dir: 1 | -1) => {
    const grid = gridRef.current
    if (!grid) return
    grid.scrollBy({ top: dir * grid.clientHeight * 0.86, behavior: 'smooth' })
  }

  return (
    <section className="rfth-brief" aria-label="Executive brief">
      <style dangerouslySetInnerHTML={{ __html: EXEC_CSS }} />
      <button
        type="button"
        className="rfth-exec-step rfth-exec-step-up"
        data-live={travel.up}
        aria-label="Earlier tiles"
        aria-hidden={travel.up ? undefined : true}
        tabIndex={travel.up ? undefined : -1}
        onClick={() => step(-1)}
      >
        <Chevron up />
      </button>
      <div className="rfth-exec-grid" ref={gridRef}>
        {EXEC_CARDS.map((card, index) => (
          <ExecTile key={card.id} card={card} index={index} total={EXEC_CARDS.length} />
        ))}
      </div>
      <button
        type="button"
        className="rfth-exec-step rfth-exec-step-down"
        data-live={travel.down}
        aria-label="Later tiles"
        aria-hidden={travel.down ? undefined : true}
        tabIndex={travel.down ? undefined : -1}
        onClick={() => step(1)}
      >
        <Chevron />
      </button>
    </section>
  )
}
export default function SplitSlider() {
  const N = SLIDES.length
  const router = useRouter()
  const rootRef = useRef<HTMLElement>(null)
  const { view, activeSlide, nextSlide, prevSlide } = useHomeView()
  const [transitioning, setTransitioning] = useState(false)
  const lockedRef = useRef(false)

  useEffect(() => {
    if (activeSlide === N - 1) setTransitioning(true)
  }, [activeSlide, N])

  useEffect(() => {
    if (view !== 'deck') return
    const root = rootRef.current
    if (!root) return

    const COOLDOWN = 420
    // How much scroll a slide costs. Low enough that one flick of a trackpad or
    // one notch of a wheel moves the deck.
    const WHEEL_THRESHOLD = 28

    let unlockTimer: number | undefined
    let travel = 0
    const scheduleUnlock = (ms: number) => {
      if (unlockTimer) window.clearTimeout(unlockTimer)
      unlockTimer = window.setTimeout(() => {
        lockedRef.current = false
        // Drop whatever momentum arrived during the cooldown, so a long flick
        // does not immediately fire a second slide.
        travel = 0
      }, ms)
    }

    const advance = (dir: 1 | -1) => {
      if (dir === 1) nextSlide()
      else prevSlide()
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      // The cooldown is never extended by inertial events — extending it was
      // what made the deck feel sticky, because trackpad momentum kept the lock
      // alive until the visitor stopped entirely.
      if (lockedRef.current) return
      // Line- and page-mode wheels report tiny deltas; normalise them.
      const step = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY
      if (Math.abs(step) < 1) return
      if (travel !== 0 && Math.sign(step) !== Math.sign(travel)) travel = 0
      travel += step
      if (Math.abs(travel) < WHEEL_THRESHOLD) return
      const dir = travel > 0 ? 1 : -1
      travel = 0
      lockedRef.current = true
      advance(dir)
      scheduleUnlock(COOLDOWN)
    }
    const onKey = (e: KeyboardEvent) => {
      const forward = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight'
      const back = e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft'
      if (!forward && !back) return
      e.preventDefault()
      if (lockedRef.current) return
      lockedRef.current = true
      advance(forward ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }
    let touchStartY = 0
    let touchFired = false
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0
      touchFired = false
    }
    // Fire mid-swipe rather than on release, so the deck answers the gesture at
    // the moment it becomes one.
    const onTouchMove = (e: TouchEvent) => {
      if (touchFired || lockedRef.current) return
      const dy = touchStartY - (e.touches[0]?.clientY ?? touchStartY)
      if (Math.abs(dy) < 32) return
      touchFired = true
      lockedRef.current = true
      advance(dy > 0 ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (touchFired || lockedRef.current) return
      const endY = e.changedTouches[0]?.clientY ?? touchStartY
      const dy = touchStartY - endY
      if (Math.abs(dy) <= 32) return
      lockedRef.current = true
      advance(dy > 0 ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }

    root.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    root.addEventListener('touchstart', onTouchStart, { passive: true })
    root.addEventListener('touchmove', onTouchMove, { passive: true })
    root.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      if (unlockTimer) window.clearTimeout(unlockTimer)
      root.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      root.removeEventListener('touchstart', onTouchStart)
      root.removeEventListener('touchmove', onTouchMove)
      root.removeEventListener('touchend', onTouchEnd)
    }
  }, [N, view, nextSlide, prevSlide])

  if (view === 'executive') {
    return <ExecutiveBrief />
  }

  return (
    <section
      ref={rootRef}
      className="rfth"
      aria-label="EXFCT global patchwork prologue"
      aria-roledescription="carousel"
    >
      <style dangerouslySetInnerHTML={{ __html: SLIDER_CSS }} />

      <div className="rfth-slides">
        {SLIDES.map((s, i) => {
          const copyLeft = i % 2 !== 0
          const isFinal = i === N - 1
          const copy = <Copy s={s} />
          const left = copyLeft ? copy : <Visual s={s} />
          const right = copyLeft ? <Visual s={s} /> : copy
          return (
            <article
              key={s.id}
              className={`rfth-slide${i === activeSlide ? ' is-active' : ''}`}
              aria-hidden={i === activeSlide ? undefined : true}
              aria-label={`${s.id} of ${N}: ${s.headline}`}
            >
              {isFinal ? (
                <JurisdictionsHero />
              ) : (
                <div className="rfth-grid">
                  <div className="rfth-half rfth-half-left">{left}</div>
                  <div className="rfth-half rfth-half-right">{right}</div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      <div className="rfth-divider" />

      {transitioning && (
        <JurisdictionsHandoff onComplete={() => router.push('/jurisdictions')} />
      )}
    </section>
  )
}
