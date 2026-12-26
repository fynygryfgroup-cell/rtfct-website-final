---
name: testing-vanguard-form
description: Test the Vanguard (/vanguard) and Contact (/contact) marketing forms end-to-end — same-origin /api/webhook-proxy forwarding, payload/source routing, success/error UX, and tertiary mailto fallback. Use when verifying either lead form or the n8n webhook proxy.
---

# Testing the Vanguard + Contact Forms

Both marketing forms now POST **same-origin** to `/api/webhook-proxy`
(`app/api/webhook-proxy/route.ts`, edge runtime), which forwards **server-side** to the
n8n relay via `forwardToN8n` in `lib/provisioning.ts`. This bypasses the old
browser-side mixed-content/CSP problems (see RFT-95 / PR #75).

- `/vanguard` (`app/(marketing)/vanguard/page.tsx`, `"use client"`) → posts
  `{ path:"rtfct-vanguard", source:"/vanguard", form_data:{...} }`.
- `/contact` (`app/(marketing)/contact/page.tsx`) → posts
  `{ path:"rtfct-vanguard", source:"/contact", ...formData }` (name/email/org/message).
- The proxy **allowlists only `rtfct-vanguard`**, strips the `path` field, adds a server
  `timestamp`, then forwards to `${webhookBase}/rtfct-vanguard`. Returns **200** on
  upstream 2xx, **502** on upstream non-2xx/network error, **400** on invalid JSON or
  unknown path.
- Webhook base resolution order (server-side): `N8N_WEBHOOK_URL` →
  `NEXT_PUBLIC_N8N_WEBHOOK_URL` → default `https://helix.fynygryfgroup.com/webhook`.

## Local setup (mock the relay — preferred, no secrets)
Because the proxy reads the base **server-side**, set `N8N_WEBHOOK_URL` (not the
`NEXT_PUBLIC_` one, though either works) so the mock is used:

1. Mock n8n on port 5999: a tiny Node HTTP server that logs/captures the POST body to a
   file for `POST /webhook/rtfct-vanguard` and returns `{ "ok": true }` (200). Make the
   failure case toggle-able (e.g. return 500 when a flag file exists) so you can test the
   fallback. No CORS handling is needed — the browser only ever talks to the same-origin
   Next.js route; only the server dials the mock.
2. `N8N_WEBHOOK_URL=http://localhost:5999/webhook npm run dev`
3. Fast server-layer sanity check before touching the browser:
   - `curl -XPOST localhost:3000/api/webhook-proxy -H 'Content-Type: application/json' -d '{"path":"rtfct-vanguard","source":"/contact","name":"x"}'` → 200, mock captures body with `path` stripped + `timestamp` added.
   - `curl ... -d '{"path":"evil"}'` → 400 (not forwarded).

## Live endpoint testing (deployed Cloudflare Pages preview)
Use the PR's **per-deployment** preview URL (`https://<hash>.rtfct-website.pages.dev/vanguard`)
from the Cloudflare Pages bot comment; branch aliases can lag behind the newest build.
Since the form is now same-origin, `connect-src 'self'` already covers it — no webhook
origin needs to be in CSP anymore. The real relay must be reachable from the Cloudflare
edge (use the HTTPS tunnel `https://helix.fynygryfgroup.com/webhook`, not raw `:5678`).

## What to verify (adversarial)
- **Happy path (/vanguard)**: fill all fields, ≥1 framework, all 3 selects → success panel
  reads `APPLICATION RECEIVED.` AND the mock capture shows a POST to
  `/webhook/rtfct-vanguard` with `source:"/vanguard"`, `form_data` containing every field
  (`regulatoryFrameworks` as an array), an ISO `timestamp`, and **no `path` key**.
  Inspecting the captured upstream payload (not just the success screen) is what proves the
  proxy actually forwarded correctly.
- **Relay failure / fallback (/vanguard)**: force the mock to 500 → proxy returns 502 →
  error UI `ERROR · Submission failed. …` plus tertiary link
  `Still stuck? Email your application to info@exfct.com`
  (`href=mailto:info@exfct.com?subject=EXFCT%20Vanguard%20Application`). Confirm via the
  mock log that the POST was actually received (fallback fires on a real upstream failure).
- **Contact form (/contact)**: fill name/email/org/message → `Message transmitted.` AND
  mock capture shows `source:"/contact"` + fields, no `path` key. Its fallback mailto
  includes a body with the form data.
- **Empty submit blocked**: native validation (`required`) blocks and no POST reaches the mock.
- **Fallback links preserved**: Nextcloud secure form
  `https://cloud.rtfct.net/apps/forms/s/R8r7mc2rNiDTz3gwXPpAGodW` (target=_blank).

## Gotchas
- Filling the /vanguard form: the field vertical layout shifts with scroll position, so a
  set of hardcoded click coordinates from one scroll offset will MISS after a reload. After
  clicking, verify the field's DOM `text="..."`/`selectedindex` in the annotated DOM before
  submitting; refill if empty. Prefer scrolling so the whole form (text inputs → SUBMIT) is
  in one viewport, then fill top-to-bottom.
- The computer-use `type` action sometimes drops the leading char or `@` in emails. Verify
  the DOM value; if mangled, `triple_click` and retype before submitting (email regex
  `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` will reject a bad address and derail the happy path).
- Native `<select>`: click to open, then click the option row; re-screenshot to confirm.
- On a Next.js dev restart the browser tab may reset to a blank page — just re-navigate.

## Devin Secrets Needed
None for local mock testing (no auth). Live-endpoint testing needs the n8n relay on helix
to be reachable; the Cloudflare Pages env var (`NEXT_PUBLIC_N8N_WEBHOOK_URL` /
`N8N_WEBHOOK_URL`) must be set post-deploy for production forwarding.
