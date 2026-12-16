"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'
import SubBar from './SubBar'
import SubBarBottom from './SubBarBottom'
import SystemConsole from './SystemConsole'
import PageScrollArrows from './PageScrollArrows'
import { HomeViewProvider, useHomeView } from './HomeViewContext'
import { FRAME } from '@/lib/frame'

const CONTENT_TOP = FRAME.top + FRAME.subBar
const CONTENT_BOTTOM = FRAME.bottomMobile + FRAME.subBar
const CONTENT_BOTTOM_DESKTOP = FRAME.bottom + FRAME.subBar

/**
 * The left/right frame rails, hidden while the split-screen slider is showing
 * so it can run edge to edge. Every other surface — static pages and the home
 * Executive view — keeps them.
 */
function SideRails({ activePath, isHome }: { activePath: string; isHome: boolean }) {
  const { view } = useHomeView()
  if (isHome && view === 'deck') return null
  return (
    <>
      <SovereignNav activePath={activePath} />
      <AccessRail />
    </>
  )
}

import CtaReveal from '@/components/CtaReveal'
import SectionCurtain from '@/components/SectionCurtain'
import CardAlign from '@/components/CardAlign'

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [consoleOpen, setConsoleOpen] = useState(false)

  return (
    <HomeViewProvider>
      <div className="relative min-h-screen" style={{ background: '#050505' }}>
        <ChromeBars />
        <CtaReveal />
        <SectionCurtain />
      <CardAlign />

        <SideRails activePath={pathname} isHome={isHome} />
        <SubBar onConsoleOpen={() => setConsoleOpen(true)} />
        <SubBarBottom />
        {isHome ? null : <PageScrollArrows />}
        {consoleOpen && <SystemConsole onClose={() => setConsoleOpen(false)} />}

        {isHome ? (
          <div
            className="rft-frame-body"
            style={{ paddingTop: CONTENT_TOP, height: '100svh' }}
          >
            {children}
          </div>
        ) : (
          <div
            className="min-h-screen rft-frame-body"
            style={{ paddingTop: CONTENT_TOP }}
          >
            <div className="rft-content">{children}</div>
          </div>
        )}

        <style dangerouslySetInnerHTML={{ __html: FRAME_CSS }} />
      </div>
    </HomeViewProvider>
  )
}

const FRAME_CSS = `
.rft-frame-body{padding-bottom:${CONTENT_BOTTOM}px;}

/* The page scrollbar is replaced by the two edge arrows below, so the native
   bar is hidden everywhere. */
html{scrollbar-width:none;-ms-overflow-style:none;}
html::-webkit-scrollbar{width:0;height:0;}

.rft-page-step{position:fixed;right:14px;z-index:60;display:flex;align-items:center;justify-content:center;width:44px;height:30px;padding:0;background:rgba(5,5,5,0.55);border:1px solid rgba(255,255,255,0.35);color:#FFFFFF;cursor:pointer;backdrop-filter:blur(10px) saturate(140%);-webkit-backdrop-filter:blur(10px) saturate(140%);transition:color 260ms ease-in-out,border-color 260ms ease-in-out,box-shadow 260ms ease-in-out;}
.rft-page-step-up{top:${CONTENT_TOP + 12}px;}
.rft-page-step-down{bottom:${CONTENT_BOTTOM + 12}px;}
.rft-page-step:hover,.rft-page-step:focus-visible{color:#C9A227;border-color:#C9A227;box-shadow:0 0 18px rgba(201,162,39,0.45);outline:none;}
.rft-page-step svg{width:18px;height:18px;}
@media (prefers-reduced-motion:reduce){
  .rft-page-step{transition:none;}
}
@media (min-width:${FRAME.desktopMin}px){
  .rft-content{margin-left:${FRAME.left}px;margin-right:${FRAME.right}px;}
  .rft-frame-body{padding-bottom:${CONTENT_BOTTOM_DESKTOP}px;}
  .rft-page-step{right:${FRAME.right + 14}px;}
  .rft-page-step-down{bottom:${CONTENT_BOTTOM_DESKTOP + 12}px;}
}
`
