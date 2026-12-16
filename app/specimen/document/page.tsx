import { Button, Contents, Document } from '@/components/standard'

const SECTIONS = [
  ['scope', 'Scope'],
  ['services', 'Services'],
  ['fees', 'Fees and payment'],
  ['liability', 'Limitation of liability'],
  ['term', 'Term and termination'],
] as const

export default function SpecimenDocument() {
  return (
    <Document
      eyebrow="Template T3 · Document"
      title="Master services agreement"
      tagline="Effective July 1, 2026 · CIVITAS GROUP LLC d/b/a EXFCT"
      actions={<Button href="/downloads/msa.pdf" secondary>Download PDF</Button>}
      rail={<Contents items={SECTIONS.map(([id, label]) => ({ href: `#${id}`, label }))} />}
    >
      {SECTIONS.map(([id, label]) => (
        <section key={id}>
          <h2 id={id}>{label}</h2>
          <p>
            This agreement governs the provision of the EXFCT services by CIVITAS GROUP LLC to the customer named in the order form.
            <strong> Plain English:</strong> this section says what the agreement covers and who it binds.
          </p>
          <ul>
            <li>The order form sets the tier, the term and the fees.</li>
            <li>Documentation describes the services as delivered.</li>
            <li>Nothing in this agreement is legal advice.</li>
          </ul>
        </section>
      ))}
    </Document>
  )
}
