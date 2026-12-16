from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

subbar_path = ROOT / "components" / "SubBar.tsx"
src = subbar_path.read_text()

if "import React" not in src:
    if "import type" in src:
        src = src.replace("import type", "import React from 'react'\nimport type", 1)
    else:
        src = "import React from 'react'\n" + src

src = src.replace("<React.Fragment key={st.key}>", "<Fragment key={st.key}>").replace("</React.Fragment>", "</Fragment>")

if "import { Fragment" not in src and "<Fragment" in src:
    src = src.replace("import React from 'react'", "import React, { Fragment } from 'react'", 1)

subbar_path.write_text(src)
print("[OK] Imported React/Fragment cleanly in components/SubBar.tsx")