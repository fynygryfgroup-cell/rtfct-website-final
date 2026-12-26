// Server-side client for the CIVITAS GROUP LLC Connect onboarding orchestrator.
//
// exfct.com is the only customer-facing surface: it captures the plan and
// contact details, then Connect owns the contract-first sequence
// (sign -> invoice -> provision). The bearer token never reaches the browser,
// so the /commit UI talks to same-origin API routes that proxy to Connect.

const DEFAULT_CONNECT_BASE_URL = "https://connect.exfct.com"

export interface OnboardingConfig {
  baseUrl: string
  token: string
}

export function onboardingConfig(): OnboardingConfig | null {
  const token = process.env.CONNECT_BEARER_TOKEN?.trim() || process.env.BEARER_TOKEN?.trim()
  if (!token) return null
  const baseUrl = (process.env.CONNECT_BASE_URL?.trim() || DEFAULT_CONNECT_BASE_URL).replace(/\/+$/, "")
  return { baseUrl, token }
}

export async function connectFetch(
  cfg: OnboardingConfig,
  path: string,
  init: RequestInit = {}
): Promise<Response> {
  return fetch(`${cfg.baseUrl}${path}`, {
    ...init,
    headers: {
      ...(init.headers as Record<string, string> | undefined),
      Authorization: `Bearer ${cfg.token}`,
    },
  })
}
