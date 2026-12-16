from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

plans_path = ROOT / "app" / "plans" / "page.tsx"
src = plans_path.read_text()

old_hero_block = """      {/* Full-Canvas /product/record-Matched Landing Hero (Cards Drop In Below the Fold) */}
      <div className="max-w-5xl mx-auto min-h-[calc(100vh-13.5rem)] flex flex-col items-center justify-between text-center pt-16 pb-10 md:pt-24 md:pb-12">
        <div />

        <div className="flex flex-col items-center">
          <p
            style={{
              fontFamily: 'var(--font-just-outline), var(--font-montserrat), sans-serif',
            }}
            className="text-[12px] md:text-[13px] tracking-[0.34em] text-[#c8a04e] uppercase mb-7"
          >
            RECORD
          </p>
          <h1 className="text-3xl md:text-[44px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
            SELECT YOUR FOUNDATION
          </h1>
          <p className="mt-8 mx-auto max-w-2xl text-[11px] md:text-xs font-light tracking-[0.22em] text-white/70 uppercase leading-loose">
            CHOOSE YOUR BASELINE METERING AND EVIDENTIARY RETENTION ENVELOPE
          </p>
        </div>

        {/* Double hairline rule resting cleanly at the bottom of the landing canvas */}
        <div className="w-full max-w-4xl mx-auto pt-12 space-y-1">
          <div className="h-px w-full bg-white/15" />
          <div className="h-px w-full bg-white/10" />
        </div>
      </div>"""

new_hero_block = """      {/* Full-Canvas /product/record-Matched Landing Hero */}
      <div className="max-w-5xl mx-auto min-h-[calc(100vh-12rem)] flex flex-col items-center justify-between text-center pt-20 pb-8 md:pt-28 md:pb-10">
        <div />

        <div className="flex flex-col items-center">
          <p
            style={{
              fontFamily: 'var(--font-just-outline), var(--font-montserrat), sans-serif',
            }}
            className="text-[11px] md:text-[12px] tracking-[0.34em] text-[#c8a04e] uppercase mb-8"
          >
            RECORD
          </p>

          <h1
            style={{
              fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
              fontWeight: 200,
              letterSpacing: '0.2em',
            }}
            className="text-3xl md:text-[44px] text-white uppercase leading-tight"
          >
            SELECT YOUR FOUNDATION
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
              fontWeight: 300,
            }}
            className="mt-14 md:mt-16 mx-auto max-w-2xl text-[11px] md:text-xs tracking-[0.22em] text-white/70 uppercase leading-loose"
          >
            CHOOSE YOUR BASELINE METERING AND EVIDENTIARY RETENTION ENVELOPE
          </p>
        </div>

        {/* Double hairline rule aligned lower to match /product/record */}
        <div className="w-full max-w-4xl mx-auto mt-16 md:mt-24 space-y-1">
          <div className="h-px w-full bg-white/15" />
          <div className="h-px w-full bg-white/10" />
        </div>
      </div>"""

assert old_hero_block in src, "Expected hero block not found in app/plans/page.tsx"
plans_path.write_text(src.replace(old_hero_block, new_hero_block, 1))
print("[OK] Matched main headline font, RECORD eyebrow size, lower explanatory subcopy, and lower double hairline rule")