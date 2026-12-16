/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/product/interceptor', destination: '/product/clearance', permanent: true },
      { source: '/product/rtfct', destination: '/product/exfct', permanent: true },
      { source: '/why-rtfct', destination: '/why-exfct', permanent: true },
      { source: '/verticals/human-resources', destination: '/verticals/hr', permanent: true },
      { source: '/resources/blog/rtfct-saves-you-10x-4000x-its-cost', destination: '/resources/blog/exfct-saves-you-10x-4000x-its-cost', permanent: true },
      { source: '/resources/blog/most-ai-compliance-tools-fail-rtfct-fixes', destination: '/resources/blog/most-ai-compliance-tools-fail-exfct-fixes', permanent: true },
      { source: '/resources/blog/real-time-policy-enforcement-rtfcts-interceptor-works', destination: '/resources/blog/real-time-policy-enforcement-exfcts-interceptor-works', permanent: true },
      { source: '/interceptor', destination: '/clearance', permanent: true },
      {
        source: '/product/roadmap-3-civitas-heart',
        destination: '/product',
        permanent: true,
      },
      {
        source: '/compliance',
        destination: '/coverage',
        permanent: true,
      },
      {
        source: '/pricing',
        destination: '/plans',
        permanent: true,
      },
      {
        source: '/checkout',
        destination: '/plans',
        permanent: true,
      },
      {
        source: '/demo',
        destination: '/contact',
        permanent: false,
      },
      {
        source: '/white-label',
        destination: '/licensing',
        permanent: false,
      },
      {
        source: '/legal',
        destination: '/terms',
        permanent: false,
      },
      // Contract documents are not published. Anything that used to serve the
      // MSA, SLA, or WLA lands on the plans page instead of a 404.
      {
        source: '/msa',
        destination: '/plans',
        permanent: false,
      },
      {
        source: '/sla',
        destination: '/plans',
        permanent: false,
      },
      {
        source: '/wla',
        destination: '/plans',
        permanent: false,
      },
      {
        source: '/checkout/msa',
        destination: '/plans',
        permanent: false,
      },
      {
        source: '/how-to/sample-:doc(msa|sla|wla)',
        destination: '/plans',
        permanent: false,
      },
      // Direct .pdf links resolve to the HTML page, which carries the download CTA.
      {
        source: '/resources/whitepapers/:slug.pdf',
        destination: '/resources/whitepapers/:slug',
        permanent: true,
      },
      {
        source: '/resources/webinars/:slug.pdf',
        destination: '/resources/webinars/:slug',
        permanent: true,
      },
      {
        source: '/resources/blog/:slug.pdf',
        destination: '/resources/blog/:slug',
        permanent: true,
      },
      {
        source: '/resources/case-studies',
        destination: '/resources/industry',
        permanent: true,
      },
      {
        source: '/resources/industry/:slug.pdf',
        destination: '/resources/industry/:slug',
        permanent: true,
      },
    ]
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') return []
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https:",
              "connect-src 'self' https://helix.fynygryfgroup.com",
              "frame-src 'self' https://player.vimeo.com https://www.youtube-nocookie.com",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig