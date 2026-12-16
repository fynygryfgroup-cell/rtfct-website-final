import React from "react"
import CTAButton from "./CTAButton"

interface PricingCardProps {
  tier: string
  price: string
  period?: string
  description: string
  features: string[]
  ctaLabel: string
  ctaHref?: string
  highlighted?: boolean
  className?: string
}

export default function PricingCard({
  tier,
  price,
  period = "/mo",
  description,
  features,
  ctaLabel,
  ctaHref,
  highlighted = false,
  className = "",
}: PricingCardProps) {
  return (
    <div
      className={`flex flex-col p-6 border ${
        highlighted
          ? "border-prague-gold bg-prague-obsidian"
          : "border-prague-slate/30 bg-prague-obsidian"
      } ${className}`}
    >
      {/* Tier name */}
      <span className="font-montserrat text-[10px] uppercase tracking-[0.15em] text-prague-gold">
        {tier}
      </span>

      {/* Price */}
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-montserrat text-[36px] text-prague-bone">{price}</span>
        {period && (
          <span className="font-montserrat text-[14px] font-light text-prague-bone/50">
            {period}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="mt-3 font-montserrat text-[14px] font-light leading-[1.7] text-prague-bone/60">
        {description}
      </p>

      {/* Divider */}
      <div className="mt-5 mb-5 h-[1px] bg-prague-slate/25" />

      {/* Features */}
      <ul className="flex-1 space-y-3 mb-6">
        {features.map((feature, i) => (
          <li
            key={i}
            className="flex items-start gap-2 font-montserrat text-[13px] font-light text-prague-bone/70"
          >
            <span className="mt-1 w-[6px] h-[6px] rounded-full bg-prague-gold flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <CTAButton href={ctaHref}>
        {ctaLabel}
      </CTAButton>
    </div>
  )
}
