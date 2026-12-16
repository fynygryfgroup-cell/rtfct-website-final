'use client';

import { SevenStageMenuBar } from "@/components/SevenStageMenuBar";
import React, { Fragment } from 'react'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { useHomeView } from './HomeViewContext'

interface SubBarProps {
  onConsoleOpen: () => void
}

/** Slides in the deck. */
export const DECK_SLIDES = 11

export default function SubBar({ onConsoleOpen }: SubBarProps) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { view, setView, activeSlide, goToSlide } = useHomeView()

  return (
    <div className="rft-subbar-wrap">
      <nav className="rft-subbar" aria-label="System control">
        {/* Left: the MegaMenu trigger alone, so the panel below can hang off its
            left edge. */}
        <div className="rft-subbar-left" style={{ display: 'flex', alignItems: 'center' }}>
          <button type="button" onClick={onConsoleOpen} className="rft-console-trigger" aria-label="Open menu">
            <span className="rft-console-hamburger" aria-hidden="true">☰</span>
            <span>MENU</span>
          
          {(pathname === '/plans' || pathname === '/plans/capabilities') && (
            <SevenStageMenuBar
              mode="site"
              hairlineColor={HAIRLINE}
              activeStage={pathname === '/plans/capabilities' ? 'capabilities' : 'foundation'}
            />
          )}
          </button>
        </div>

        {/* Center: back arrow, ordinal counter, forward arrow. One control that
            reads the same at every width — dots do not survive a phone. */}
        {isHome && view === 'deck' && (
          <div className="rft-subbar-nav" role="group" aria-label="Slide navigation">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="rft-subbar-step rft-subbar-step-prev"
            >
              <Chevron dir="left" />
            </button>
            <span className="rft-subbar-count" aria-live="polite">
              <span className="rft-subbar-count-now">{String(activeSlide + 1).padStart(2, '0')}</span>
              <span className="rft-subbar-count-sep" aria-hidden="true">/</span>
              <span className="rft-subbar-count-all">{DECK_SLIDES}</span>
            </span>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide >= DECK_SLIDES - 1}
              className="rft-subbar-step rft-subbar-step-next"
            >
              <Chevron dir="right" />
            </button>
          </div>
        )}

        {/* Right: DECK | EXECUTIVE | PLANS. */}
        <div className="rft-subbar-right" role="group" aria-label="Site views">
          {isHome ? (
            <>
              <button
                type="button"
                data-active={view === 'deck' || undefined}
                onClick={() => setView('deck')}
                className="rft-view-button"
              >
                DECK
              </button>
              <button
                type="button"
                data-active={view === 'executive' || undefined}
                onClick={() => setView('executive')}
                className="rft-view-button"
              >
                EXECUTIVE
              </button>
            </>
          ) : (
            <>
              <a href="/" className="rft-view-button">DECK</a>
              <a href="/" className="rft-view-button">EXECUTIVE</a>
            </>
          )}
          <a
            href="/plans"
            data-active={pathname === '/plans' || undefined}
            className="rft-view-button"
          >
            PLANS
          </a>
        </div>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 5 L8 12 L15 19' : 'M9 5 L16 12 L9 19'} strokeLinecap="square" />
    </svg>
  )
}

const SUBBAR_CSS = `
.rft-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE};background:#050505;}
.rft-subbar-left,.rft-subbar-right{display:flex;align-items:stretch;}
.rft-view-button{display:flex;align-items:center;background:transparent;border:0;border-left:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;text-decoration:none;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-view-button:hover,.rft-view-button:focus-visible{color:#CC5500;outline:none;}
.rft-view-button[data-active]{color:#050505;background:#C9A227;}
.rft-subbar-nav{position:absolute;left:50%;transform:translateX(-50%);height:100%;display:flex;align-items:center;gap:4px;}
.rft-subbar-step{width:26px;height:100%;background:transparent;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;color:rgba(255,255,255,0.55);transition:color 200ms ease-in-out;}
.rft-subbar-step svg{width:14px;height:14px;}
.rft-subbar-step:disabled{opacity:0.25;cursor:default;}
.rft-subbar-step:hover:not(:disabled),.rft-subbar-step:focus-visible:not(:disabled){color:#C9A227;outline:none;}
.rft-subbar-count{display:flex;align-items:center;gap:6px;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;letter-spacing:0.16em;color:rgba(255,255,255,0.5);user-select:none;min-width:64px;justify-content:center;}
.rft-subbar-count-now{color:#C9A227;}
.rft-console-trigger{display:flex;align-items:center;gap:10px;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;transition:color 200ms ease-in-out;}
.rft-console-trigger:hover,.rft-console-trigger:focus-visible{color:#C9A227;outline:none;}
.rft-console-hamburger{font-size:13px;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-view-button{padding:0 10px;font-size:8px;}
  .rft-console-trigger span:last-child{display:none;}
  .rft-console-hamburger{font-size:15px;}
  .rft-subbar-count{min-width:56px;letter-spacing:0.12em;}
}
/* Below 480px a centered slide control runs into the view buttons, so the three
   groups divide the row instead of overlapping. */
@media (max-width:479px){
  .rft-subbar-nav{position:static;transform:none;gap:0;}
  .rft-subbar-step{width:22px;}
  .rft-subbar-count{min-width:44px;font-size:9px;letter-spacing:0.06em;}
  .rft-view-button{padding:0 7px;font-size:7px;}
}
`
