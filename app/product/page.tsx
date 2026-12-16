import ProductSections from '@/components/ProductSections'
import { Button } from '@/components/standard'
import { PageBanner } from '@/components/templates'

export default function ProductPage() {
  return (
    <main className="bg-[#050505] font-montserrat text-white">
      <PageBanner
        size="section"
        eyebrow="The EXFCT Platform"
        title="The infrastructure that makes AI accountability real"
        tagline="Clearance Gateway capture · Verified ledger · Tamper-evident artifacts"
        actions={
          <>
            <Button href="#suite">Review the full suite</Button>
            <Button href="/plans" secondary>See plans</Button>
          </>
        }
      />
      <div id="suite">
        <ProductSections />
      </div>
    </main>
  )
}
