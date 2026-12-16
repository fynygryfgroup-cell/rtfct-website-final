from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# 1. Update components/ChromeBars.tsx wordmark image source
chrome = ROOT / "components" / "ChromeBars.tsx"
ctxt = chrome.read_text()
if "/assets/slides/RFT-wordmark-white.svg" in ctxt:
    chrome.write_text(ctxt.replace("/assets/slides/RFT-wordmark-white.svg", "/assets/slides/EXFCT-wordmark-white.svg"))
    print("[OK] components/ChromeBars.tsx -> EXFCT-wordmark-white.svg")

# 2. Update app/layout.tsx OpenGraph / Twitter image URLs
layout = ROOT / "app" / "layout.tsx"
ltxt = layout.read_text()
new_ltxt = ltxt.replace("https://rtfct.io/assets/slides/RFT-wordmark-white.svg", "https://exfct.com/assets/slides/EXFCT-wordmark-white.svg")
if new_ltxt != ltxt:
    layout.write_text(new_ltxt)
    print("[OK] app/layout.tsx -> EXFCT-wordmark-white.svg")

# 3. Update public/index.html preload + wordmark img src
pub_idx = ROOT / "public" / "index.html"
if pub_idx.exists():
    ptxt = pub_idx.read_text()
    new_ptxt = (
        ptxt.replace("/assets/slides/RFT-wordmark-white.svg", "/assets/slides/EXFCT-wordmark-white.svg")
        .replace("https://rtfct.io", "https://exfct.com")
    )
    if new_ptxt != ptxt:
        pub_idx.write_text(new_ptxt)
        print("[OK] public/index.html -> EXFCT-wordmark-white.svg & exfct.com")