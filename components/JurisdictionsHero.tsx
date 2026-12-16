// Jurisdictions above-the-fold — single-column, centered, no imagery. Pure
// presentational markup so the opening slider's §3 "torn photograph" transition
// can clone it into its two panels and hand off seamlessly.
export default function JurisdictionsHero() {
  return (
    <section className="rft-jx-hero">
      <div className="rft-jx-copy-inner">
        <p className="rft-jx-eyebrow">The Global Patchwork</p>
        <h1 className="rft-jx-headline">Six Jurisdictional Regimes</h1>
        <p className="rft-jx-subhead">
          EU AI Act. US federal rules. Fifty state laws. No two are the same — and none of them
          wait. This is the regulatory landscape, and how EXFCT unifies compliance across it.
        </p>
        <div className="rft-jx-cta-row">
          <a href="/exposure" className="prague-btn">
            <span className="a-btn-line" />
            Calculate Risk
          </a>
          <a href="/coverage" className="prague-btn-bone">
            <span className="a-btn-line" />
            Regulatory Feed
          </a>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
    </section>
  )
}

const HERO_CSS = `
.rft-jx-hero{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;width:100%;min-height:calc(100vh - 216px);background:#050505;padding:96px 32px;}
.rft-jx-copy-inner{width:100%;max-width:64rem;}
.rft-jx-eyebrow{font-family:var(--font-montserrat),Montserrat,sans-serif;color:#C9A227;font-size:0.875rem;font-weight:300;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.5rem;}
.rft-jx-headline{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.08;font-size:clamp(2.5rem,5vw,4rem);margin-bottom:1.5rem;}
.rft-jx-subhead{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:rgba(255,255,255,0.7);line-height:1.6;font-size:clamp(1rem,1.35vw,1.25rem);max-width:48rem;margin:0 auto 2rem;}
.rft-jx-cta-row{display:flex;flex-direction:column;gap:1rem;justify-content:center;}
.rft-jx-cta{display:inline-block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;color:#C9A227;border:1px solid #C9A227;padding:16px 28px;text-align:center;transition:background-color 300ms ease-in-out,color 300ms ease-in-out,border-color 300ms ease-in-out;}
.rft-jx-cta:hover,.rft-jx-cta:focus-visible{background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rft-jx-cta-muted{color:rgba(255,255,255,0.7);border-color:rgba(255,255,255,0.25);}
@media (min-width:640px){
  .rft-jx-cta-row{flex-direction:row;}
}
`
