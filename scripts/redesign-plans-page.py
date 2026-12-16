from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

plans_file = ROOT / "app" / "plans" / "page.tsx"
src = plans_file.read_text()

old_grid = """      {/* Main 65% / 35% Split Viewport */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 py-5 min-h-0">
        {/* LEFT 65% (8 cols): 2x3 Relaxed Card Matrix */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 grid-rows-2 gap-4 min-h-0">
          {PLAN_TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            const isInspected = inspectedTierId === tier.id;

            return (
              <div
                key={tier.id}
                onMouseEnter={() => setInspectedTierId(tier.id)}
                onClick={() => {
                  setSelectedTierId(tier.id);
                  setInspectedTierId(tier.id);
                }}
                className={`cursor-pointer flex flex-col justify-between p-5 border transition-colors ${
                  isSelected
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : isInspected
                    ? 'border-white/35 bg-[#0c0b14]'
                    : 'border-white/10 bg-[#090909] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs tracking-[0.22em] text-white uppercase">
                      {tier.name}
                    </span>
                    {tier.isSelfServe && (
                      <span className="text-[9px] tracking-[0.18em] text-[#c8a04e] uppercase border border-[#c8a04e]/40 px-1.5 py-0.5">
                        SELF-SERVE
                      </span>
                    )}
                  </div>

                  <div className="mb-3">
                    <span className="text-2xl font-light text-white tracking-tight">
                      {formatMoney(tier.monthlyUsd, currency, billing)}
                    </span>
                    <span className="text-[11px] text-white/50 ml-1">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </div>

                  <p className="text-xs font-light text-white/65 leading-relaxed line-clamp-2">
                    {tier.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-light text-white/60">
                  <span>{tier.requestsPerMo} req/mo</span>
                  <span className="text-white/85">{tier.tokensPerMo} tokens</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT 35% (4 cols): Calm Explanation & Sizing Guidance Pane */}
        <div className="lg:col-span-4 border border-white/15 bg-[#0b0a12] p-6 flex flex-col justify-between min-h-0">"""

new_grid = """      {/* Main 65% / 35% Split Layout with Floating Spec Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 items-start">
        {/* LEFT 65% (8 cols): 2x3 Tier Card Matrix */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PLAN_TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            const isInspected = inspectedTierId === tier.id;

            return (
              <div
                key={tier.id}
                onMouseEnter={() => setInspectedTierId(tier.id)}
                onClick={() => {
                  setSelectedTierId(tier.id);
                  setInspectedTierId(tier.id);
                }}
                className={`cursor-pointer flex flex-col justify-between p-6 border transition-colors ${
                  isSelected
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : isInspected
                    ? 'border-white/35 bg-[#0c0b14]'
                    : 'border-white/10 bg-[#090909] hover:border-white/25'
                }`}
              >
                <div>
                  {/* Scaled to ENTERPRISE height ceiling (~1.67x) for uniform row alignment */}
                  <div className="min-h-[3.5rem] flex items-start">
                    <span className="text-xl font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      {tier.name}
                    </span>
                  </div>

                  {/* Price moved lower and scaled ~1.33x */}
                  <div className="mt-3 mb-6">
                    <span className="text-[32px] leading-none font-light text-white tracking-tight">
                      {formatMoney(tier.monthlyUsd, currency, billing)}
                    </span>
                    <span className="text-xs text-white/50 ml-1.5">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </div>

                  {/* +2px descriptor aligned on a consistent baseline */}
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem]">
                    {tier.tagline}
                  </p>
                </div>

                <div className="mt-6">
                  {tier.isSelfServe && (
                    <div className="mb-3">
                      <span className="inline-block text-[9px] tracking-[0.18em] text-[#c8a04e] uppercase border border-[#c8a04e]/45 px-2 py-1">
                        SELF-SERVE
                      </span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-light text-white/60">
                    <span>{tier.requestsPerMo} req/mo</span>
                    <span className="text-white/85">{tier.tokensPerMo} tokens</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT 35% (4 cols): Floating Tier Specification & Fit Rail */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start border border-white/15 bg-[#0b0a12] p-6 flex flex-col justify-between space-y-5">"""

assert old_grid in src, "Expected block not found in app/plans/page.tsx"
plans_file.write_text(src.replace(old_grid, new_grid, 1))
print("[OK] Updated app/plans/page.tsx card scale, descriptor spacing, SELF-SERVE slot, and sticky spec rail")