---
name: testing-exfct-website
description: Test the rtfct-website end-to-end on Cloudflare Pages preview deployments. Use when verifying UI rendering, security headers, or CSP compliance after changes.
---

# Testing rtfct-website

## Environment

- **Hosting:** Cloudflare Pages (static export from Next.js)
- **Preview URLs:** Found in the PR comments from `cloudflare-workers-and-pages[bot]`. Format: `https://<hash>.rtfct-website.pages.dev`
- **CI:** Cloudflare Pages build + Devin Review
- **Framework:** Next.js (App Router, all `"use client"` components)
- **No secrets required** for testing — this is a public marketing site

## How to Get the Preview URL

1. Check PR comments for the Cloudflare Pages bot comment
2. Use the "Preview URL" (not the "Branch Preview URL") for testing
3. The preview URL is available after CI passes

## Testing Security Headers

Verify headers via curl — this is the most reliable method since browser DevTools may not show all response headers:

```bash
curl -sI https://<preview-url>/ | grep -iE '(x-frame-options|x-content-type|strict-transport|referrer-policy|permissions-policy|content-security-policy|x-powered-by)'
```

Expected headers (configured in `next.config.js`):
- `x-frame-options: DENY`
- `x-content-type-options: nosniff`
- `strict-transport-security: max-age=63072000; includeSubDomains; preload`
- `referrer-policy: strict-origin-when-cross-origin`
- `permissions-policy: camera=(), microphone=(), geolocation=()`
- `content-security-policy: default-src 'self'; script-src 'self' 'unsafe-inline'; ...`
- `x-powered-by` should be **absent**

Test on multiple routes (e.g., `/` and `/product`) to confirm the `source: '/(.*)'` pattern works.

## Testing CSP Compliance

CSP can break the site if too restrictive. Check:

1. **Browser console** — Open DevTools Console on homepage and interior pages. Look for:
   - "Refused to load" or "Refused to execute" errors (CSP blocks)
   - "Content Security Policy" violation warnings
2. **Google Fonts** — The site uses Montserrat from Google Fonts. If CSP blocks it, text will render in serif fallback. CSP must allow `fonts.googleapis.com` (styles) and `fonts.gstatic.com` (font files).
3. **Inline scripts** — Next.js requires `'unsafe-inline'` for hydration. Without it, the page will render server-side HTML but won't be interactive.

## Testing Site Rendering

### Homepage (`/`) — DECK vs EXECUTIVE views (PR #101 recovery)
The homepage has two views controlled by `HomeViewContext` (`components/HomeViewContext.tsx`):
- **First visit** (no `rtfct-visited` key in localStorage) lands on the **DECK** view: full-screen side-by-side 11-slide split slider (`components/SplitSlider.tsx`), right-side dot rail with counter "01 / 11", ArrowUp/Down + wheel navigation. Loading the page sets `rtfct-visited=1`.
- **Every reload after that** lands on the **EXECUTIVE** view: a 12-card grid (3 primary cards spanning 4 grid cols labeled WAVE 1/2/3 + 9 secondary spanning 3 cols, glassmorphic `backdrop-filter: blur(12px)`). Hover flips text/image layers; cards with ids 4, 5, 8, 9 (`TEXT_HEAVY_IDS`) show image at rest and text on hover, all others the inverse. Card 11 → `/jurisdictions`, card 12 → `/resources/whitepapers`.
- To re-test the first-visit path run `localStorage.removeItem('rtfct-visited')` and reload.
- The SubBar (below the top frame) has EXFCT wordmark + MENU on the left, ^/v arrows + 12 dots in the center (deck view on `/` only; the 12th dot opens the console), and DECK / EXECUTIVE / PLANS on the right — active view button gets a gold `#C9A227` background with dark text.
- The MENU button opens the **Systems Console** (`components/SystemConsole.tsx`): fixed left panel `min(800px,100vw)` wide with 6 horizontal tabs (PRODUCT / JURISDICTIONS / RESOURCES / HOW TO / PLANS / LEGAL); Escape and outside-click close it.
- Caution: right after a browser Back navigation to `/`, the first click on a SubBar view button may not register while React re-hydrates — wait ~1-2s or click again before concluding the toggle is broken.

### Prague buttons
CTA buttons use `.prague-btn` (and `-bone`/`-light` variants) from `app/globals.css`: 180px min-width x 42px height, white box border + white text at rest, hover changes text only to blood orange `#CC5500` while the box stays white. The legacy `exfct-btn` classes must not appear anywhere.

### Interior Pages (`/product`, `/architecture`, `/roadmap`, etc.)
- GlobalFrame layout: EXFCT logo top bar + left sidebar navigation
- Active page highlighted with gold indicator in sidebar
- Sidebar links: PRODUCT, ARCHITECTURE, DEPLOY, VERTICALS, ROADMAP, COVERAGE, WHY EXFCT, CONTACT
  - Note: `/compliance` was renamed to `/coverage` (308 permanent redirect in `next.config.js`). `/compliance` should still resolve by redirecting; verify with `curl -sI .../compliance | grep -i '^HTTP\|^location'`.
- "APPLY FOR VANGUARD" link at bottom of sidebar

## Production domain vs Pages deployment (verify deployment finalization)

The apex domain (`exfct.com`) and the Pages project alias (`rtfct-website.pages.dev`) can diverge — the apex may be bound to a stale/older origin. When a task asks to verify the live site reflects the latest `main` deployment, check BOTH and compare route-by-route:

```bash
for r in / /pricing /vanguard /coverage /interceptor /product; do
  printf "%-12s apex=" "$r"; curl -sI "https://exfct.com$r" | grep -i '^HTTP' | tr -d '\r'
  printf "             pages="; curl -sI "https://rtfct-website.pages.dev$r" | grep -i '^HTTP' | tr -d '\r'
done
```

Symptom seen before: `exfct.com` returned 200 only for `/` and **404 for every deep route**, while `rtfct-website.pages.dev` served them all 200. Diagnostic tell: the current Pages deployment emits `x-nextjs-prerender: 1` on prerendered routes; if the apex responses lack that header, the apex is pointing at a different origin. This is a Cloudflare custom-domain/binding issue (fix in the Cloudflare dashboard: re-point the custom domain to the current Pages project's production deployment, or remove a stale Worker/route), NOT a code bug in the PR. Flag it to the user rather than editing code.

## Serving the app locally for browser testing

Cloudflare previews are not always available (the PR page may 404 for the fetcher). To test locally:

```bash
pkill -f 'next-server|next start' ; rm -rf .next node_modules/.cache ; npm run build && npx next start -p 3000
```

- **Always wipe `.next` before verifying a removal.** A stale build silently serves deleted strings: a run once reported a removed mega-menu link as still present when the source was clean.
- Never run `npm run build` while a dev/prod server is live — you get "Application error: a client-side exception" from a stale server serving old chunks. Kill first, rebuild, then start.
- Chrome CDP is normally on `http://localhost:29229`; useful for objective geometry/opacity/timing probes (`Runtime.evaluate`) and `Page.startScreencast` frame capture when you need to prove "no flash of X before Y".
- For mobile-width passes resize the real window (`wmctrl -r :ACTIVE: -b remove,maximized_vert,maximized_horz; wmctrl -r :ACTIVE: -e 0,50,30,600,1100`) rather than browser zoom.
- If pointer input goes phantom (pointer moves on its own, clicks land where you did not click, `xdotool getmouselocation` disagrees with your last move), stop using `xdotool` and drive everything through CDP `Input.dispatchMouseEvent` / `Input.dispatchKeyEvent` — it is immune to display-level interference and costs only a little native fidelity.
- Chrome's omnibox autocompletes to previously visited query URLs. After typing a URL press `Delete` before `Return`, otherwise `localhost:3000/` silently becomes `localhost:3000/?deck`.

## Tailwind utility classes (check the branch before blaming a PR)

`production` HAS the `@tailwind` directives (restored in #111); `main` does not, and `main` is a dead-end lineage. If Tailwind-classed components render unstyled, check which base the branch came from before reporting it.

Historical detail, for a branch off `main`: `app/globals.css` contains **no `@tailwind base/components/utilities` directives** even though `tailwindcss` is a dependency with a `tailwind.config.js`. Consequence: any component styled with Tailwind utilities renders completely unstyled at runtime.

Confirmed symptoms:
- `components/Preloader.tsx` uses `fixed inset-0 z-[100] bg-[#050505] flex ...`; at runtime the element computes to `position: static`, `z-index: auto`, transparent background — i.e. the EXFCT intro overlay never covers the screen, so intro timing/frameless behaviour cannot be visually verified.
- `/jurisdictions` renders with default browser styling (blue underlined links, dark-on-dark headings).

Before reporting this against a PR, check it on `main`:
```bash
git show main:app/globals.css | grep -c '@tailwind'   # 0 == pre-existing
```
Workaround for verifying intro/overlay logic despite this: instrument via CDP (`getComputedStyle`, `document.body.classList.contains('rft-hero-intro')`, timestamped screencast frames) and report the visual gap separately. The real fix would be adding the `@tailwind` directives to `app/globals.css`, but that risks a global visual reflow — raise it with the user, don't do it inside an unrelated PR.

## Known Issues

- `[VANGUARD_INTAKE_URL]` and `[APPOINTMENTS_URL]` are placeholder hrefs that will 404 — these are intentional placeholders, not bugs
- Cloudflare Pages adds its own `access-control-allow-origin: *` header — this is from Cloudflare, not the app config
- `npm audit` may show vulnerabilities in `js-yaml` (dev-only, via jest) and `postcss` (bundled in Next.js) — these are unfixable without upstream changes

## Build & Test Commands

```bash
npm install
npm run build    # Next.js production build
npm test         # Jest test suite (6 GlobalFrame failures are pre-existing on production)
# npm run lint   # DOES NOT WORK: no eslint config or dependency, drops into Next's interactive setup prompt
npm run dev      # Local dev server (port 3000)
```

## Devin Secrets Needed

None — this is a public marketing site with no authentication or API keys required for testing.
