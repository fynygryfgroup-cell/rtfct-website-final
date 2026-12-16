from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

subbar_path = ROOT / "components" / "SubBar.tsx"
lines = subbar_path.read_text().splitlines()

# Remove any misplaced 'use client' or "use client" lines
cleaned = [
    ln for ln in lines
    if ln.strip() not in ("'use client'", '"use client"', "'use client';", '"use client";')
]

# Ensure React and Fragment are imported, and place 'use client'; on line 1
joined = "\n".join(cleaned)
if "import React" not in joined:
    joined = "import React, { Fragment } from 'react';\n" + joined
elif "Fragment" not in joined:
    joined = joined.replace("import React", "import React, { Fragment }", 1)

final_src = "'use client';\n\n" + joined.lstrip() + "\n"
subbar_path.write_text(final_src)
print("[OK] Placed 'use client' at line 1 of components/SubBar.tsx")