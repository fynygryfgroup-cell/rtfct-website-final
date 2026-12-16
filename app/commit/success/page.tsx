import { PageBanner } from '@/components/templates'
import Link from "next/link"

const GOLD = "#C9A227"

// Terminal success page for the commit funnel (RFT-159). Replaces the dead-end
// redirect to connect.exfct.net/start while the Connect backend (RFT-98) is
// being deployed, so the funnel always lands somewhere working.
export default function CommitSuccessPage() {
  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow="Onboarding" title="Commitment received." />
      <div className="mx-auto text-center max-w-xl px-6 pt-12 pb-24">
        <p className="text-sm text-[#F0F0F0]/70 mb-4">
          Your invoice is being generated and your environment provisioned. Your
          access credentials and Master Services Agreement will arrive by email
          shortly.
        </p>
        <p className="text-sm text-[#F0F0F0]/70 mb-12">
          You may close this window — provisioning continues in the background.
        </p>

        <div
          className="p-6 mb-12 text-left"
          style={{ background: "#050505", border: "1px solid rgba(255,255,255,0.5)" }}
        >
          <p className="text-[12px] uppercase tracking-[0.1em] mb-2" style={{ color: GOLD }}>
            What happens next
          </p>
          <ol className="text-sm text-[#F0F0F0]/80 space-y-2 list-decimal list-inside">
            <li>Invoice issued to your work email.</li>
            <li>Dedicated single-tenant vault initialized.</li>
            <li>Onboarding link delivered once payment is confirmed.</li>
          </ol>
        </div>

        <Link href="/" className="text-sm underline" style={{ color: GOLD }}>
          Return to exfct.net
        </Link>
      </div>
    </main>
  )
}
