export interface Slide {
  id: number;
  label: string;
  headline: string;
  body: string;
  cta: {
    text: string;
    href: string;
  };
  panel: {
    type: "image" | "inline";
    asset?: string;
    component?: string;
  };
}

export const slides: Slide[] = [
  {
    id: 1,
    label: "THE COMPLIANCE DIVIDE",
    headline: "The Era of Aspirational Governance is Over.",
    body: `Colorado SB 26-189, Texas TRAIGA, and California's AB 2013 have closed the window for "reasonable effort." If your AI governance isn't architectural, it's insufficient.`,
    cta: {
      text: "Calculate Your Risk",
      href: "/risk",
    },
    panel: {
      type: "image",
      asset: "broken gavel or compliance report with red stamp",
    },
  },
  {
    id: 2,
    label: "THE STRUCTURAL LAYER",
    headline: "We Built the Structural Layer for AI Compliance.",
    body: `RTFCT's cryptographic substrate turns compliance from a suggestion into a mathematical certainty.`,
    cta: {
      text: "See How It Works",
      href: "/product",
    },
    panel: {
      type: "image",
      asset: "3D structural render",
    },
  },
  {
    id: 3,
    label: "WE USE IT OURSELVES",
    headline: "We Use RTFCT Ourselves.",
    body: "Every AI interaction on this site is logged by RTFCT - because we live by our own standards.",
    cta: {
      text: "See Our Transparency Report",
      href: "/transparency",
    },
    panel: {
      type: "image",
      asset: "RTFCT dashboard screenshot with Verified watermark",
    },
  },
  {
    id: 4,
    label: "BUILT IN SEQUENCE",
    headline: "The roadmap is not a wish list. It is a build order.",
    body: "Clearance Core enforces US state AI laws beginning July 2026. Vertical Interceptors for Legal, HIPAA, Financial, and HR ship next. Clearance Federal and Clearance EU are on the 12-18 month horizon. As new state laws pass, Core updates. Your price does not.",
    cta: {
      text: "See the Full Roadmap",
      href: "/roadmap",
    },
    panel: {
      type: "inline",
      component: "three-column grid, column headers in #355663 labeled NOW / NEAR / HORIZON in #e6ce7e, items in white on #090909, columns separated by 1px #e6ce7e rule",
    },
  },
  {
    id: 5,
    label: "ENFORCEMENT BY INDUSTRY",
    headline: "State law is the floor. Your industry is the enforcement layer.",
    body: "Clearance Core covers all applicable US state AI laws beginning July 2026. Each vertical is pre-built, RTFCT-maintained, and cryptographically enforced. Stack what you need. Pay for what you use.",
    cta: {
      text: "Explore Verticals",
      href: "/verticals",
    },
    panel: {
      type: "inline",
      component: "five-row table, vertical names in #e6ce7e, regulatory scope in white/70, status badge in #355663 (LAUNCHING JULY 2026) or outlined (COMING SOON). Verticals: Legal, HIPAA, Financial, HR, Federal",
    },
  },
  {
    id: 6,
    label: "DEPLOY IN HOURS",
    headline: "Deploy in Hours, Not Months.",
    body: "No agents to install. An OpenAI-compatible edge gateway: change one base URL.",
    cta: {
      text: "Developer Docs",
      href: "/docs",
    },
    panel: {
      type: "image",
      asset: "code snippet terminal output",
    },
  },
  {
    id: 7,
    label: "JOIN THE REVOLUTION",
    headline: "Join the Compliance Revolution.",
    body: "Be among the first to deploy RTFCT - and shape the future of AI governance.",
    cta: {
      text: "Apply for Vanguard Access",
      href: "/vanguard",
    },
    panel: {
      type: "image",
      asset: "launch visual",
    },
  },
  {
    id: 8,
    label: "THE WINDOW IS CLOSING",
    headline: "The Compliance Window is Closing.",
    body: `Colorado's SB 26-189 lands January 1, 2027. Texas and California are already here. Are you ready?`,
    cta: {
      text: "Get a Compliance Audit",
      href: "/contact",
    },
    panel: {
      type: "image",
      asset: "countdown or closing door",
    },
  },
];