import React from 'react';
import { render, screen } from '@testing-library/react';
import WaveTimeline from '@/components/WaveTimeline';

describe('WaveTimeline', () => {
  it('renders all 4 wave cards', () => {
    render(<WaveTimeline />);
    expect(screen.getByText('WAVE 1')).toBeInTheDocument();
    expect(screen.getByText('WAVE 2')).toBeInTheDocument();
    expect(screen.getByText('WAVE 3')).toBeInTheDocument();
    expect(screen.getByText('WAVE 4')).toBeInTheDocument();
  });

  it('renders correct dates for each wave', () => {
    render(<WaveTimeline />);
    expect(screen.getByText('AUG 2, 2026')).toBeInTheDocument();
    expect(screen.getByText('JAN 1, 2027')).toBeInTheDocument();
    expect(screen.getByText('DEC 2, 2027')).toBeInTheDocument();
    expect(screen.getByText('AUG 2, 2028')).toBeInTheDocument();
  });

  it('renders wave titles', () => {
    render(<WaveTimeline />);
    expect(screen.getByText('EU Transparency')).toBeInTheDocument();
    expect(screen.getByText('US State AI Laws Coverage')).toBeInTheDocument();
    expect(screen.getByText('EU High-Risk Enforcement')).toBeInTheDocument();
    expect(screen.getByText('EU Safety-Critical')).toBeInTheDocument();
  });

  it('renders status labels', () => {
    render(<WaveTimeline />);
    expect(screen.getByText('IMMINENT')).toBeInTheDocument();
    const upcomingLabels = screen.getAllByText('UPCOMING');
    expect(upcomingLabels).toHaveLength(2);
    expect(screen.getByText('HORIZON')).toBeInTheDocument();
  });

  it('renders jurisdiction badges', () => {
    render(<WaveTimeline />);
    const euBadges = screen.getAllByText('EU');
    const usBadges = screen.getAllByText('US');
    expect(euBadges.length).toBe(3);
    expect(usBadges.length).toBe(1);
  });

  it('renders product associations', () => {
    render(<WaveTimeline />);
    expect(screen.getByText('VLT + Interceptor Core')).toBeInTheDocument();
    expect(screen.getByText('Interceptor Core')).toBeInTheDocument();
    const euProducts = screen.getAllByText('Interceptor EU');
    expect(euProducts).toHaveLength(2);
  });

  it('renders forensic coverage section', () => {
    render(<WaveTimeline />);
    expect(screen.getByText('EXFCT FORENSIC COVERAGE')).toBeInTheDocument();
  });

  it('renders abbreviated date labels in the coverage bar', () => {
    render(<WaveTimeline />);
    // The coverage bar splits dates by comma: 'AUG 2, 2026' -> 'AUG 2'
    const aug2Labels = screen.getAllByText('AUG 2');
    expect(aug2Labels.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('JAN 1')).toBeInTheDocument();
    expect(screen.getByText('DEC 2')).toBeInTheDocument();
  });
});
