from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

console_path = ROOT / "components" / "SystemConsole.tsx"
src = console_path.read_text()

lines = src.splitlines()
filtered = [
    line for line in lines
    if "1501 TULANE" not in line.upper() and "HOUSTON, TX" not in line.upper()
]

console_path.write_text("\n".join(filtered) + "\n")
print("[OK] Removed address lines from components/SystemConsole.tsx")