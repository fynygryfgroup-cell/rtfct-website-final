from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# 1. Create canonical 7-stage funnel module at lib/funnel.ts
lib_dir = ROOT / "lib"
lib_dir.mkdir(parents=True, exist_ok=True)
funnel_path = lib_dir / "funnel.ts"

funnel_path.write_text("""export interface FunnelStage {
  step: number;
  slug: 'foundation' | 'capabilities' | 'confirm' | 'msa' | 'sign' | 'pay' | 'access';
  label: string;
  subbarText: string;
}

export const FUNNEL_STAGES: FunnelStage[] = [
  { step: 1, slug: 'foundation', label: 'FOUNDATION', subbarText: 'STAGE 01 OF 07 — FOUNDATION' },
  { step: 2, slug: 'capabilities', label: 'CAPABILITIES', subbarText: 'STAGE 02 OF 07 — CAPABILITIES' },
  { step: 3, slug: 'confirm', label: 'CONFIRM', subbarText: 'STAGE 03 OF 07 — CONFIRM' },
  { step: 4, slug: 'msa', label: 'MSA', subbarText: 'STAGE 04 OF 07 — MSA' },
  { step: 5, slug: 'sign', label: 'SIGN', subbarText: 'STAGE 05 OF 07 — SIGN' },
  { step: 6, slug: 'pay', label: 'PAY', subbarText: 'STAGE 06 OF 07 — PAY' },
  { step: 7, slug: 'access', label: 'ACCESS', subbarText: 'STAGE 07 OF 07 — ACCESS' },
];
""")
print("[OK] Created lib/funnel.ts with canonical 7 stages: Foundation, Capabilities, Confirm, MSA, Sign, Pay, Access")

# 2. Update components/SubBar.tsx to display STAGE 01 OF 07 and STAGE 02 OF 07 inline with MENU
subbar_path = ROOT / "components" / "SubBar.tsx"
subbar_src = subbar_path.read_text()

# Replace prior step indicator blocks cleanly
import re

subbar_src = re.sub(
    r"\{pathname === '/plans' && \([\s\S]*?\)\}",
    """{pathname === '/plans' && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '100%',
                marginLeft: '16px',
                fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
                fontSize: '9px',
                fontWeight: 400,
                letterSpacing: '0.18em',
                color: '#C9A227',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
              className="hidden sm:inline-flex"
            >
              STAGE 01 OF 07 — FOUNDATION
            </span>
          )}""",
    subbar_src,
)

subbar_src = re.sub(
    r"\{pathname === '/plans/capabilities' && \([\s\S]*?\)\}",
    """{pathname === '/plans/capabilities' && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '100%',
                marginLeft: '16px',
                fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
                fontSize: '9px',
                fontWeight: 400,
                letterSpacing: '0.18em',
                color: '#C9A227',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
              className="hidden sm:inline-flex"
            >
              STAGE 02 OF 07 — CAPABILITIES
            </span>
          )}""",
    subbar_src,
)

subbar_src = re.sub(
    r"\s*\{pathname === '/plans/programs' && \([\s\S]*?\)\}",
    "",
    subbar_src,
)

subbar_path.write_text(subbar_src)
print("[OK] Updated components/SubBar.tsx with STAGE 01 OF 07 — FOUNDATION and STAGE 02 OF 07 — CAPABILITIES")

# 3. Pass stage=confirm when advancing from Step 2 (Capabilities) to /commit
cap_path = ROOT / "app" / "plans" / "capabilities" / "page.tsx"
cap_src = cap_path.read_text()

if "params.set('stage', 'confirm');" not in cap_src and "router.push(`/commit?${params.toString()}`);" in cap_src:
    cap_src = cap_src.replace(
        "    router.push(`/commit?${params.toString()}`);",
        "    params.set('stage', 'confirm');\n    router.push(`/commit?${params.toString()}`);",
        1,
    )
    cap_path.write_text(cap_src)
    print("[OK] Updated app/plans/capabilities/page.tsx to advance into stage=confirm on /commit")