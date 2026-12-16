"use client"
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

type ConsoleLink = { label: string; href: string }
type ConsoleColumn = { label: string; links: ConsoleLink[] }

export const PRIMARY_GROUPS: ConsoleColumn[] = [
  {
    label: 'PLATFORM',
    links: [
      { label: 'Suite Overview', href: '/product' },
      { label: 'VLT Ledger', href: '/product/vlt' },
      { label: 'Record Capture', href: '/product/record' },
      { label: 'Clearance Gateway', href: '/product/clearance' },
      { label: 'Tribunal Guard', href: '/product/tribunal' },
    ],
  },
  {
    label: 'VERTICALS',
    links: [
      { label: 'All Verticals', href: '/verticals' },
      { label: 'Healthcare', href: '/verticals/healthcare' },
      { label: 'Finance', href: '/verticals/finance' },
      { label: 'Legal', href: '/verticals/legal' },
      { label: 'Government', href: '/verticals/government' },
      { label: 'Human Resources', href: '/verticals/human-resources' },
    ],
  },
  {
    label: 'HOW TO',
    links: [
      { label: 'Deployment Architecture', href: '/how-to/architecture' },
      { label: 'Interactive Quickstart', href: '/how-to/quickstart' },
      { label: 'Client Portal', href: '/portal' },
    ],
  },
  {
    label: 'ENFORCEMENT',
    links: [
      { label: 'Enforcement Calendar', href: '/roadmap' },
      { label: 'US Coverage', href: '/coverage/us' },
      { label: 'EU & UK Coverage', href: '/coverage/eu' },
      { label: 'Regulatory Feed', href: '/regulatory-feed' },
    ],
  },
  {
    label: 'INTELLIGENCE',
    links: [
      { label: 'White Papers & Briefings', href: '/resources/whitepapers' },
      { label: 'Enforcement Docket', href: '/resources/docket' },
      { label: 'Engineering & Analysis', href: '/resources/blog' },
    ],
  },
  {
    label: 'COMMERCIAL',
    links: [
      { label: 'Exposure Calculator', href: '/exposure' },
      { label: 'Licensing & Plans', href: '/plans' },
      { label: "Founder's Pass", href: '/founders-pass' },
    ],
  },
]

export const LEGAL_FOOTER_COLUMNS: ConsoleColumn[] = [
  {
    label: 'LEGAL & AGREEMENTS',
    links: [
      { label: 'Website Terms of Use', href: '/legal/terms' },
      { label: 'Privacy & Cookie Notice', href: '/legal/privacy' },
      { label: 'Acceptable Use Policy', href: '/legal/aup' },
      { label: 'Master Services Agreement', href: '/legal/msa' },
      { label: 'Service Level Addendum', href: '/legal/sla' },
      { label: 'Partner Agreement', href: '/legal/partner-agreement' },
    ],
  },
  {
    label: 'SECURITY & TRUST',
    links: [
      { label: 'Security & Cryptographic Architecture', href: '/trust/security' },
      { label: 'Data Processing Addendum', href: '/legal/dpa' },
      { label: 'Subprocessors', href: '/trust/subprocessors' },
    ],
  },
]

export const RAIL_SECTIONS: ConsoleColumn[] = [
  {
    label: 'EXPRESS',
    links: [
      { label: 'Exposure Calculator', href: '/exposure' },
      { label: 'Interactive Quickstart', href: '/how-to/quickstart' },
      { label: 'Client Portal', href: '/portal' },
    ],
  },
  {
    label: 'DIRECT',
    links: [
      { label: 'Licensing & Plans', href: '/plans' },
      { label: 'Interactive Quickstart', href: '/how-to/quickstart' },
      { label: "Founder's Pass", href: '/founders-pass' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'ORGANIZATION & TRUST',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Master Services Agreement', href: '/legal/msa' },
      { label: 'Security & Trust', href: '/trust/security' },
    ],
  },
]

export default function SystemConsole({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const onDown = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) onClose()
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [onClose])

  return (
    <div className="rft-console-scrim">
      <div ref={panelRef} className="rft-console" style={{ background: '#050505' }}>
        <div className="rft-console-head">
          <span className="rft-console-title">SYSTEM CONSOLE</span>
          <button type="button" aria-label="Close console" onClick={onClose} className="rft-console-close">
            Close ✕
          </button>
        </div>

        <div className="rft-console-scroll">
          <div className="rft-console-layout">
            <div className="rft-console-main">
              <nav className="rft-console-body" aria-label="Primary navigation">
                {PRIMARY_GROUPS.map((column) => (
                  <div key={column.label} className="rft-console-section">
                    <span className="rft-console-section-label">{column.label}</span>
                    <ul className="rft-console-list">
                      {column.links.map((link) => (
                        <li key={link.href + link.label}>
                          <Link href={link.href} className="rft-console-link" onClick={onClose}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>

              <nav className="rft-console-legal" aria-label="Legal and trust">
                {LEGAL_FOOTER_COLUMNS.map((column) => (
                  <div key={column.label} className="rft-console-section">
                    <span className="rft-console-section-label">{column.label}</span>
                    <ul className="rft-console-list">
                      {column.links.map((link) => (
                        <li key={link.href + link.label}>
                          <Link href={link.href} className="rft-console-link rft-console-link-muted" onClick={onClose}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>

            <aside className="rft-console-rail" aria-label="Express and direct actions">
              {RAIL_SECTIONS.map((section) => (
                <div key={section.label} className="rft-console-rail-section">
                  <span className="rft-console-section-label">{section.label}</span>
                  <ul className="rft-console-list">
                    {section.links.map((link) => (
                      <li key={section.label + link.href + link.label}>
                        <Link href={link.href} className="rft-console-link" onClick={onClose}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </aside>
          </div>
        </div>

        <div className="rft-console-foot">
          <p className="rft-console-entity">
          </p>
          <p className="rft-console-copy">
            © 2026 CIVITAS GROUP LLC d/b/a EXFCT. Licensed from FYNYGRYF GROUP LLC. All Rights Reserved.
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: CONSOLE_CSS }} />
    </div>
  )
}

const CONSOLE_CSS = `
.rft-console-scrim{position:fixed;inset:0;z-index:140;background:rgba(0,0,0,0.7);}
.rft-console{position:fixed;top:${FRAME.top + FRAME.subBar}px;left:0;bottom:${FRAME.bottom + FRAME.subBar}px;width:min(1120px,100vw);border-right:1px solid ${HAIRLINE};border-bottom:1px solid ${HAIRLINE};display:flex;flex-direction:column;overflow:hidden;border-radius:0;}
.rft-console-head{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:1px solid ${HAIRLINE};}
.rft-console-title{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;}
.rft-console-close{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;transition:color 200ms ease-in-out;}
.rft-console-close:hover,.rft-console-close:focus-visible{color:#C9A227;outline:none;}
.rft-console-scroll{flex:1 1 auto;overflow-y:auto;scrollbar-width:none;-ms-overflow-style:none;}
.rft-console-scroll::-webkit-scrollbar{width:0;height:0;}
.rft-console-layout{display:grid;grid-template-columns:minmax(0,1fr) 260px;min-height:100%;}
.rft-console-main{display:flex;flex-direction:column;}
.rft-console-body{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 32px;align-content:flex-start;padding:24px;}
.rft-console-legal{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 32px;padding:20px 24px 24px;border-top:1px solid ${HAIRLINE};}
.rft-console-rail{border-left:1px solid ${HAIRLINE};padding:24px;display:flex;flex-direction:column;gap:24px;}
.rft-console-rail-section{min-width:0;}
.rft-console-section{min-width:0;}
.rft-console-section-label{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;margin-bottom:8px;}
.rft-console-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;}
.rft-console-list li{margin:0;}
.rft-console-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;text-decoration:none;padding:6px 0;transition:color 200ms ease-in-out;}
.rft-console-link-muted{color:#F0F0F0;font-size:10px;}
.rft-console-link:hover,.rft-console-link:focus-visible{color:#CC5500;outline:none;}
.rft-console-foot{flex:0 0 auto;border-top:1px solid ${HAIRLINE};padding:12px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 24px;}
.rft-console-entity,.rft-console-copy{margin:0;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.08em;color:rgba(255,255,255,0.55);}
.rft-console-entity{text-transform:uppercase;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-console{left:${FRAME.left}px;width:min(1120px,calc(100vw - ${FRAME.left + FRAME.right}px));}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-console{bottom:${FRAME.bottomMobile + FRAME.subBar}px;}
  .rft-console-layout{grid-template-columns:minmax(0,1fr);}
  .rft-console-body{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 24px;}
  .rft-console-rail{border-left:0;border-top:1px solid ${HAIRLINE};display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 24px;}
}
@media (max-width:479px){
  .rft-console-body,.rft-console-legal,.rft-console-rail{grid-template-columns:minmax(0,1fr);}
}
`
