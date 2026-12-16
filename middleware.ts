import { NextResponse, type NextRequest } from "next/server"

// Legacy RTFCT domains 301 to exfct.com (path and query kept).
const LEGACY_HOSTS = new Set(["rtfct.net", "www.rtfct.net"])

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase()
  if (LEGACY_HOSTS.has(host)) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://exfct.com")
    return NextResponse.redirect(target, 301)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/|assets/|fonts/|favicon|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)"],
}
