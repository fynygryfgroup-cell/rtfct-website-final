"use client"
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

interface ChromeBarsProps {
  /** Legacy prop — no longer used. Tier 1 remains wordmark-only. */
  onWordmarkTap?: () => void
  /** Legacy prop — no longer used. */
  onMenuTap?: () => void
}

export default function ChromeBars({ onWordmarkTap, onMenuTap }: ChromeBarsProps) {
  void onWordmarkTap
  void onMenuTap

  return (
    <>
      {/* TOP BAR — EXFCT wordmark upper-left, EXFCT sigil upper-right per spec. */}
      <header className="rft-topbar" style={{ background: '#050505' }}>
        <Link href="/" aria-label="EXFCT home" className="rft-topbar-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/slides/EXFCT-wordmark-white.svg" alt="EXFCT" className="rft-exfct-svg" />
        </Link>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/slides/RAD04-RTCFT_web-client-public.svg" alt="" aria-hidden="true" className="rft-sigil" />
      </header>

      {/* BOTTOM BAR — CIVITAS wordmark. The copyright now sits in the lower
          sub-nav bar directly above it. */}
      <footer className="rft-bottombar" style={{ background: '#050505' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/slides/CIV-GROUP-wordmark-white.svg" alt="CIVITAS GROUP" className="rft-civitas-svg" />
      </footer>

      <style dangerouslySetInnerHTML={{ __html: BARS_CSS }} />
    </>
  )
}

const BARS_CSS = `
.rft-topbar{position:fixed;top:0;left:0;right:0;height:${FRAME.top}px;z-index:120;display:flex;align-items:center;justify-content:flex-start;padding:0 16px 0 12px;border-bottom:1px solid ${HAIRLINE};transition:opacity 500ms ease-in-out;}
.rft-bottombar{position:fixed;bottom:0;left:0;right:0;height:${FRAME.bottom}px;z-index:120;display:flex;align-items:center;justify-content:space-between;padding:0 20px 0 12px;border-top:1px solid ${HAIRLINE};transition:opacity 500ms ease-in-out;}
.rft-subbar-wrap,.rft-subbar-bottom-wrap,.rft-leftrail,.rft-rightrail{transition:opacity 500ms ease-in-out;}
body.rft-hero-intro .rft-topbar,body.rft-hero-intro .rft-bottombar,body.rft-hero-intro .rft-subbar-wrap,body.rft-hero-intro .rft-subbar-bottom-wrap,body.rft-hero-intro .rft-leftrail,body.rft-hero-intro .rft-rightrail{opacity:0;pointer-events:none;}
.rft-topbar-mark{display:inline-flex;align-items:center;align-self:flex-start;background:transparent;border:0;padding:0;cursor:pointer;}
.rft-exfct-svg{height:0.65in;width:auto;display:block;}
.rft-sigil{position:absolute;top:12px;right:12px;height:0.75in;width:0.75in;pointer-events:none;filter:drop-shadow(-3px 2px 3px rgba(0,0,0,0.9));}
.rft-civitas-svg{height:0.765in;max-height:100%;width:auto;max-width:60vw;object-fit:contain;display:block;align-self:flex-end;}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-bottombar{height:${FRAME.bottomMobile}px;padding-right:12px;}
  .rft-exfct-svg{height:48px;}
  .rft-sigil{height:56px;width:56px;}
  .rft-civitas-svg{height:43px;max-width:50vw;}
}
`
