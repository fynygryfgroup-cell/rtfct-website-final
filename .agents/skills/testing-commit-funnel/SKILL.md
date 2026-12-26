---
name: testing-commit-funnel
description: Test the EXFCT.COM plans/commit sales funnel end-to-end (/plans, /commit, /commit/processing, /founder-pass, /partner/[id]). Use when verifying plan selection, commit state rules, localStorage persistence, or provisioning UX.
---

# Testing the EXFCT.COM Commit Funnel

## Overview
The funnel is **fully client-side** (React + localStorage), so a local dev server (`npm run dev`, port 3000) is faithful to the branch — no backend or preview deploy needed. Cloudflare Pages preview URLs may lag; local is the reliable path.

Canonical data + keys live in `lib/plans.ts`:
- localStorage keys: `rtfct_selected_plan`, `rtfct_billing_interval`, `rtfct_billing_preference`, `rtfct_partner_ref`.
- Lago codes are `<base>_<interval>`, e.g. `community_m_yearly`. Record bases: `community_s|community_m|community_l|forensic|dedicated|sovereign_vault`.
- Record yearly prices: $24k/$48k/$72k/$96k/$180k/$250k.

## Primary flow to verify
1. `/plans` — **YEARLY** toggle is active by default (gold bg). Six Record cards.
2. Click **Select** on a card → routes to `/commit?plan=<base>_<interval>` and sets `localStorage.rtfct_selected_plan`.
3. `/commit` — summary card must show the tier name, price, and `Lago plan code: <code>`. Fill Company/Work Email/First/Last/Job Title/Use Case/Team Size/Jurisdiction → **Commit**.
4. On submit: `rtfct_selected_plan`/`rtfct_billing_interval` are **cleared**, routes to `/commit/processing`.
5. `/commit/processing` — 5 dots progress (~2s each), headline flips to **"READY."** at ~10s (all dots burnt-orange `#CC5500`), then `window.location` redirects to `https://connect.exfct.com/start` at ~12s; 30s timeout fallback shows an error state. The redirect is external — expect the tab to leave localhost.

## Adversarial checks
- **Commit guard:** open `/commit` with empty localStorage and no `?plan=` → must `router.replace('/plans')`. An invalid `?plan=` code also redirects.
- **Founder Pass referral:** `/partner/<id>` → "Claim Founder Pass" links to `/founder-pass?ref=<id>`; `?ref` is persisted to `rtfct_partner_ref`. Valid ids: `stripe-atlas`, `customer-io`, `aws-activate`, `hugging-face` (others 404).

## Palette regression (definitive spec, July 2026)
Allowed hex (see `scripts/style-audit.mjs`): `#050505 #0A0A1A #1A1A1A #C9A227 #CC5500 #8AFF00 #F0F0F0`. Lint is `npm run audit:style` (NOT `next lint`, which is unconfigured and prompts interactively).
- Hero slider active pagination dot must be lime `#8AFF00` (lime is slider-pagination ONLY). Verify with:
  `getComputedStyle([...document.querySelectorAll('span')].find(s=>s.className.includes('dot-mark'))).backgroundColor` → `rgb(138, 255, 0)`.

## Tips
- Chrome address-bar autocomplete may keep you on `/plans` when typing `/`; click the EXFCT wordmark (href="/") to reach the homepage reliably.
- Read `localStorage` via `browser_console` before/after each transition — it's the most reliable assertion for state rules.
- `npm install` may be needed if `node_modules` is stale (e.g. `pdf-lib` missing) — deps are in package.json.

## Devin Secrets Needed
None. Webhook posts require `NEXT_PUBLIC_N8N_WEBHOOK_URL` (unset locally); the funnel degrades gracefully and the confirmation UX still shows, so the fallback is the expected local test target.
