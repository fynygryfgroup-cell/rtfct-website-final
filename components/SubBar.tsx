'use client';

import { SevenStageMenuBar } from "@/components/SevenStageMenuBar";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FRAME } from '@/lib/frame';
import { useHomeView } from './HomeViewContext';

interface SubBarProps {
  onConsoleOpen: () => void;
}

function isFunnelPath(pathname: string): boolean {
  const funnelPaths = ["/plans", "/plans/capabilities"];
  return funnelPaths.some(path => pathname === path || pathname.startsWith(`${path}/`));
}

const GOLD_COLOR = "#C9A227";
const VOID_COLOR = "#050505";
const WHITE_COLOR = "#FFFFFF";
const HAIRLINE_COLOR = "#1A1A1A";

export default function SubBar({ onConsoleOpen }: SubBarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { view, setView } = useHomeView();

  const isHome = pathname === '/';
  const isFunnel = isFunnelPath(pathname);
  const isPortal = pathname === '/portal' || pathname.startsWith('/portal/');

  const activeSiteSection =
    isHome && view === 'executive'
      ? 'executive'
      : isHome && view === 'deck'
      ? 'deck'
      : pathname.startsWith('/plans')
      ? 'plans'
      : null;

  const handleSiteMode = (target: 'executive' | 'deck') => {
    setView(target);
    if (!isHome) {
      router.push('/');
    }
  };

  return (
    <div className="exfct-subbar-wrap">
      <nav className="exfct-subbar" aria-label="EXFCT navigation">
        {/* Left zone: MENU + PORTAL + (Funnel stages in State B) */}
        <div className="exfct-subbar-left">
          <button
            type="button"
            onClick={onConsoleOpen}
            className="exfct-menu-btn"
            aria-label="Open menu"
          >
            MENU
          </button>

          <a
            href="https://portal.exfct.com"
            className={`exfct-portal-btn ${isPortal ? 'exfct-pill-active' : ''}`}
          >
            PORTAL
          </a>

          {isFunnel && (
            <SevenStageMenuBar
              mode="site"
              hairlineColor={HAIRLINE_COLOR}
              activeStage={pathname.startsWith('/plans/capabilities') ? 'capabilities' : 'foundation'}
            />
          )}
        </div>

        {/* Right zone: WWW + EXECUTIVE | DECK | PLANS */}
        <div className="exfct-subbar-right">
          <span className="exfct-www-tag" aria-label="Website navigation">WWW</span>

          <button
            type="button"
            onClick={() => handleSiteMode('executive')}
            className={`exfct-site-section ${activeSiteSection === 'executive' ? 'exfct-pill-active' : ''}`}
            aria-current={activeSiteSection === 'executive' ? "page" : undefined}
          >
            EXECUTIVE
          </button>

          <button
            type="button"
            onClick={() => handleSiteMode('deck')}
            className={`exfct-site-section ${activeSiteSection === 'deck' ? 'exfct-pill-active' : ''}`}
            aria-current={activeSiteSection === 'deck' ? "page" : undefined}
          >
            DECK
          </button>

          <Link
            href="/plans"
            className={`exfct-site-section ${activeSiteSection === 'plans' ? 'exfct-pill-active' : ''}`}
            aria-current={activeSiteSection === 'plans' ? "page" : undefined}
          >
            PLANS
          </Link>
        </div>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  );
}

const TYPE = `font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;text-transform:uppercase;`;

const SUBBAR_CSS = `
.exfct-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE_COLOR};background:${VOID_COLOR};}
.exfct-subbar-left{display:flex;flex:1 1 auto;min-width:0;align-items:stretch;overflow:hidden;}
.exfct-subbar-right{display:flex;flex:0 0 auto;align-items:stretch;}

.exfct-menu-btn,.exfct-portal-btn{display:flex;flex:0 0 auto;align-items:center;background:transparent;border:0;border-right:1px solid ${HAIRLINE_COLOR};cursor:pointer;${TYPE}font-size:9px;letter-spacing:0.12em;color:${WHITE_COLOR};padding:0 16px;text-decoration:none;white-space:nowrap;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.exfct-menu-btn:hover,.exfct-menu-btn:focus-visible,.exfct-portal-btn:hover,.exfct-portal-btn:focus-visible{color:${GOLD_COLOR};background:rgba(201,162,39,0.12);outline:none;}

.exfct-www-tag{display:flex;flex:0 0 auto;align-items:center;border-left:1px solid ${HAIRLINE_COLOR};${TYPE}font-size:9px;letter-spacing:0.14em;color:rgba(255,255,255,0.45);padding:0 12px;white-space:nowrap;user-select:none;}

.exfct-site-section{display:flex;flex:0 0 auto;align-items:center;background:transparent;border:0;border-left:1px solid ${HAIRLINE_COLOR};cursor:pointer;${TYPE}font-size:9px;letter-spacing:0.12em;color:${WHITE_COLOR};padding:0 16px;text-decoration:none;white-space:nowrap;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.exfct-site-section:hover,.exfct-site-section:focus-visible{color:${GOLD_COLOR};background:rgba(201,162,39,0.12);outline:none;}

.exfct-pill-active,.exfct-pill-active:hover,.exfct-pill-active:focus-visible{color:${WHITE_COLOR};background:${GOLD_COLOR};}

@media (min-width:${FRAME.desktopMin}px){
  .exfct-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .exfct-site-section,.exfct-menu-btn,.exfct-portal-btn{padding:0 10px;font-size:8px;}
  .exfct-www-tag{padding:0 8px;font-size:8px;}
}
`;
