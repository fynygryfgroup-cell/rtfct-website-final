import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import GlobalFrame from '@/components/GlobalFrame';

let mockPathname = '/';
jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));
jest.mock('next/link', () => {
  return {
    __esModule: true,
    default: ({ children, href, ...props }: React.PropsWithChildren<{ href: string }>) =>
      React.createElement('a', { href, ...props }, children),
  };
});

const renderAt = (path: string) => {
  mockPathname = path;
  return render(
    <GlobalFrame>
      <div data-testid="child">content</div>
    </GlobalFrame>
  );
};

describe('GlobalFrame', () => {
  afterEach(() => {
    mockPathname = '/';
    window.localStorage.clear();
  });

  it('renders the universal top/bottom bars on the homepage (slider), no side rails or sub-bar', () => {
    renderAt('/');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    // Bars are universal — EXFCT (top) + CIVITAS (bottom) wordmark SVGs.
    expect(screen.getAllByAltText('EXFCT').length).toBeGreaterThan(0);
    expect(screen.getByAltText('CIVITAS')).toBeInTheDocument();
    // No left/right rails and no sub-bar on the slider.
    expect(screen.queryByRole('link', { name: 'SuperMenu' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'ACCOUNT' })).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Express navigation')).not.toBeInTheDocument();
  });

  it('renders bars AND both frames on a static page', () => {
    renderAt('/product');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getAllByAltText('EXFCT').length).toBeGreaterThan(0);
    expect(screen.getByAltText('CIVITAS')).toBeInTheDocument();
  });

  it('renders the left system index (Home, Product, Resources, How To, SuperMenu)', () => {
    renderAt('/product');
    // jsdom can't evaluate the desktop `@media` query that reveals the rail,
    // so query with hidden:true (the rail is display:none until >=1024px).
    // Sections without sub-pages are links; the rest open a flyout.
    expect(screen.getByRole('link', { name: 'Home', hidden: true })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'SuperMenu', hidden: true })).toHaveAttribute('href', '/supermenu');
    ['Product', 'Resources', 'How To'].forEach((label) => {
      expect(screen.getByRole('button', { name: label, hidden: true })).toBeInTheDocument();
    });
    // The old category strip (Jurisdictions/Roadmap) and its drawer are gone.
    expect(screen.queryByRole('button', { name: 'Jurisdictions' })).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Open menu')).not.toBeInTheDocument();
  });

  it('highlights the active section and opens its flyout on click', () => {
    renderAt('/product/interceptor');
    const product = screen.getByRole('button', { name: 'Product', hidden: true });
    expect(product).toHaveAttribute('data-active', 'true');
    // Sub-pages are hidden until the flyout is opened.
    expect(screen.queryByText('White Label')).not.toBeInTheDocument();

    fireEvent.click(product);
    // The button dulls while its flyout is open, and the flyout is headed by
    // a gold link to the section itself.
    expect(product).toHaveAttribute('data-dulled', 'true');
    const flyout = screen.getByRole('menu', { name: 'Product', hidden: true });
    expect(within(flyout).getByRole('link', { name: 'Product', hidden: true })).toHaveAttribute('href', '/product');
    expect(within(flyout).getByText('White Label').closest('a')).toHaveAttribute('href', '/product/white-label');

    fireEvent.click(product);
    expect(screen.queryByRole('menu', { name: 'Product', hidden: true })).not.toBeInTheDocument();
  });

  it('keeps the contract documents off the mobile index', () => {
    renderAt('/how-to/portal');
    fireEvent.click(screen.getByLabelText('Open navigation'));
    expect(screen.getByText('Provisioning')).toBeInTheDocument();
    expect(screen.queryByText(/Sample (MSA|SLA|WLA)/)).not.toBeInTheDocument();
  });

  it('renders the right utility rail as pages, with SUPPORT as a popup and no drawers', () => {
    renderAt('/product');
    const hrefs: Record<string, string> = {
      ACCOUNT: '/login',
      "WHAT'S NEW": '/changelog',
      TERMS: '/terms',
      PRIVACY: '/privacy',
      CANCELLATION: '/cancellation',
    };
    Object.entries(hrefs).forEach(([label, href]) => {
      expect(screen.getByRole('link', { name: label, hidden: true })).toHaveAttribute('href', href);
    });

    // TERMS navigates instead of opening a drawer.
    expect(screen.queryByLabelText('Close drawer')).not.toBeInTheDocument();

    // SUPPORT opens a lightweight email popup.
    fireEvent.click(screen.getByRole('button', { name: 'SUPPORT', hidden: true }));
    const popup = screen.getByRole('dialog', { name: 'Support' });
    expect(popup).toBeInTheDocument();
    expect(screen.getByText('info@exfct.com').closest('a')).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:info@exfct.com')
    );
    fireEvent.click(screen.getByLabelText('Close support'));
    expect(screen.queryByRole('dialog', { name: 'Support' })).not.toBeInTheDocument();
  });

  it('shows the tenant ID beside ACCOUNT once the portal has provisioned one', () => {
    window.localStorage.setItem('rtfct_tenant_id', 'TNT-0042');
    renderAt('/product');
    expect(screen.getByRole('link', { name: 'ACCOUNT', hidden: true })).toHaveTextContent('TNT-0042');
  });

  it('renders the 36px sub-bar and toggles the EXPRESS dropdown', () => {
    renderAt('/product');
    const subbar = screen.getByLabelText('Express navigation');
    expect(subbar).toBeInTheDocument();
    expect(screen.getByText('Jurisdictions').closest('a')).toHaveAttribute('href', '/jurisdictions');
    expect(screen.getByText('Evidence Docket').closest('a')).toHaveAttribute('href', '/evidence-docket');
    // The 01–05 ordinals are gone.
    expect(subbar.textContent).not.toMatch(/0[1-5]/);

    const express = screen.getByRole('button', { name: /Express/ });
    expect(screen.queryByLabelText('Express actions')).not.toBeInTheDocument();
    fireEvent.click(express);
    const panel = screen.getByLabelText('Express actions');
    expect(express).toHaveAttribute('data-dulled', 'true');
    expect(screen.getByText(/Download Proof Pack/).closest('a')).toHaveAttribute('href', '/evidence-docket');
    expect(screen.getByText(/Pre-order Interceptor/).closest('a')).toHaveAttribute('href', '/plans');
    expect(screen.getByText(/Verify Cryptographic Vault Specs/).closest('a')).toHaveAttribute('href', '/product/vlt');
    // Clicking EXPRESS again collapses it.
    fireEvent.click(express);
    expect(screen.queryByLabelText('Express actions')).not.toBeInTheDocument();
  });

  it('no longer renders the COMMIT throttle in the top bar', () => {
    renderAt('/product');
    expect(screen.queryByText('Commit')).not.toBeInTheDocument();
  });

  it('wraps the top-bar wordmark in a link to the homepage', () => {
    renderAt('/product');
    const links = screen.getAllByLabelText('EXFCT home');
    expect(links.some((el) => el.closest('a')?.getAttribute('href') === '/')).toBe(true);
  });
});
