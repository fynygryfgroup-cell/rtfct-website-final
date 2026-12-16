// Server-side provisioning helpers shared by the same-origin checkout /
// founder-pass / connect API route handlers (RFT-159).
//
// The marketing funnel forwards leads to the n8n provisioning workflow, which
// creates the tenant and (via Lago) the invoice. Historically the browser
// posted straight to n8n using a NEXT_PUBLIC_ webhook, which meant the URL was
// baked into the client bundle and submissions silently no-oped whenever the
// build-time env var was unset. These helpers move that call server-side so
// capture is reliable and same-origin (CSP `connect-src 'self'`).

// Default n8n instance (CSP-allowed host, verified reachable). A deployment may
// override it with the server-only `N8N_WEBHOOK_URL`, or the legacy public var.
const DEFAULT_WEBHOOK_BASE = "https://helix.fynygryfgroup.com/webhook"

/** Resolve the n8n webhook base URL, trailing slash stripped. */
export function resolveWebhookBase(): string {
  const raw =
    process.env.N8N_WEBHOOK_URL ||
    process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ||
    DEFAULT_WEBHOOK_BASE
  return raw.replace(/\/+$/, "")
}

/**
 * Forward a lead / provisioning payload to an n8n webhook path.
 * Best-effort: network failures are swallowed so a flaky relay never breaks
 * the funnel, but the boolean lets the caller surface a soft warning.
 */
export async function forwardToN8n(
  path: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; status: number }> {
  const url = `${resolveWebhookBase()}/${path.replace(/^\/+/, "")}`
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    return { ok: res.ok, status: res.status }
  } catch {
    return { ok: false, status: 0 }
  }
}

/** Minimal shape of a checkout / lead submission body. */
export interface LeadBody {
  company?: unknown
  email?: unknown
  firstName?: unknown
  lastName?: unknown
  [key: string]: unknown
}

/** True when the required identity fields are present and non-empty strings. */
export function hasRequiredLeadFields(body: LeadBody): boolean {
  return ["company", "email", "firstName", "lastName"].every(
    (k) => typeof body[k] === "string" && (body[k] as string).trim().length > 0
  )
}

// Canonical Master Services Agreement excerpt served by /api/connect/msa. Kept
// in sync with the downloadable sample at /how-to/sample-msa.
export const MSA = {
  title: "Master Services Agreement (Sample)",
  party: "CIVITAS GROUP LLC (d/b/a EXFCT)",
  sections: [
    {
      heading: "Services",
      body: "CIVITAS GROUP LLC (doing business as EXFCT) provides the EXFCT structural compliance substrate, including inference-time enforcement (the Clearance) and the Verified Ledger Technology (VLT) evidence ledger, as further described in an applicable Order.",
    },
    {
      heading: "Evidence & Retention",
      body: "EXFCT records tamper-evident, cryptographically-signed artifacts of AI interactions and retains them for a minimum of 1,095 days, in the Customer's dedicated single-tenant vault.",
    },
    {
      heading: "Data Ownership",
      body: "Customer retains all right, title, and interest in Customer Data and the evidentiary records generated on its behalf. EXFCT processes such data solely to provide the Services.",
    },
    {
      heading: "Term & Termination",
      body: "Effective dates, fees, and remedies are defined in the executed agreement referencing the selected plan.",
    },
    {
      heading: "Notice",
      body: "This excerpt is provided for illustration. The current executed Master Services Agreement governs the contractual relationship.",
    },
  ],
} as const
