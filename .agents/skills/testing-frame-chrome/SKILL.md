---
name: testing-frame-chrome
description: Test the EXFCT 4-frame chrome architecture and mobile responsive behavior. Use when verifying frame dimensions, mobile control bar, nav overlay, or identity dropdown.
---

# Testing Frame Chrome

## Environment Setup

1. Run `npm run dev` to start the local dev server (port 3000)
2. Navigate to any page (e.g. `/product`) — frames render on ALL routes

### Troubleshooting: page renders unstyled (no Tailwind)
If the page loads with default blue/underlined links and frames are NOT fixed-positioned, Tailwind likely isn't compiling. This is usually a **stale/clobbered `.next` dev cache**, not a code bug. A common cause: running `npm run build` (production) while `npm run dev` is still running overwrites the dev server's `.next`, so subsequently-loaded routes render unstyled. Verify + fix:
```bash
# served stylesheet should be tens of KB, not ~9 bytes
curl -s "http://localhost:3000/_next/static/css/app/layout.css" | wc -c
# fix: clear cache and restart (use setsid so the server survives the shell)
pkill -f "next dev"; rm -rf .next; setsid bash -c 'npm run dev > /tmp/nextdev.log 2>&1' < /dev/null & disown
```
Confirm recovery by reloading and checking a nav link's computed color is NOT `rgb(0,0,238)` (browser default). Tip: dev compiles routes lazily, so a route can flash unstyled on its very first load — pre-warm routes with `curl` (or just reload once) before recording. Never run `npm run build` against a live dev server you are testing.

## Desktop Verification (>=1024px viewport)

Use browser console to measure frame dimensions:

```js
const allFixed = document.querySelectorAll('[class*="fixed"]');
let bottomBar = null, controlBar = null;
allFixed.forEach(el => {
  if (el.className.includes('bottom-0') && el.className.includes('h-[120px]')) bottomBar = el;
  if (el.className.includes('h-[48px]') && el.className.includes('lg:hidden')) controlBar = el;
});
console.log('BOTTOM BAR HEIGHT:', bottomBar?.getBoundingClientRect().height); // expect 120
console.log('CIVITAS HEIGHT:', bottomBar?.querySelector('img')?.getBoundingClientRect().height); // expect 96
console.log('CONTROL BAR DISPLAY:', controlBar ? getComputedStyle(controlBar).display : 'N/A'); // expect none
```

Expected desktop values:
- Top frame: **96px** (static), EXFCT wordmark <=72px (note: dimensions have varied over time — 96px as of RFT-155/NVC-001; assert against `ChromeBars.tsx` `.rft-topbar`/`.rft-bottombar` rather than a hard-coded number)
- Bottom frame: **120px** (static), CIVITAS wordmark <=96px (mobile bottom collapses to 64px)
- Left nav: **280px expanded / 72px collapsed** (see Tiered Nav below), visible
- Right rail: 72px, visible (Sovereign Access Rail)
- Control bar: hidden (display: none)

### Tiered institutional nav (RFT-144)
The left nav is a grouped, collapsible control panel (not a flat link list). Structure may evolve, but as of RFT-144:
- **Four block headers** in Deep Bronze, ALL CAPS, Montserrat 300: `CORE INFRASTRUCTURE`, `VERTICAL ENFORCEMENT`, `ECOSYSTEM & INTEL`, `GOVERNANCE & ACCESS`.
- Link colors follow the Bronze Hierarchy: default Bronze Gold `#c4a35a`, hover/active Premium Gold `#e6ce7e`, non-live/coming-soon Deep Bronze `#a0906a`. No Slate text on links.
- Active route: 1px Premium-Gold **left** border bar, no background fill.
- Status indicators: 6px gold dot next to Sovereign Vault; bordered micro-badge (e.g. `PRE-ORDER`) next to non-live items like Interceptor Core.
- `Verticals` and `Legal` are **accordions** on desktop (`<button aria-expanded>`); clicking toggles the child list (Verticals → Legal/Healthcare/Finance/Government/EU Standard; Legal → Privacy/Terms/MSA/Cancellation/Safe Harbor). The accordion auto-expands the group containing the active route.
- **Collapse toggle** (top of rail): switches to a 72px icon-only rail. Collapsed links get a `title` attr (native tooltip on hover) and the toggle's `aria-label` flips between `Collapse navigation`/`Expand navigation`. State persists via `localStorage` (`exfct-nav-collapsed`).
- Note: nav labels are the source of truth (`Platform` maps to `/product`, renamed from Product per RFT-140). Verify hrefs from the DOM rather than assuming label==path.

## Mobile Verification (<1024px viewport)

To get a mobile viewport, either use Chrome DevTools device toolbar (Ctrl+Shift+M) OR — cleaner for recordings — resize the actual Chrome window narrow so no devtools chrome appears:
```bash
wmctrl -r :ACTIVE: -b remove,maximized_vert,maximized_horz
wmctrl -r :ACTIVE: -e 0,50,30,560,1100   # ~560px wide window → <1024px viewport
```
Then hard-reload. Restore with `wmctrl -r :ACTIVE: -b add,maximized_vert,maximized_horz`.

### Hitting a specific CSS width (phone ~390px / tablet ~820px)
Browser zoom (`ctrl+plus`) is unreliable for this — the shortcut often does not register when focus is in
the page, and you can silently keep testing at the wrong width. Resize the **window** at 100% zoom instead,
and always assert the width in the page before trusting any measurement:
```bash
xrandr | head -2                                     # real screen size (may differ from tool coordinate space)
wmctrl -r :ACTIVE: -b remove,maximized_vert,maximized_horz
wmctrl -r :ACTIVE: -e 0,0,0,836,1150                 # → innerWidth ~804 (tablet); ~420 → ~390 phone
xdotool getactivewindow getwindowgeometry
```
```js
// assert before measuring anything
console.log(innerWidth, document.documentElement.clientWidth);
```
Chrome enforces a minimum window width (~400–500px physical on some boxes), so an exact 390px viewport may
not be reachable. Report the effective width you actually tested rather than claiming the target.

### Mobile layout-integrity sweep (overflow / CTA `anima` / measure)
One snippet covers the usual regressions; run it after scrolling the page top-to-bottom **progressively**
(a single jump to the bottom can skip `CtaReveal`'s IntersectionObserver and produce a false `anima` failure):
```js
const de=document.documentElement;
const btns=[...document.querySelectorAll('.prague-btn,.prague-btn-bone,.prague-btn-light')];
const p=document.querySelector('.rft-page'), pr=p&&p.getBoundingClientRect();
console.log(JSON.stringify({url:location.pathname,innerWidth,clientW:de.clientWidth,
  docScrollW:de.scrollWidth, overflowPx:de.scrollWidth-de.clientWidth,
  btns:btns.length,
  missingAnima:btns.filter(b=>!b.classList.contains('anima')).length,
  overflowingBtns:btns.filter(b=>{const r=b.getBoundingClientRect();return r.right>innerWidth+1||r.left<-1}).length,
  tooSmall:btns.filter(b=>b.getBoundingClientRect().height<40).length,
  page:pr&&{left:Math.round(pr.left),right:Math.round(pr.right),w:Math.round(pr.width)}}));
```
`overflowPx > 0` is the failure. To find the culprit, walk the ancestor chain reporting
`scrollWidth > clientWidth` — the chain terminates at the offending element. Distinguish this **page-level**
overflow from the *intended* internal scrolling of `.overflow-x-auto` table wrappers
(`wrapper.scrollWidth > wrapper.clientWidth` while `de.scrollWidth == de.clientWidth` is the healthy state).

**Hero H1 overflow — recurring pattern to re-check after any hero typography change.** The enforcement
dossier template (`components/marketing/EnforcementDossierPage.tsx`, rendering `/eu-coverage` and all five
`/verticals/*`) has long unbroken hero words (`ENFORCEMENT.`, `STRUCTURALLY`). When the H1 has no mobile type
step-down, at ~390px it exceeds its column and pushes the whole document ~38px wider than the viewport with
the heading visibly clipped. This was fixed by adding `break-words` plus a mobile step
(`break-words text-4xl ... sm:text-5xl lg:text-7xl`). Because one component drives six routes, always sweep
**all six** and assert the breakpoint ladder is intact, not just that overflow is gone:
```js
const h1=document.querySelector('h1'), cs=getComputedStyle(h1), de=document.documentElement;
console.log(JSON.stringify({overflowPx:de.scrollWidth-de.clientWidth,
  h1cw:h1.clientWidth, h1sw:h1.scrollWidth, fontSize:cs.fontSize, overflowWrap:cs.overflowWrap}));
```
Expected steps: **36px** mobile / **48px** tablet (~804px) / **72px** desktop. Checking the computed
`fontSize` is what distinguishes "the fix works" from "the page merely got wider", and catches the opposite
regression where a mobile step-down leaks into tablet/desktop and shrinks the hero everywhere.

Expected mobile values (source of truth is `lib/frame.ts`: `top 96`, `bottom 120`, `bottomMobile 64`,
`desktopMin 1024` — assert against those constants, not hard-coded numbers, and note the chrome markup has
changed over time; as of the pricing-consolidation work the mobile controls live in `ChromeBars.tsx` as a
wordmark button `aria-label="Open navigation"` (LEFT nav overlay) plus a text `Menu` button (RIGHT utilities
overlay), and the RIGHT overlay's first item is `PRICING → /plans`):
- Top frame: **96px** (static, same as desktop)
- Bottom frame: **64px** (mobile collapses from the 120px desktop bar), CIVITAS wordmark **48px**
- Older layout — control bar: **48px**, positioned at `bottom: 120px` (floats above the 120px footer). Content area uses `pb-[168px]` on mobile (120 footer + 48 control bar) so nothing is clipped; `lg:pb-[120px]` on desktop where the control bar is hidden.
  - Background: `#f5f0e8` (Bone White) = `rgb(245, 240, 232)`
  - Border-top: 1px solid Sovereign Slate
  - Left icon: hamburger (Menu icon, 24px)
  - Right icon: 3-dot (MoreVertical icon, 24px)
  - Icon color: `rgba(53, 86, 99, 0.6)` (Sovereign Slate at 60%)
- Left nav: hidden
- Right rail: hidden

### Emulating `prefers-reduced-motion` (or any media feature) over CDP
There is no GUI path to this without opening devtools, so drive `Emulation.setEmulatedMedia` over the
debugger port (`29229`, sometimes `9222`). Two traps make this easy to get wrong:

1. **The override dies with the session.** As soon as the websocket that set it disconnects, Chrome reverts.
   A script that sets the media feature and exits will leave you measuring the *normal* branch while
   believing you tested reduced motion. Hold the socket open for the duration of the test and re-assert on
   `Page.frameNavigated` so it survives reloads.
2. **Node needs a flag.** On the Node in this environment (20.x) the global `WebSocket` is not enabled by
   default; `node script.mjs` fails with `ReferenceError: WebSocket is not defined`. Run
   `node --experimental-websocket script.mjs`.

Always confirm in-page before asserting anything:
```js
console.log(matchMedia('(prefers-reduced-motion: reduce)').matches); // must be true
```
Restore with `value: 'no-preference'` afterwards.

**What to expect for the Prague CTAs under reduced motion:** the buttons must stay *visible and usable* —
`anima` still applied (`CtaReveal.tsx` has no motion query), `::after` width ≈ the button's own width rather
than the ~2px collapsed rest state, gold `rgb(201, 162, 39)` border (white for `-bone`), 22px cross lines,
`opacity 1`. Note that the media-query block in `app/globals.css` targets `.prague-btn::after`
(specificity 0,1,1) while `.prague-btn.anima::after` (0,2,1) re-declares `transition`, so the higher
specificity wins and the draw animation is **not** actually suppressed — computed `transition-duration`
reads `0.3s`, not `0s`. Do not report a non-zero duration as a CTA failure; the user-facing requirement is
visibility/usability. Flag it only as an a11y polish item.

## Typography Verification (Montserrat-only, weight ceiling, ultra-thin wordmarks)
The brand directive may lock fonts to Montserrat weights 100–400 only (no bold/medium/semibold anywhere) with ultra-thin wordmarks. To verify computed styles WITHOUT opening devtools (keeps recordings clean), drive the already-running Chrome via its CDP endpoint (`http://localhost:29229`) from a Node script — `playwright`/`puppeteer` may not be installed, but Node 20+ has a global `WebSocket`, which is enough:
```js
// node /tmp/fontcheck.mjs
const list = await (await fetch('http://localhost:29229/json')).json();
const page = list.find(t => t.type==='page' && t.url.includes('localhost:3000')) || list.find(t=>t.type==='page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
const expr = `(() => {
  const els=[...document.querySelectorAll('body *')].filter(e=>(e.textContent||'').trim().length && e.offsetParent!==null);
  const bad=els.filter(e=>parseInt(getComputedStyle(e).fontWeight)>=500);
  const fams=new Set(els.slice(0,400).map(e=>getComputedStyle(e).fontFamily));
  const wm=document.querySelector('[aria-label="EXFCT"]');
  return JSON.stringify({badCount:bad.length, families:[...fams],
    wmChildren: wm?[...wm.querySelectorAll('*')].map(e=>getComputedStyle(e).fontWeight):[]});
})()`;
ws.onopen=()=>ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:expr,returnByValue:true}}));
ws.onmessage=m=>{const d=JSON.parse(m.data); if(d.id===1){console.log(d.result?.result?.value); ws.close(); process.exit(0);}};
setTimeout(()=>{console.log('TIMEOUT');process.exit(1);},8000);
```
Expected (weights 100–400 directive): `badCount: 0`; every family string is `Montserrat...` (no Times/Hanken/Courier/serif/monospace); wordmark glyph weights all `100`/`200`. Note: `next/font` only loading weights 100–400 means even a stray `font-bold` class cannot render >400 — but still assert `badCount:0` at runtime to catch inline `fontWeight` styles. Reminder: a monospace ban breaks column alignment in terminal/`<pre>` panels — that is an expected tradeoff, flag it rather than reverting.

## Slider frame-count check
For the SplitSlider, the bottom-right counter (`NN/MM`) reveals the total frame count. To assert an exact count (e.g. 8, not a stale 9), press `ArrowDown` past the last frame and confirm the counter caps (does not wrap or advance). Slide order/labels are readable from the button `aria-label`s (`Go to slide N: THE X`) in the DOM without navigating.

## Interactive Testing

### Hamburger (left icon in control bar)
- Click opens full-screen nav overlay (z-index 44)
- Since RFT-144 the overlay mirrors the desktop **four grouped blocks** (Core Infrastructure / Vertical Enforcement / Ecosystem & Intel / Governance & Access), NOT a flat link list.
- **Mobile Verticals is a single hub link → `/verticals`** (the 5 sector sub-links are NOT expanded inline on mobile). Clicking it navigates to the Verticals hub and closes the overlay.
- Clicking any nav link closes the overlay (and navigates)
- Clicking the overlay **backdrop** (empty space outside the centered `<nav>` column) closes it; clicks inside `<nav>` do NOT close it (stopPropagation)
- Hamburger icon changes to X when overlay is open

### 3-Dot Menu (right icon in control bar)
- Click opens identity dropdown above the button
- Dropdown contains: LOGIN (href=/login)
- Dropdown background: Bone White `#f5f0e8`
- Only one menu open at a time (opening one closes the other)
- **Click-outside closes it**: a `mousedown` listener + `identityRef` closes the dropdown when clicking anywhere outside. Verify by opening ⋮ then clicking the page body — the LOGIN link should disappear from the DOM.

## Route reconciliation (single global template)
SINCE the sovereign-template consolidation there is ONE template: `GlobalFrame` wraps every route. `app/(marketing)/layout.tsx` is a pass-through (adds no chrome). There is no per-route exclusion list anymore (`lib/routes.ts` was deleted). `/resources` and `/interceptor` render inside GlobalFrame like every other interior page.
- Verify: on `/product`, click DEPLOY (`/plans` — `/pricing` is retired and 308-redirects to `/plans`; there should be zero `/pricing` hrefs anywhere) / COMPLIANCE / WHY EXFCT / RESOURCES — the SAME GlobalFrame chrome (top EXFCT bar, left nav with item highlighted, right Access Rail) must persist.

### Homepage `/` frame + frameless intro (RFT-155 / NVC-001)
The homepage `/` (immersive SplitSlider) is `isHome` in `GlobalFrame.tsx`: it renders the universal top/bottom rails (EXFCT + CIVITAS wordmark bars) but NOT the left/right word-strips, and reserves the rail clearance (`pt-[96px] pb-[64px] lg:pb-[120px]`, `height:100svh`) so the slider renders WITHIN the rails.
- The ONLY frameless surface is the **intro animation** (`Preloader.tsx`), which toggles the `rft-hero-intro` body class (hides both bars via opacity in `ChromeBars.tsx`) while the letters play, then removes it on exit so the rails fade in for the slider and all subsequent pages. `SplitSlider` must NOT set `rft-hero-intro` (that was the RFT-158 bug that left the whole slider frameless).
- **Capturing the frameless intro reliably:** a hard browser reload of `/` holds the previous page's paint until first paint, so it's hard to land on the Preloader letters. Instead, from an interior page (e.g. `/product`) click the top-bar EXFCT wordmark — this client-side nav remounts `Home` → `Preloader` and the letters appear instantly; screenshot ~0.3s after the click. Then wait ~2s and the rails fade back in with the slider visible.

#### Side rails are conditional on the home *view*, not just the path
`GlobalFrame.tsx` has a `SideRails` consumer that returns `null` only when `pathname === '/' && view === 'deck'`
(`view` from `HomeViewContext`); every other surface renders both `SovereignNav` (`.rft-leftrail`) and
`AccessRail` (`.rft-rightrail`). Consequences when testing:
- On home **DECK** the rails are **absent from the DOM** (`querySelectorAll('.rft-leftrail').length === 0`) — do
  NOT assert on `display:none` here, that check silently passes for the wrong reason. On home **EXECUTIVE** and
  all static pages the rails exist with computed `display:block` at >=1024px.
- Toggle views via the sub-bar `DECK`/`EXECUTIVE` buttons in `SubBar.tsx` (they expose `data-active="true"`).
  On home these are `<button>`s; on interior pages the same labels render as `<a href="/">`.
- **Forcing a fresh first visit:** `HomeViewProvider` defaults to `deck` for SSR and switches to `executive` in a
  post-mount `useEffect` if `localStorage['rtfct-visited']` exists (writing the key when it does not). So the key
  gets set *during* the very first load while the view stays `deck`. To re-test the deck landing you must
  `localStorage.removeItem('rtfct-visited')` and *then* reload — otherwise home comes up in Executive.
- Rail geometry at desktop: 54px wide (`lib/frame.ts` `left`/`right`), left at `left:0`, right flush to
  `document.documentElement.clientWidth`. On a page **with a vertical scrollbar** the right rail sits at
  e.g. `1531..1585` while `innerWidth` is 1600 — compare against `clientWidth`, not `innerWidth`, or you will
  report a false 15px offset. Static-page inset is `.rft-content` `margin-left/right: 54px` (collapses to 0 below 1024px).


### Top-bar logo
Wrapped in `<Link href="/">` — clicking the EXFCT wordmark navigates to `/`.

### Right-rail hover (desktop)
Access/provenance links use pure CSS `hover:text-[#e6ce7e]`. Hovered link computes `rgb(230,206,126)` (#e6ce7e gold); resting provenance links are Bone White at 60% `rgba(245,240,232,0.6)`; color self-resets on mouse-out (no stuck JS hover).

## Clicking small targets: convert CSS px to tool coordinates correctly
The computer-use tool's coordinate space (1024x768) maps to the **whole screen**, not the page viewport, so a
CSS-pixel rect must be offset by the browser chrome height before scaling. Getting this wrong is a silent
off-by-one-element error on tight controls like the SplitSlider's ~11px-spaced dot column (clicking "slide 5"
lands on slide 4). Compute it in-page:
```js
const off = window.outerHeight - window.innerHeight;      // browser chrome above the viewport (~87px here)
const sx = 1024/window.screen.width, sy = 768/window.screen.height;
const r = el.getBoundingClientRect();
console.log([Math.round((r.left+r.width/2)*sx), Math.round(((r.top+r.height/2)+off)*sy)]);
```
Always verify the click landed on the intended element (e.g. read back the slider counter / `aria-label`)
rather than assuming.

## Navigation: prefer in-page links over the Chrome omnibox
Typing a URL into the omnibox can silently fail to commit on this box — the text and suggestion row appear, but
Enter (and even clicking the suggestion) leaves the page on the previous URL. Confirm the routes serve first
(`curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/<path>`), then navigate through the UI, which is
better evidence for recordings anyway:
- `/plans` → sub-bar `PLANS` link; `/commit` → a plan card's `SELECT` button (lands on `/commit?plan=...`).
- `/product/interceptor`, `/jurisdictions`, `/resources/whitepapers` → the `☰ MENU` System Console overlay
  (tabs PRODUCT / JURISDICTIONS / RESOURCES → "Interceptor US" / "All Jurisdictions" / "White Papers").
- Home → the sub-bar `EXFCT` link.

## Key Files
- `components/GlobalFrame.tsx` — main frame layout component
- `components/HomeViewContext.tsx` — home `deck`/`executive` view state + `rtfct-visited` first-visit logic
- `components/SubBar.tsx` — DECK / EXECUTIVE view toggle buttons
- `components/SovereignNav.tsx` / `components/AccessRail.tsx` — `.rft-leftrail` / `.rft-rightrail`
- Responsive breakpoint: `lg:` (1024px) via Tailwind
- Mobile classes: `lg:hidden` for control bar, `hidden lg:block` for left nav, `hidden lg:flex` for right rail

## Devin Secrets Needed
None — testing is against localhost dev server with no auth required.
