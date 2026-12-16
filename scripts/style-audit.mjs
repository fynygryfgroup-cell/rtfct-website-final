#!/usr/bin/env node
/**
 * Prague Architecture styling audit (RFT-128 Phase 4).
 *
 * Enforces the locked design system across marketing + slider surfaces:
 *   - Color: only the locked Prague palette may appear as inline hex.
 *       Obsidian #0f1f2a, Slate #355663, Gold #e6ce7e, Bone #f5f0e8.
 *       Bronze Hierarchy (RFT-143/RFT-144): Bronze Gold #c4a35a, Deep Bronze #a0906a.
 *       Emerald #2d5a27 is allowed ONLY for Interceptor pulse indicators.
 *   - No off-palette inline hex values.
 *
 * Usage: node scripts/style-audit.mjs [--json]
 * Exits non-zero if any violations are found.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()

// The locked palette (EXFCT.COM definitive spec, July 2026).
// Lowercased, both #rgb and #rrggbb forms.
const ALLOWED_HEX = new Set([
  '#050505', // Void / Bar Black — background + universal chrome bars
  '#0a0a1a', // Card ink — plan / summary card backgrounds
  '#1a1a1a', // Hairline — borders, inactive dots, toggle track
  '#c9a227', // Accent gold — buttons, links, highlights, borders
  '#cc5500', // Burnt orange — hero spark, active-page indicator, PRE-ORDER / ROADMAP
  '#8aff00', // Accent lime — hero slider pagination ONLY
  '#f0f0f0', // Warm white — secondary text (AAA)
  '#fff',
  '#ffffff',
  '#000',
  '#000000',
  // Briefing-page palette (rtfct_page_component_style_guide, Aug 2026) —
  // declared once as custom properties on `.rft-brief` in app/globals.css.
  '#0a0a0a', // Void Light — section lift + evidence blocks
  '#111111', // Void Lift — card surfaces
  '#e6ce7e', // Gold Light — pull quotes, prose links
  '#8a7020', // Gold Muted — dividers, table rules
  '#355663', // Institutional Blue — enforcement labels
  '#4a7a8a', // Blue Light — enforcement text
  '#e6e6e6', // Text Body
  '#999999', // Text Muted
  '#666666', // Text Dim
  '#c94a4a', // Alert Red — contaminated-claim column
  '#4a9a6a', // Success Green — verified column
  '#1a0a0a', // Alert Red wash — exposure cell background
  '#0a1a0a', // Success Green wash — verified cell background
  '#0a1a15', // Mitigation cell background
])

// The Global Patchwork homepage hero + Jurisdictions section use only the
// globally-allowed palette above (Void, Institutional Blue, Premium Gold,
// Burnt Orange, White), so no hero-specific allowlist is required.
const HERO_ALLOWED_HEX = new Set()
const HERO_PATHS = ['components/SplitSlider']

// Files/dirs that are off-limits (generated, tests, tooling).
const SKIP_DIRS = new Set([
  'node_modules', '.next', '.git', 'workers', 'migrations', 'schema',
  'schemas', 'seed', 'templates', 'docs', '__tests__', 'scripts',
])
const SKIP_PATH_SUBSTR = []

const TARGET_DIRS = ['app', 'components']

function walk(dir, acc) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const rel = relative(ROOT, full)
    if (SKIP_DIRS.has(entry)) continue
    if (SKIP_PATH_SUBSTR.some((s) => rel.includes(s))) continue
    const st = statSync(full)
    if (st.isDirectory()) walk(full, acc)
    else if (/\.(tsx?|jsx?|css)$/.test(entry)) acc.push(full)
  }
  return acc
}

const files = []
for (const d of TARGET_DIRS) {
  try { walk(join(ROOT, d), files) } catch { /* dir may not exist */ }
}

// Match inline hex colors, but skip HTML numeric entities like &#9679;
const hexRe = /(?<!&)#[0-9a-fA-F]{3,8}\b/g
const violations = []

for (const file of files) {
  const rel = relative(ROOT, file)
  const src = readFileSync(file, 'utf8')
  const lines = src.split('\n')
  lines.forEach((line, i) => {
    const matches = line.match(hexRe)
    if (!matches) return
    for (const m of matches) {
      const hex = m.toLowerCase()
      if (ALLOWED_HEX.has(hex)) continue
      if (HERO_ALLOWED_HEX.has(hex) && HERO_PATHS.some((p) => rel.includes(p))) continue
      violations.push({ file: rel, line: i + 1, hex: m, text: line.trim() })
    }
  })
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(violations, null, 2))
} else {
  if (violations.length === 0) {
    console.log('Prague style audit: PASS — no off-palette hex values found.')
  } else {
    console.error(`Prague style audit: ${violations.length} off-palette hex value(s) found:\n`)
    for (const v of violations) {
      console.error(`  ${v.file}:${v.line}  ${v.hex}`)
      console.error(`      ${v.text}`)
    }
    console.error('\nAllowed palette: #050505 (Void), #0A0A1A (Card), #1A1A1A (Hairline), #C9A227 (Gold), #CC5500 (Burnt Orange), #8AFF00 (Lime / slider pagination only), #F0F0F0 (Warm White).')
  }
}

process.exit(violations.length > 0 ? 1 : 0)
