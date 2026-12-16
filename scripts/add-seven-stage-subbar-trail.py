from pathlib import Path
import os
import re

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

subbar_path = ROOT / "components" / "SubBar.tsx"
src = subbar_path.read_text()

# Remove any prior inline /plans or /plans/capabilities step indicator blocks
src = re.sub(
    r"\s*\{pathname === '/plans' && \([\s\S]*?\)\}",
    "",
    src,
)
src = re.sub(
    r"\s*\{pathname === '/plans/capabilities' && \([\s\S]*?\)\}",
    "",
    src,
)

trail_jsx = """          {(pathname === '/plans' || pathname === '/plans/capabilities') && (
            <nav
              aria-label="Funnel stages"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '100%',
                marginLeft: '16px',
                gap: '8px',
                fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
                fontSize: '9px',
                fontWeight: 400,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
              className="hidden md:inline-flex"
            >
              {[
                { key: 'foundation', label: 'FOUNDATION', href: '/plans' },
                { key: 'capabilities', label: 'CAPABILITIES', href: '/plans/capabilities' },
                { key: 'confirm', label: 'CONFIRM', href: '/commit?stage=confirm' },
                { key: 'msa', label: 'MSA', href: '/commit?stage=msa' },
                { key: 'sign', label: 'SIGN', href: '/commit?stage=sign' },
                { key: 'pay', label: 'PAY', href: '/commit?stage=pay' },
                { key: 'access', label: 'ACCESS', href: '/commit?stage=access' },
              ].map((st, idx) => {
                const isActive =
                  (pathname === '/plans' && st.key === 'foundation') ||
                  (pathname === '/plans/capabilities' && st.key === 'capabilities');
                const querySuffix =
                  typeof window !== 'undefined' && window.location.search
                    ? window.location.search.replace(/^\?/, st.href.includes('?') ? '&' : '?')
                    : '';
                return (
                  <React.Fragment key={st.key}>
                    {idx > 0 && <span style={{ color: 'rgba(255,255,255,0.25)' }}>|</span>}
                    <a
                      href={`${st.href}${querySuffix}`}
                      style={{
                        color: isActive ? '#C9A227' : 'rgba(255,255,255,0.55)',
                        textDecoration: 'none',
                      }}
                    >
                      {st.label}
                    </a>
                  </React.Fragment>
                );
              })}
            </nav>
          )}"""

# Insert right after the closing tag of the MENU button inside SubBar.tsx
menu_btn_end = re.search(r"</button>\s*</div>", src)
if menu_btn_end:
    idx = menu_btn_end.start()
    src = src[:idx] + "\n" + trail_jsx + "\n          " + src[idx:]
    subbar_path.write_text(src)
    print("[OK] Added FOUNDATION | CAPABILITIES | CONFIRM | MSA | SIGN | PAY | ACCESS inline next to MENU in components/SubBar.tsx")
else:
    raise RuntimeError("Could not locate MENU </button> in components/SubBar.tsx")