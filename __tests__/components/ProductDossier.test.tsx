import { render, screen } from '@testing-library/react'
import ProductRtfctPage from '@/app/product/exfct/page'
import HowToPortalPage from '@/app/how-to/portal/page'

describe('Product dossier', () => {
  it('renders the dossier structure without navigation links', () => {
    const { container } = render(<ProductRtfctPage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/rtfct: The Attestation/i)
    expect(screen.getByText('Cryptographic Attestation Record')).toBeInTheDocument()
    for (const heading of ['What It Is', 'Overview', 'Evidentiary Use Cases']) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }
    expect(screen.getByText('Self-Verifying Structure')).toBeInTheDocument()
    const links = Array.from(container.querySelectorAll('a'))
    expect(links.filter((a) => !a.closest('.replay-container'))).toHaveLength(0)
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/contact', '/plans'])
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
