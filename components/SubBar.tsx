'use client';

import { SevenStageMenuBar } from "@/components/SevenStageMenuBar";
import Link from 'next/link';
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'

/**
 * EXFCT Unified SubBar Component
 * 
 * Implements the shared sub-menu bar across all three EXFCT sites with identical geometry,
 * colors, and behavior per spec Section 1.
 * 
 * STATE A (Site Mode): Every page EXCEPT Foundation and Capabilities
 *   [MENU] .......................... [DECK] [EXECUTIVE] [PLANS]
 *   MENU flush left. Site trio flush right, same order, always visible.
 * 
 * STATE B (Funnel Mode): Foundation, Capabilities, and ALL connect pages
 *   [MENU] [FOUNDATION] [CAPABILITIES] [CONFIRM] [MSA] [SIGN] [PAY] [ACCESS] [DECK] [EXECUTIVE] [PLANS]
 *   MENU flush left. Funnel stages render immediately after MENU in the left zone.
 *   Site trio flush right, still visible, same order.
 * 
 * Active State Grammar (SPLIT - do not unify):
 *   a) FUNNEL STAGES: active stage is a WORD HIGHLIGHT IN GOLD - text turns Gold #C9A227.
 *      No pill, no background, no box, no underline.
 *   b) MENU AND SITE SECTIONS: active state is a PILL/BUTTON STATE CHANGE TO GOLD -
 *      pill fills Gold #C9A227 AND THE TYPE STAYS WHITE #FFFFFF.
 */

interface SubBarProps {
  onConsoleOpen: () => void
}

/** Determine if we're in funnel mode based on pathname. */
function isFunnelPath(pathname: string): boolean {
  const funnelPaths = [
    "/plans",
    "/plans/capabilities",
  ];
  return funnelPaths.some(path => pathname === path || pathname.startsWith(`${path}/`));
}

/** Get the active site section based on pathname. */
function getActiveSiteSection(pathname: string): string | null {
  if (pathname === "/") return "deck";
  if (pathname.startsWith("/plans")) return "plans";
  return null;
}

const SITE_SECTIONS = [
  { key: "deck", label: "DECK", href: "/" },
  { key: "executive", label: "EXECUTIVE", href: "/" },
  { key: "plans", label: "PLANS", href: "/plans" },
];

const GOLD_COLOR = "#C9A227";
const VOID_COLOR = "#050505";
const WHITE_COLOR = "#FFFFFF";
const HAIRLINE_COLOR = "#1A1A1A";

export default function SubBar({ onConsoleOpen }: SubBarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const isFunnel = isFunnelPath(pathname);
  const activeSiteSection = getActiveSiteSection(pathname);

  return (
    <div className="exfct-subbar-wrap">
      <nav className="exfct-subbar" aria-label="EXFCT navigation">
        {/* Left zone: MENU + (funnel stages in State B) */}
        <div className="exfct-subbar-left">
          {/* MENU button - flush left, pill style */}
          <button 
            type="button" 
            onClick={onConsoleOpen}
            className={`exfct-menu-btn ${activeSiteSection === null ? 'exfct-menu-btn-active' : ''}`}
            aria-label="Open menu"
          >
            MENU
          </button>

          {/* Funnel stages - only in State B */}
          {isFunnel && (
            <SevenStageMenuBar
              mode="site"
              hairlineColor={HAIRLINE_COLOR}
              activeStage={pathname === '/plans/capabilities' ? 'capabilities' : 'foundation'}
            />
          )}
        </div>

        {/* Right zone: DECK, EXECUTIVE, PLANS - flush right */}
        <div className="exfct-subbar-right">
          {SITE_SECTIONS.map((section) => {
            const isActive = section.key === activeSiteSection;
            return (
              <Link
                key={section.key}
                href={section.href}
                className={`exfct-site-section ${isActive ? 'exfct-site-section-active' : ''}`}
                aria-current={isActive ? "page" : undefined}
              >
                {section.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

const TYPE = `font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;text-transform:uppercase;`;

const SUBBAR_CSS = `
.exfct-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE_COLOR};background:${VOID_COLOR};}
.exfct-subbar-left,.exfct-subbar-right{display:flex;align-items:stretch;}

/* MENU button - pill style, gold when active */
.exfct-menu-btn{display:flex;align-items:center;background:transparent;border:0;border-right:1px solid ${HAIRLINE_COLOR};cursor:pointer;${TYPE}font-size:9px;letter-spacing:0.12em;color:${WHITE_COLOR};padding:0 16px;text-decoration:none;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.exfct-menu-btn:hover,.exfct-menu-btn:focus-visible{color:${GOLD_COLOR};background:rgba(201,162,39,0.12);outline:none;}
.exfct-menu-btn-active{color:${WHITE_COLOR};background:${GOLD_COLOR};}

/* Site sections - pill style, gold when active */
.exfct-site-section{display:flex;align-items:center;background:transparent;border:0;border-left:1px solid ${HAIRLINE_COLOR};cursor:pointer;${TYPE}font-size:9px;letter-spacing:0.12em;color:${WHITE_COLOR};padding:0 16px;text-decoration:none;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.exfct-site-section:hover,.exfct-site-section:focus-visible{color:${GOLD_COLOR};background:rgba(201,162,39,0.12);outline:none;}
.exfct-site-section-active{color:${WHITE_COLOR};background:${GOLD_COLOR};}

/* Funnel stages styling - handled by SevenStageMenuBar */
.exfct-subbar .cf-steps{display:flex;flex:1;align-items:stretch;margin:0;padding:0;list-style:none;overflow-x:auto;white-space:nowrap;scrollbar-width:none;}

@media (min-width:${FRAME.desktopMin}px){
  .exfct-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .exfct-site-section{padding:0 10px;font-size:8px;}
  .exfct-menu-btn{padding:0 10px;font-size:8px;}
}
`
