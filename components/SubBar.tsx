"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FRAME, GOLD, HAIRLINE, VOID, WHITE } from "@/lib/frame";
import { SevenStageMenuBar } from "@/components/SevenStageMenuBar";
import { useHomeView } from "@/components/HomeViewContext";
import { LEGAL_FOOTER_COLUMNS, PRIMARY_GROUPS } from "@/components/SystemConsole";

/** Slides in the deck. */
export const DECK_SLIDES = 11;

interface SubBarProps {
  onConsoleOpen: () => void;
}

function isFunnelPath(pathname: string): boolean {
  return (
    pathname === "/plans" ||
    pathname === "/plans/capabilities" ||
    pathname.startsWith("/plans/capabilities/")
  );
}

export default function SubBar({ onConsoleOpen }: SubBarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { view, setView } = useHomeView();
  const [megaOpen, setMegaOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === "/";
  const isFunnel = isFunnelPath(pathname);

  const activeSiteSection = isHome
    ? view === "executive"
      ? "executive"
      : "deck"
    : pathname.startsWith("/plans")
    ? "plans"
    : null;

  useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [megaOpen]);

  const handleDeckClick = () => {
    setView("deck");
    if (!isHome) router.push("/");
  };

  const handleExecutiveClick = () => {
    setView("executive");
    if (!isHome) router.push("/");
  };

  const activeFunnelStage =
    pathname === "/plans/capabilities" || pathname.startsWith("/plans/capabilities/")
      ? "options"
      : "plans";

  return (
    <div className="exfct-subbar-wrap" ref={menuWrapRef}>
      <nav className="exfct-subbar" aria-label="EXFCT navigation">
        {/* Left zone: MENU + (6 funnel stages on /plans and /plans/capabilities) */}
        <div className="exfct-subbar-left">
          <button
            type="button"
            onClick={() => (isFunnel ? setMegaOpen((o) => !o) : onConsoleOpen())}
            aria-expanded={isFunnel ? megaOpen : undefined}
            aria-haspopup={isFunnel ? "true" : "dialog"}
            className={`exfct-menu-btn${megaOpen ? " exfct-menu-btn-active" : ""}`}
            aria-label="Open menu"
          >
            MENU
          </button>

          {isFunnel && (
            <SevenStageMenuBar
              mode="site"
              hairlineColor={HAIRLINE}
              activeStage={activeFunnelStage}
            />
          )}
        </div>

        {/* Right zone: DECK | EXECUTIVE | PLANS — flush right */}
        <div className="exfct-subbar-right">
          <button
            type="button"
            onClick={handleDeckClick}
            className={`exfct-site-section${activeSiteSection === "deck" ? " exfct-site-section-active" : ""}`}
            aria-current={activeSiteSection === "deck" ? "page" : undefined}
          >
            DECK
          </button>
          <button
            type="button"
            onClick={handleExecutiveClick}
            className={`exfct-site-section${activeSiteSection === "executive" ? " exfct-site-section-active" : ""}`}
            aria-current={activeSiteSection === "executive" ? "page" : undefined}
          >
            EXECUTIVE
          </button>
          <Link
            href="/plans"
            className={`exfct-site-section${activeSiteSection === "plans" ? " exfct-site-section-active" : ""}`}
            aria-current={activeSiteSection === "plans" ? "page" : undefined}
          >
            PLANS
          </Link>
        </div>
      </nav>

      {/* Funnel mega-menu dropdown anchored flush left below the sub-bar */}
      {isFunnel && megaOpen && (
        <div className="exfct-mega-panel" role="menu" aria-label="EXFCT site directory">
          <div className="exfct-mega-grid">
            {PRIMARY_GROUPS.map((group) => (
              <div key={group.label} className="exfct-mega-col">
                <p className="exfct-mega-head">{group.label}</p>
                <ul className="exfct-mega-list">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="exfct-mega-link"
                        onClick={() => setMegaOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="exfct-mega-footer">
            {LEGAL_FOOTER_COLUMNS.map((col) => (
              <div key={col.label} className="exfct-mega-foot-col">
                <p className="exfct-mega-head">{col.label}</p>
                <div className="exfct-mega-foot-links">
                  {col.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="exfct-mega-link"
                      onClick={() => setMegaOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  );
}

const TYPE = `font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;text-transform:uppercase;`;

const SUBBAR_CSS = `
.exfct-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE};background:${VOID};}
.exfct-subbar-left{display:flex;flex:1 1 auto;min-width:0;align-items:stretch;overflow:hidden;}
.exfct-subbar-right{display:flex;flex:0 0 auto;align-items:stretch;}

.exfct-menu-btn{display:flex;flex:0 0 auto;align-items:center;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;${TYPE}font-size:9px;letter-spacing:0.12em;color:${WHITE};padding:0 16px;text-decoration:none;white-space:nowrap;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.exfct-menu-btn:hover,.exfct-menu-btn:focus-visible{color:${GOLD};background:rgba(201,162,39,0.12);outline:none;}
.exfct-menu-btn-active,.exfct-menu-btn-active:hover,.exfct-menu-btn-active:focus-visible{color:${WHITE};background:${GOLD};}

.exfct-funnel-stages{display:flex;flex:1 1 auto;min-width:0;align-items:stretch;overflow-x:auto;scrollbar-width:none;}
.exfct-funnel-stage{flex:0 0 auto;display:flex;align-items:center;justify-content:center;border-right:1px solid ${HAIRLINE};${TYPE}font-size:9px;letter-spacing:0.14em;color:${WHITE};padding:0 14px;text-decoration:none;white-space:nowrap;background:transparent;transition:color 150ms ease;}
.exfct-funnel-stage:hover,.exfct-funnel-stage:focus-visible{color:${GOLD};outline:none;}
.exfct-funnel-stage-active{color:${GOLD};background:transparent;}

.exfct-site-section{display:flex;flex:0 0 auto;align-items:center;background:transparent;border:0;border-left:1px solid ${HAIRLINE};cursor:pointer;${TYPE}font-size:9px;letter-spacing:0.12em;color:${WHITE};padding:0 16px;text-decoration:none;white-space:nowrap;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.exfct-site-section:hover,.exfct-site-section:focus-visible{color:${GOLD};background:rgba(201,162,39,0.12);outline:none;}
.exfct-site-section-active,.exfct-site-section-active:hover,.exfct-site-section-active:focus-visible{color:${WHITE};background:${GOLD};}

.exfct-mega-panel{position:fixed;top:${FRAME.top + FRAME.subBar}px;left:0;right:0;z-index:118;background:${VOID};border-bottom:1px solid ${HAIRLINE};padding:24px 28px;max-height:calc(100vh - ${FRAME.top + FRAME.subBar + FRAME.bottom}px);overflow-y:auto;box-shadow:0 16px 40px rgba(0,0,0,0.85);}
.exfct-mega-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px;}
.exfct-mega-col{min-width:0;}
.exfct-mega-head{margin:0 0 10px;${TYPE}font-size:9px;letter-spacing:0.18em;color:${GOLD};}
.exfct-mega-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;}
.exfct-mega-link{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:300;font-size:11px;letter-spacing:0.04em;color:#F0F0F0;text-decoration:none;transition:color 150ms ease;}
.exfct-mega-link:hover,.exfct-mega-link:focus-visible{color:${GOLD};outline:none;}
.exfct-mega-footer{margin-top:20px;padding-top:16px;border-top:1px solid ${HAIRLINE};display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;}
.exfct-mega-foot-links{display:flex;flex-wrap:wrap;gap:8px 18px;}

@media (min-width:${FRAME.desktopMin}px){
  .exfct-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
  .exfct-mega-panel{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .exfct-site-section,.exfct-menu-btn,.exfct-funnel-stage{padding:0 10px;font-size:8px;}
  .exfct-mega-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .exfct-mega-footer{grid-template-columns:1fr;}
}
`;
