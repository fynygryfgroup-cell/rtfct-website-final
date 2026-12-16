#!/usr/bin/env node
/**
 * Claims audit: fails if marketing copy reintroduces a claim that legal review
 * or the shipped architecture has ruled out. Add `claims-audit: allow` on a
 * line to exempt a deliberate, reviewed mention.
 *
 * Usage: node scripts/claims-audit.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()
const SCAN = ['app', 'components', 'lib', 'content']
const EXT = /\.(tsx?|mdx?|json)$/

const BANNED = [
  [/sidecar (architecture|deployment|process|wrapper|evaluation|active|container)|interceptor[^.\n]{0,60}sidecar/i, 'Interceptor is a hosted edge gateway, not a sidecar'],
  [/1\.42\s?ms/i, 'unmeasured latency figure'],
  [/zero (added )?(network )?latency|no latency|0\.00\s?ms/i, 'the gateway adds measurable latency'],
  [/(zero|no) proxy routing/i, 'requests route through the EXFCT gateway'],
  [/never crosses our perimeter/i, 'requests pass through the EXFCT gateway'],
  [/sub-millisecond/i, 'unmeasured latency figure'],
  [/not yet generally available|deploys q4 2026/i, 'Interceptor is available'],
  [/no request bypasses/i, 'absolute guarantee before GA; use design-intent wording'],
  [/court[- ]ready|court[- ]admissible/i, 'admissibility is decided by courts, not EXFCT'],
  [/mathematically immutable/i, 'use tamper-evident / cryptographically sealed'],
  [/35M[^.\n]{0,40}for high-risk|high-risk[^.\n]{0,20}€\s?35M/i, 'high-risk penalty is €15M / 3% (Art. 99(4)); €35M / 7% is prohibited practices'],
  [/\$1\.5M[^.\n]{0,60}criminal|criminal[^.\n]{0,60}\$1\.5M/i, 'HIPAA criminal max is $250K; $2,190,294 is the 2026 civil annual cap'],
  [/(at least|minimum of) (10|ten) years|10-year retention requirement/i, 'EU AI Act log minimum is six months'],
  [/EU (AI Act )?maximum/i, 'the EU AI Act sets minimums, not maximums'],
  [/retention mandate/i, 'only Colorado SB 26-189 mandates three years; say "requirement" and cite it'],
  [/EO 14110\b/i, 'EO 14110 was revoked'],
  [/Phase II — Coming Soon/i, 'Interceptor is live in watch-only early access'],
]

const SKIP = new Set(['node_modules', '.next', '.git', '.vercel'])
const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (EXT.test(name)) files.push(p)
  }
}
for (const d of SCAN) {
  try { walk(join(ROOT, d)) } catch {}
}

const hits = []
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (line.includes('claims-audit: allow')) return
    for (const [re, why] of BANNED) {
      const m = line.match(re)
      if (m) hits.push({ file: relative(ROOT, file), line: i + 1, match: m[0], why })
    }
  })
}

if (hits.length === 0) {
  console.log('Claims audit: PASS — no banned claims found.')
} else {
  console.error(`Claims audit: ${hits.length} banned claim(s):\n`)
  for (const h of hits) console.error(`  ${h.file}:${h.line}  "${h.match}" — ${h.why}`)
}
process.exit(hits.length > 0 ? 1 : 0)
