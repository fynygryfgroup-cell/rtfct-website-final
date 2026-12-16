from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

plans_path = ROOT / "app" / "plans" / "page.tsx"
src = plans_path.read_text()

old_upper = """            {/* Upper Selection & Price Block */}
            <div className="p-6 pb-5">
              <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase mb-1">
                SELECTED FOUNDATION
              </p>
              <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                {activeTier.name}
              </h2>
              <div className="mt-2.5 flex items-baseline">
                <span className="text-[34px] leading-none font-light text-white tracking-tight">
                  {formatMoney(activeTier.monthlyUsd, currency, billing)}
                </span>
                <span className="text-xs text-white/50 ml-1.5">
                  {billing === 'monthly' ? '/mo' : '/yr'}
                </span>
              </div>
            </div>"""

new_upper = """            {/* Upper Tier Title & Price Block (aligned so MONTHLY band meets top of card row) */}
            <div className="min-h-[172px] px-6 pt-8 pb-6 flex flex-col justify-between">
              <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                {activeTier.name}
              </h2>
              <div className="mt-4 flex items-baseline">
                <span className="text-[34px] leading-none font-light text-white tracking-tight">
                  {formatMoney(activeTier.monthlyUsd, currency, billing)}
                </span>
                <span className="text-xs text-white/50 ml-1.5">
                  {billing === 'monthly' ? '/mo' : '/yr'}
                </span>
              </div>
            </div>"""

assert old_upper in src, "Expected upper block not found in app/plans/page.tsx"
plans_path.write_text(src.replace(old_upper, new_upper, 1))
print("[OK] Removed SELECTED FOUNDATION and pushed MONTHLY cadence band down to align with card tops")