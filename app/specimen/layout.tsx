import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Template specimen — EXFCT',
  robots: { index: false, follow: false },
}

export default function SpecimenLayout({ children }: { children: ReactNode }) {
  return children
}
