import React from 'react';
import { render, screen } from '@testing-library/react';
import EnforcementTimelinePanel from '@/components/EnforcementTimelinePanel';

jest.mock('next/navigation', () => require('@/__mocks__/next/navigation'));

describe('EnforcementTimelinePanel', () => {
  it('renders the header text', () => {
    render(<EnforcementTimelinePanel />);
    expect(screen.getByText('ENFORCEMENT TIMELINE')).toBeInTheDocument();
    expect(screen.getByText('13 Jurisdictional Deadlines')).toBeInTheDocument();
  });

  it('renders all 13 enforcement events', () => {
    const { container } = render(<EnforcementTimelinePanel />);
    // Each event card has a title; count unique event titles
    const expectedTitles = [
      'EU AI Act Article 50',
      'Texas TRAIGA 2.0',
      'California AI Laws',
      'Illinois AI Video Interview Act',
      'EU AI Act GPAI',
      'California CCPA ADM',
      'Colorado Chatbot Safety Law',
      'EU AI Act Annex III',
      'EU AI Act Annex I',
      'FedRAMP / EO 14409',
      'SEC / FINRA / DORA',
      'HIPAA AI Requirements',
      'State AI Acts',
    ];
    expectedTitles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('renders jurisdiction badges for each event', () => {
    render(<EnforcementTimelinePanel />);
    const euBadges = screen.getAllByText('EU');
    const txBadge = screen.getByText('US-TX');
    expect(euBadges.length).toBeGreaterThanOrEqual(4);
    expect(txBadge).toBeInTheDocument();
  });

  it('renders status labels', () => {
    render(<EnforcementTimelinePanel />);
    const activeLabels = screen.getAllByText('ACTIVE');
    const imminentLabels = screen.getAllByText('IMMINENT');
    const upcomingLabels = screen.getAllByText('UPCOMING');
    expect(activeLabels.length).toBeGreaterThan(0);
    expect(imminentLabels.length).toBeGreaterThan(0);
    expect(upcomingLabels.length).toBeGreaterThan(0);
  });

  it('renders the coverage bar section', () => {
    render(<EnforcementTimelinePanel />);
    expect(screen.getByText('RTFCT FORENSIC COVERAGE')).toBeInTheDocument();
    expect(screen.getByText('NOW')).toBeInTheDocument();
    expect(screen.getByText('2028+')).toBeInTheDocument();
  });

  it('has date labels on cards', () => {
    render(<EnforcementTimelinePanel />);
    // AUG 2, 2026 appears both in the card and the coverage bar
    const aug2Labels = screen.getAllByText('AUG 2, 2026');
    expect(aug2Labels.length).toBeGreaterThanOrEqual(1);
    const jan1Labels = screen.getAllByText('JAN 1, 2026');
    expect(jan1Labels.length).toBeGreaterThanOrEqual(1);
  });
});
