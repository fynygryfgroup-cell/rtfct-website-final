from pathlib import Path
import os
import re

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# 1. Update components/SubBar.tsx: evenly spaced, full-height bright buttons matching MENU & PLANS, pushing stages 3-7 to connect.exfct.com
subbar_path = ROOT / "components" / "SubBar.tsx"
src = subbar_path.read_text()

old_nav_pattern = re.compile(
    r"\{\(pathname === '/plans' \|\| pathname === '/plans/capabilities'\) && \(\s*<nav[\s\S]*?</nav>\s*\)\}"
)

new_nav = """{(pathname === '/plans' || pathname === '/plans/capabilities') && (
            <nav
              aria-label="Funnel stages"
              style={{
                display: 'flex',
                flex: 1,
                alignItems: 'stretch',
                height: '100%',
              }}
              className="hidden md:flex"
            >
              {[
                { key: 'foundation', label: 'FOUNDATION', href: '/plans', external: false },
                { key: 'capabilities', label: 'CAPABILITIES', href: '/plans/capabilities', external: false },
                { key: 'confirm', label: 'CONFIRM', href: 'https://connect.exfct.com?stage=confirm', external: true },
                { key: 'msa', label: 'MSA', href: 'https://connect.exfct.com?stage=msa', external: true },
                { key: 'sign', label: 'SIGN', href: 'https://connect.exfct.com?stage=sign', external: true },
                { key: 'pay', label: 'PAY', href: 'https://connect.exfct.com?stage=pay', external: true },
                { key: 'access', label: 'ACCESS', href: 'https://connect.exfct.com?stage=access', external: true },
              ].map((st) => {
                const isActive =
                  (pathname === '/plans' && st.key === 'foundation') ||
                  (pathname === '/plans/capabilities' && st.key === 'capabilities');
                const querySuffix =
                  typeof window !== 'undefined' && window.location.search
                    ? window.location.search.replace(/^\\?/, st.href.includes('?') ? '&' : '?')
                    : '';
                return (
                  <a
                    key={st.key}
                    href={`${st.href}${querySuffix}`}
                    style={{
                      flex: 1,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '100%',
                      padding: '0 10px',
                      borderRight: `1px solid ${HAIRLINE}`,
                      fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
                      fontSize: '10px',
                      fontWeight: isActive ? 500 : 400,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                      backgroundColor: isActive ? 'rgba(201, 162, 39, 0.14)' : 'transparent',
                      color: isActive ? '#C9A227' : '#FFFFFF',
                      transition: 'background-color 150ms ease, color 150ms ease',
                    }}
                    className="hover:bg-white/[0.06] hover:text-[#C9A227]"
                  >
                    {st.label}
                  </a>
                );
              })}
            </nav>
          )}"""

assert old_nav_pattern.search(src), "Could not find existing funnel <nav> block in components/SubBar.tsx"
src = old_nav_pattern.sub(new_nav, src, count=1)
subbar_path.write_text(src)
print("[OK] Styled 7-stage funnel as evenly spaced full-height bright buttons in components/SubBar.tsx pushing to connect.exfct.com")

# 2. Update app/plans/capabilities/page.tsx primary CTA to push directly into connect.exfct.com
cap_path = ROOT / "app" / "plans" / "capabilities" / "page.tsx"
if cap_path.exists():
    cap_src = cap_path.read_text()
    if "router.push(`/commit?${params.toString()}`);" in cap_src:
        cap_src = cap_src.replace(
            "router.push(`/commit?${params.toString()}`);",
            "window.location.href = `https://connect.exfct.com?${params.toString()}`;",
        )
        cap_path.write_text(cap_src)
        print("[OK] Updated Capabilities CTA in app/plans/capabilities/page.tsx to push into https://connect.exfct.com")