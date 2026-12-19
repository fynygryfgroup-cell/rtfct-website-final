"use client";

import React, { useEffect, useState } from "react";

export type FunnelStageKey =
  | "plans"
  | "options"
  | "confirm"
  | "msa"
  | "pay"
  | "portal";

const STAGES: Array<{
  key: FunnelStageKey;
  label: string;
  siteHref: (q: string) => string;
  connectHref: (q: string) => string;
}> = [
  {
    key: "plans",
    label: "PLANS",
    siteHref: (q) => `/plans${q}`,
    connectHref: (q) => `https://exfct.com/plans${q}`,
  },
  {
    key: "options",
    label: "OPTIONS",
    siteHref: (q) => `/plans/capabilities${q}`,
    connectHref: (q) => `https://exfct.com/plans/capabilities${q}`,
  },
  {
    key: "confirm",
    label: "CONFIRM",
    siteHref: (q) => `https://connect.exfct.com/order${q}`,
    connectHref: (q) => `/order${q}`,
  },
  {
    key: "msa",
    label: "MSA",
    siteHref: (q) => `https://connect.exfct.com/order${q}`,
    connectHref: (q) => `/order${q}`,
  },
  {
    key: "pay",
    label: "PAY",
    siteHref: (q) => `https://connect.exfct.com/checkout${q}`,
    connectHref: (q) => `/checkout${q}`,
  },
  {
    key: "portal",
    label: "PORTAL",
    siteHref: () => "https://portal.exfct.com",
    connectHref: () => "https://portal.exfct.com",
  },
];

export function SevenStageMenuBar(props: {
  activeStage: FunnelStageKey;
  mode: "site" | "connect";
  hairlineColor?: string;
  search?: string;
}): React.JSX.Element {
  const [clientSearch, setClientSearch] = useState("");
  const hairline = props.hairlineColor ?? "#1A1A1A";

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sync = () => setClientSearch(window.location.search);
    sync();
    window.addEventListener("popstate", sync);
    const interval = window.setInterval(sync, 250);
    return () => {
      window.removeEventListener("popstate", sync);
      window.clearInterval(interval);
    };
  }, []);

  const query = props.search !== undefined ? props.search : clientSearch;

  return (
    <div
      className="exfct-funnel-stages"
      role="navigation"
      aria-label="Funnel stages"
    >
      {STAGES.map((stage) => {
        const isActive = stage.key === props.activeStage;
        const href =
          props.mode === "site"
            ? stage.siteHref(query)
            : stage.connectHref(query);

        return (
          <a
            key={stage.key}
            href={href}
            aria-current={isActive ? "step" : undefined}
            className={`exfct-funnel-stage${isActive ? " exfct-funnel-stage-active" : ""}`}
            style={{ borderRightColor: hairline }}
          >
            {stage.label}
          </a>
        );
      })}
    </div>
  );
}
