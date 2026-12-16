from pathlib import Path
import os
import shutil

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

ARCHIVE_ROOT = ROOT / "t08_sovereign-retention.local" / "website-legacy-2026-12-11" / "routes"
ARCHIVE_ROOT.mkdir(parents=True, exist_ok=True)

ROUTES_TO_ARCHIVE = [
    "app/(marketing)/why-rtfct",
    "app/(marketing)/verticals/human-resources",
]

for route_dir in ROUTES_TO_ARCHIVE:
    src = ROOT / route_dir
    if src.exists():
        dst = ARCHIVE_ROOT / Path(route_dir).name
        if dst.exists():
            shutil.rmtree(dst)
        shutil.move(str(src), str(dst))
        print(f"[ARCHIVED] {route_dir} -> {dst.relative_to(ROOT)}")
    else:
        print(f"[SKIP] {route_dir} not present")

next_cfg = ROOT / "next.config.js"
ntxt = next_cfg.read_text()
new_redirects = """      { source: '/why-rtfct', destination: '/why-exfct', permanent: true },
      { source: '/verticals/human-resources', destination: '/verticals/hr', permanent: true },"""
anchor = "{ source: '/product/rtfct', destination: '/product/exfct', permanent: true },"

if "/why-rtfct" not in ntxt and anchor in ntxt:
    next_cfg.write_text(ntxt.replace(anchor, anchor + "\n" + new_redirects))
    print("[OK] next.config.js: added 301 redirects for /why-rtfct and /verticals/human-resources")