from pathlib import Path
import os
import re

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

REPLACEMENTS = [
    # 1. Healthcare blog post
    ("content/blog/healthcare-provider-reduced-hipaa-risk-by-90-with.md",
     r"90%\s+reduction\s+in\s+HIPAA\s+risk",
     "meaningful reduction in HIPAA compliance risk"),
    ("content/blog/healthcare-provider-reduced-hipaa-risk-by-90-with.md",
     r"\$1\.2M\s+saved\s+in\s+potential\s+fines(?:\s+during\s+the\s+first\s+year)?",
     "substantial avoided penalty exposure"),
    ("content/blog/healthcare-provider-reduced-hipaa-risk-by-90-with.md",
     r"100%\s+pass\s+rate\s+in\s+HHS\s+audits\.?",
     "strong audit readiness across HHS reviews."),

    # 2. Finance blog post
    ("content/blog/from-black-box-audit-ready-finance-firms-compliance-transformation.md",
     r"100%\s+compliance\s+with\s+GLBA\s+and\s+EU\s+AI\s+Act\s+requirements",
     "structured alignment with GLBA and EU AI Act obligations"),
    ("content/blog/from-black-box-audit-ready-finance-firms-compliance-transformation.md",
     r"\$8M\s+saved\s+in\s+potential\s+fines(?:\s+during\s+the\s+first\s+year)?",
     "substantial avoided regulatory fine exposure"),
    ("content/blog/from-black-box-audit-ready-finance-firms-compliance-transformation.md",
     r"50%\s+reduction\s+in\s+third-party\s+audit\s+costs",
     "lower third-party audit overhead"),

    # 3. ROI blog post
    ("content/blog/exfct-saves-you-10x-4000x-its-cost.md",
     r"reduce\s+the\s+risk\s+of\s+fines\s+and\s+lawsuits\s+by\s+90%,?\s+as\s+demonstrated\s+in\s+case\s+studies",
     "help lower exposure to regulatory fines and litigation through verifiable evidence"),
    ("content/blog/exfct-saves-you-10x-4000x-its-cost.md",
     r"reduces\s+the\s+cost\s+of\s+third-party\s+audits\s+and\s+vendor\s+management\s+by\s+50%",
     "streamlines third-party audit preparation and vendor oversight"),
    ("content/blog/exfct-saves-you-10x-4000x-its-cost.md",
     r"\$24,000/year",
     "comparable annual compliance overhead"),

    # 4. Webinar McKinsey figure
    ("content/webinars/health-ai-compliance-time-bomb.md",
     r"80%\s+of\s+healthcare\s+providers\s+use\s+AI\s+for\s+diagnostics\s+or\s+treatment\s*\(McKinsey,\s*2024\)",
     "Healthcare providers increasingly deploy AI across clinical and administrative workflows"),
]

for rel, pat, repl in REPLACEMENTS:
    p = Path(rel)
    if not p.exists():
        print(f"[SKIP] missing {rel}")
        continue
    txt = p.read_text()
    new_txt, count = re.subn(pat, repl, txt, flags=re.IGNORECASE)
    if count > 0:
        p.write_text(new_txt)
        print(f"[OK] {rel} ({count}x): {pat[:42]} -> {repl}")
    else:
        print(f"[NO_MATCH] {rel}: {pat[:42]}")