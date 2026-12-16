from pathlib import Path
import glob
import os
import re

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# 1. Fix the 1 remaining real legal residual in app/jurisdictions/united-states/page.tsx
us_jur = Path("app/jurisdictions/united-states/page.tsx")
utxt = us_jur.read_text()
old_us = "Your AI systems are already in the permanent record. Your compliance should be too."
new_us = "Submitted AI documentation enters the federal record. Your compliance architecture should be documented before regulators ask."
if old_us in utxt:
    us_jur.write_text(utxt.replace(old_us, new_us))
    print("[OK] app/jurisdictions/united-states/page.tsx: updated permanent record line")

# 2. Update the 19 blog posts + webinar from legacy 4-layer Gateway bullets to the 4 current EXFCT products
for md_path in sorted(glob.glob("content/blog/*.md") + ["content/webinars/health-ai-compliance-time-bomb.md"]):
    p = Path(md_path)
    if not p.exists():
        continue
    txt = p.read_text()
    orig = txt
    txt = re.sub(
        r"^- \*\*Gateway\*\*:.*$",
        "- **Tribunal**: Evaluates high-risk and contested outputs against your governance policies before release.",
        txt,
        flags=re.M,
    )
    txt = re.sub(
        r"^- Gateway:.*$",
        "- Tribunal: Evaluates high-risk and contested outputs against your governance policies before release.",
        txt,
        flags=re.M,
    )
    txt = txt.replace("And **Gateway** ties it all together", "And **Tribunal** evaluates contested outputs before release")
    if txt != orig:
        p.write_text(txt)
        print(f"[OK] {md_path}: mapped legacy Gateway bullet to Tribunal")

# 3. Map UI/product Gateway references to Clearance Gateway / EXFCT platform
UI_GATEWAY_MAP = [
    ("app/commit/page.tsx", "Gateway</span>", "Clearance Gateway</span>"),
    ("app/how-to/architecture/page.tsx", "Gateway,", "Clearance Gateway,"),
    ("app/how-to/integration-path/page.tsx", 'title="Gateway', 'title="Clearance Gateway'),
    ("app/how-to/integration-path/page.tsx", 'Gateway">', 'Clearance Gateway">'),
    ("app/plans/capabilities/page.tsx", "Gateway:", "Clearance Gateway:"),
    ("app/product/clearance/page.tsx", "Gateway'", "Clearance Gateway'"),
    ("app/product/clearance/page.tsx", "Gateway:</strong>", "Clearance Gateway:</strong>"),
    ("app/product/page.tsx", 'tagline="Gateway', 'tagline="Clearance Gateway'),
    ("components/PipelineInspector.tsx", 'Gateway"', 'Clearance Gateway"'),
    ("components/ProductHeroSlide.tsx", "Gateway", "Clearance Gateway"),
    ("components/ProductSections.tsx", "Gateway'", "Clearance Gateway'"),
    ("components/ProductSections.tsx", "Gateway", "Clearance Gateway"),
    ("components/ProductStackSwitcher.tsx", "Gateway'", "Clearance Gateway'"),
    ("components/SplitSlider.tsx", "Gateway.'", "Clearance Gateway.'"),
    ("components/SystemConsole.tsx", "Gateway'", "Clearance Gateway'"),
    ("components/how-to/QuickstartWorkbench.tsx", "Gateway", "Clearance Gateway"),
    ("components/marketing/ResourcesPageBody.tsx", "Gateway", "Clearance Gateway"),
]

for rel, old, new in UI_GATEWAY_MAP:
    p = Path(rel)
    if not p.exists():
        continue
    txt = p.read_text()
    # Avoid double-prefixing "Clearance Clearance Gateway"
    cleaned = txt.replace("Clearance Gateway", "__CGW__").replace(old, new).replace("__CGW__", "Clearance Gateway")
    if cleaned != txt:
        p.write_text(cleaned)
        print(f"[OK] {rel}: {old} -> {new}")