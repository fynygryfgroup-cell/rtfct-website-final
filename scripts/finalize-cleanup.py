from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

plans_api = Path("app/api/plans/route.ts")
txt = plans_api.read_text()
if "t.interceptor" in txt:
    plans_api.write_text(txt.replace("t.interceptor", "t.clearance"))
    print("[OK] app/api/plans/route.ts: t.interceptor -> t.clearance")

test_file = Path("__tests__/components/ProductDossier.test.tsx")
if test_file.exists():
    ttxt = test_file.read_text()
    if "@/app/product/rtfct/page" in ttxt:
        test_file.write_text(ttxt.replace("@/app/product/rtfct/page", "@/app/product/exfct/page"))
        print("[OK] __tests__/components/ProductDossier.test.tsx: updated import to /product/exfct")

next_cfg = Path("next.config.js")
ntxt = next_cfg.read_text()
redirects_block = """      { source: '/product/rtfct', destination: '/product/exfct', permanent: true },
      { source: '/resources/blog/rtfct-saves-you-10x-4000x-its-cost', destination: '/resources/blog/exfct-saves-you-10x-4000x-its-cost', permanent: true },
      { source: '/resources/blog/most-ai-compliance-tools-fail-rtfct-fixes', destination: '/resources/blog/most-ai-compliance-tools-fail-exfct-fixes', permanent: true },
      { source: '/resources/blog/real-time-policy-enforcement-rtfcts-interceptor-works', destination: '/resources/blog/real-time-policy-enforcement-exfcts-interceptor-works', permanent: true },"""
anchor = "{ source: '/product/interceptor', destination: '/product/clearance', permanent: true },"
if "/product/rtfct" not in ntxt and anchor in ntxt:
    next_cfg.write_text(ntxt.replace(anchor, anchor + "\n" + redirects_block))
    print("[OK] next.config.js: added 4 permanent 301 redirects")