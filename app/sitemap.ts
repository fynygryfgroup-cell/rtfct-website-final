import type { MetadataRoute } from "next"
import { getBlogPageCount, getBlogPosts, getDocketEntries, getVerticals, getWebinars, getWhitepapers } from "@/lib/content"

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rtfct.net").replace(/\/$/, "")

// All publicly crawlable routes. Utility/redirect-only paths (e.g. /demo) and
// internal test pages are intentionally excluded.
const ROUTES = [
  "/",
  "/product",
  "/vision",
  "/plans",
  "/licensing",
  "/engagement",
  "/verticals",
  "/verticals/finance",
  "/verticals/healthcare",
  "/verticals/legal",
  "/verticals/government",
  "/verticals/hr",
  "/roadmap",
  "/coverage",
  "/eu-coverage",
  "/exposure",
  "/clearance",
  "/resources",
  "/why-rtfct",
  "/contact",
  "/vanguard",
  "/product/rtfct",
  "/product/vlt",
  "/product/clearance",
  "/product/roadmap-2-boundary",
  "/product/white-label",
  "/zero-contact",
  "/how-to/onboarding",
  "/how-to/portal",
  "/how-to/integration-path",
  "/how-to/civitas-gaas-vs-saas",
  "/how-to/provisioning",
  "/evidence-docket",
  "/docket",
  "/changelog",
  "/supermenu",
  "/login",
  "/privacy",
  "/terms",
  "/cancellation",
  "/safe-harbor",
  "/founder-pass",
]

// Resource routes are derived from the canonical markdown under /content.
function resourceRoutes(): string[] {
  const routes = ["/resources/whitepapers", "/resources/industry", "/resources/webinars", "/resources/blog"]
  routes.push(...getWhitepapers().map((paper) => `/resources/whitepapers/${paper.slug}`))
  routes.push(...getVerticals().map((vertical) => `/resources/industry/${vertical.slug}`))
  routes.push(...getWebinars().map((webinar) => `/resources/webinars/${webinar.slug}`))
  routes.push(...getBlogPosts().map((post) => `/resources/blog/${post.slug}`))
  for (let page = 2; page <= getBlogPageCount(); page += 1) routes.push(`/resources/blog/page/${page}`)
  routes.push(...getDocketEntries().map((entry) => `/docket/${entry.slug}`))
  return routes
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [...ROUTES, ...resourceRoutes()].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }))
}
