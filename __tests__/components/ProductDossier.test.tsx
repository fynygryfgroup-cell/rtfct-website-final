import { render, screen } from '@testing-library/react'
import ProductExfctPage from '@/app/product/exfct/page'
import HowToPortalPage from '@/app/how-to/portal/page'

describe('Product dossier', () => {
  it('renders the dossier structure without navigation links', () => {
    const { container } = render(<ProductExfctPage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/exfct: The Attestation/i)
    expect(screen.getByText('Machine-Readable Artifact')).toBeInTheDocument()
    for (const heading of ['What It Is', 'Overview', 'Evidentiary Use Cases']) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }
    expect(screen.getByText('Self-Verifying Structure')).toBeInTheDocument()
    expect(container.querySelectorAll('a')).toHaveLength(0)
  })
})

describe('How To page', () => {
  it('renders the required support disclosure footer', () => {
    render(<HowToPortalPage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Portal Operations & Evidence Navigation/i,
    )
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByLabelText('Technical issue description')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit inquiry/i })).toBeInTheDocument()
    expect(screen.getByText(/telephone support, sales calls, and scheduled demos/i)).toBeInTheDocument()
  })
})
