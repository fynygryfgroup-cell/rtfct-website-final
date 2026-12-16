"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

type ConsoleLink = { label: string; href: string }
type ConsoleColumn = { label: string; links: ConsoleLink[] }
type ConsoleArea = { title: string; columns: ConsoleColumn[] }

// Three primary buttons, as the console was originally architected. ABOUT
// carries the whole site in a 3-column / 2-row grid; the other two areas stay
// exactly where counsel expects to find them.
const AREAS: ConsoleArea[] = [
  {
    title: 'ABOUT',
    columns: [
      {
        label: 'JURISDICTIONS',
        links: [
          { label: 'All Jurisdictions', href: '/jurisdictions' },
          { label: 'United States', href: '/jurisdictions/united-states' },
          { label: 'European Union', href: '/jurisdictions/european-union' },
          { label: 'United Kingdom', href: '/jurisdictions/united-kingdom' },
          { label: 'Global Patchwork', href: '/jurisdictions/global-patchwork' },
          { label: 'Exposure Calculator', href: '/exposure' },
        ],
      },
      {
        label: 'PLATFORM',
        links: [
          { label: 'Vision', href: '/product' },
          { label: 'EXFCT', href: '/product/exfct' },
          { label: 'VLT', href: '/product/vlt' },
          { label: 'White Label', href: '/product/white-label' },
          { label: 'Architecture', href: '/architecture' },
          { label: 'Why EXFCT', href: '/why-exfct' },
          { label: 'Changelog', href: '/changelog' },
        ],
      },
      {
        label: 'ROADMAP',
        links: [
          { label: 'Product Roadmap', href: '/roadmap' },
          { label: 'Clearance US', href: '/product/clearance' },
          { label: 'Clearance EU', href: '/eu-coverage' },
          { label: 'Boundary Protocols', href: '/product/roadmap-2-boundary' },
          { label: 'Regulatory Feed', href: '/coverage' },
        ],
      },
      {
        label: 'RESOURCES',
        links: [
          { label: 'White Papers', href: '/resources/whitepapers' },
          { label: 'Industry', href: '/resources' },
          { label: 'Blog', href: '/resources/blog' },
          { label: 'Webinars', href: '/resources/webinars' },
          { label: 'Evidence Docket', href: '/evidence-docket' },
          { label: 'The Docket', href: '/docket' },
        ],
      },
      {
        label: 'HOW TO',
        links: [
          { label: 'Zero-Contact', href: '/zero-contact' },
          { label: 'Onboarding', href: '/how-to/onboarding' },
          { label: 'Portal', href: '/how-to/portal' },
          { label: 'Integration Path', href: '/how-to/integration-path' },
          { label: 'Civitas GaaS vs SaaS', href: '/how-to/civitas-gaas-vs-saas' },
          { label: 'Provisioning', href: '/how-to/provisioning' },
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
          { label: 'Human Resources', href: '/verticals/hr' },
        ],
      },
    ],
  },
  {
    title: 'LEGAL & GOVERNANCE',
    columns: [
      {
        label: 'LEGAL',
        links: [
          { label: 'Terms & Conditions', href: '/terms' },
          { label: 'Privacy', href: '/privacy' },
          { label: 'Cancellation Policy', href: '/cancellation' },
          { label: 'Acceptable Use', href: '/legal/acceptable-use' },
        ],
      },
      {
        label: 'AGREEMENTS',
        links: [
          { label: 'Master Services Agreement', href: '/legal/msa' },
          { label: 'Partner Agreement', href: '/legal/partner-agreement' },
          { label: 'Data Processing Addendum', href: '/legal/dpa' },
          { label: 'Licensing', href: '/licensing' },
          { label: 'Service Levels', href: '/legal/sla' },
        ],
      },
      {
        label: 'GOVERNANCE',
        links: [
          { label: 'Cryptographic Warranty', href: '/safe-harbor' },
          { label: 'Security & Trust', href: '/trust/security' },
          { label: 'Subprocessors', href: '/trust/subprocessors' },
          { label: 'How We Govern Our AI', href: '/governance/our-ai' },
        ],
      },
    ],
  },
  {
    title: 'EXPRESS',
    columns: [
      {
        label: 'DIRECT',
        links: [
          { label: 'Plans', href: '/plans' },
          { label: 'Start Onboarding', href: 'https://connect.exfct.com' },
          { label: 'Vanguard', href: '/vanguard' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
  },
]

export default function SystemConsole({ onClose }: { onClose: () => void }) {
  const [activeArea, setActiveArea] = useState(0)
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

  const active = AREAS[activeArea]

  return (
    <div className="rft-console-scrim">
      <div ref={panelRef} className="rft-console" style={{ background: '#050505' }}>
        <div className="rft-console-head">
          <span className="rft-console-title">SYSTEM CONSOLE</span>
          <button type="button" aria-label="Close console" onClick={onClose} className="rft-console-close">
            Close ✕
          </button>
        </div>

        <div className="rft-console-tabs" role="tablist" aria-label="System console areas">
          {AREAS.map((area, i) => (
            <button
              key={area.title}
              type="button"
              role="tab"
              aria-selected={i === activeArea}
              data-active={i === activeArea || undefined}
              onClick={() => setActiveArea(i)}
              className="rft-console-tab"
            >
              {area.title}
            </button>
          ))}
        </div>

        <div className="rft-console-body" role="tabpanel" aria-label={active.title}>
          {active.columns.map((column) => (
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
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: CONSOLE_CSS }} />
    </div>
  )
}

const CONSOLE_CSS = `
.rft-console-scrim{position:fixed;inset:0;z-index:140;background:rgba(0,0,0,0.7);}
/* Hangs off the left edge of the MENU button and drops from under the sub-bar,
   so the panel reads as part of the button rather than a floating slab. */
.rft-console{position:fixed;top:${FRAME.top + FRAME.subBar}px;left:0;bottom:${FRAME.bottom + FRAME.subBar}px;width:min(920px,100vw);border-right:1px solid ${HAIRLINE};border-bottom:1px solid ${HAIRLINE};display:flex;flex-direction:column;overflow:hidden;}
.rft-console-head{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:18px 24px;border-bottom:1px solid ${HAIRLINE};}
.rft-console-title{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;}
.rft-console-close{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;transition:color 200ms ease-in-out;}
.rft-console-close:hover,.rft-console-close:focus-visible{color:#C9A227;outline:none;}
.rft-console-tabs{flex:0 0 auto;display:flex;border-bottom:1px solid ${HAIRLINE};}
.rft-console-tab{flex:1 1 0;min-width:0;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;padding:14px 8px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-console-tab:last-child{border-right:0;}
.rft-console-tab:hover,.rft-console-tab:focus-visible{color:#CC5500;outline:none;}
.rft-console-tab[data-active]{color:#050505;background:#C9A227;}
/* Three columns, two rows for ABOUT. Narrower areas simply fill fewer cells. */
.rft-console-body{flex:1 1 auto;overflow-y:auto;scrollbar-width:none;-ms-overflow-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 40px;align-content:flex-start;padding:24px;}
.rft-console-body::-webkit-scrollbar{width:0;height:0;}
.rft-console-section{min-width:0;}
.rft-console-section-label{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;margin-bottom:8px;}
.rft-console-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;}
.rft-console-list li{margin:0;}
.rft-console-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;text-decoration:none;padding:8px 0;transition:color 200ms ease-in-out;}
.rft-console-link:hover,.rft-console-link:focus-visible{color:#CC5500;outline:none;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-console{left:${FRAME.left}px;width:min(920px,calc(100vw - ${FRAME.left + FRAME.right}px));}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-console{bottom:${FRAME.bottomMobile + FRAME.subBar}px;}
  .rft-console-body{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 24px;}
}
@media (max-width:479px){
  .rft-console-body{grid-template-columns:minmax(0,1fr);}
}
`
