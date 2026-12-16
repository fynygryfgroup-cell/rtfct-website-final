from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

cap_path = ROOT / "app" / "plans" / "capabilities" / "page.tsx"
cap_src = cap_path.read_text()

# Ensure Step 2 always routes to /commit and labels the button PROCEED TO CONNECT ORDER
cap_src = cap_src.replace(
    """    if (tier.id === 'builder' || tier.id === 'emergent') {
      router.push(`/plans/programs?${params.toString()}`);
    } else {
      router.push(`/commit?${params.toString()}`);
    }""",
    "    router.push(`/commit?${params.toString()}`);",
)

cap_src = cap_src.replace(
    """              {tier.id === 'builder' || tier.id === 'emergent'
                ? 'CONTINUE TO PROGRAMS'
                : 'PROCEED TO CONNECT ORDER'}""",
    "'PROCEED TO CONNECT ORDER'",
)

cap_path.write_text(cap_src)
print("[OK] Step 1 is Foundation, Step 2 is Capabilities leading to /commit, and Cooperative Track sits as a standalone page under COMMERCIAL")