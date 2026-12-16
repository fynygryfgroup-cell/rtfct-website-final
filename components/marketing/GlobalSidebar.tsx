"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  Shield,
  Layers,
  BarChart3,
  Building2,
  Zap,
  Users,
  HelpCircle,
  Map,
  Menu,
  X,
} from "lucide-react"

interface SidebarLink {
  label: string
  href: string
  icon: React.ReactNode
}

const sidebarLinks: SidebarLink[] = [
  { label: "Records", href: "/product", icon: <Layers size={18} strokeWidth={1.5} /> },
  { label: "Clearance", href: "/clearance", icon: <Zap size={18} strokeWidth={1.5} /> },
  { label: "Roadmap", href: "/roadmap", icon: <Map size={18} strokeWidth={1.5} /> },
  { label: "Vanguard", href: "/vanguard", icon: <Users size={18} strokeWidth={1.5} /> },
  { label: "Pricing", href: "/plans", icon: <BarChart3 size={18} strokeWidth={1.5} /> },
  { label: "Verticals", href: "/verticals", icon: <Building2 size={18} strokeWidth={1.5} /> },
  { label: "Why EXFCT", href: "/why-exfct", icon: <HelpCircle size={18} strokeWidth={1.5} /> },
  { label: "Coverage", href: "/coverage", icon: <Shield size={18} strokeWidth={1.5} /> },
]

interface GlobalSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function GlobalSidebar({ collapsed, onToggle }: GlobalSidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navContent = (
    <nav className="flex-1 px-4">
      <ul className="space-y-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 transition-colors duration-200 ${
                  isActive
                    ? "text-prague-gold bg-prague-slate/20"
                    : "text-prague-bone/60 hover:text-prague-gold hover:bg-prague-slate/10"
                }`}
              >
                <span className="flex-shrink-0">{link.icon}</span>
                <span className="font-montserrat text-[12px] font-light tracking-[0.06em] uppercase">
                  {link.label}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )

  return (
    <>
      {/* Desktop Left Frame — fixed 240px */}
      <aside className="hidden md:flex flex-col fixed top-top-frame left-0 bottom-bottom-frame w-left-frame z-40 bg-prague-slate/20 border-r border-prague-slate/30">
        <div className="flex flex-col h-full pt-6">
          {navContent}
          <div className="mx-4 mb-4 h-[1px] bg-prague-slate/25" />
        </div>
      </aside>

      {/* Mobile: hamburger trigger in top-frame area */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-[28px] right-4 z-[60] text-prague-bone/70 hover:text-prague-gold transition-colors"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile: slide-out overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-[55]">
          <div className="absolute inset-0 bg-prague-obsidian/80" onClick={() => setMobileOpen(false)} />
          <aside className="absolute top-top-frame left-0 bottom-0 w-left-frame bg-prague-slate/95 border-r border-prague-slate/30 overflow-y-auto">
            <div className="flex flex-col h-full pt-6">
              {navContent}
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
