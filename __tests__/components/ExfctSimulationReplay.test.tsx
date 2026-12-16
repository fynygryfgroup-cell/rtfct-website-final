import React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import ExfctSimulationReplay from '@/components/ExfctSimulationReplay'
import fixtures from '@/data/simulationFixtures.json'

describe('ExfctSimulationReplay', () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  it('starts in standby with the receipt pending', () => {
    render(<ExfctSimulationReplay />)
    expect(screen.getByText('COMPARATOR STANDBY')).toBeInTheDocument()
    expect(screen.getAllByText('— PENDING —')).toHaveLength(5)
    expect(screen.getByText('DOWNLOAD SAMPLE AUDIT RECEIPT (.JSON)')).toBeDisabled()
  })

  it('reveals trace steps one at a time, then the verdict and receipt', () => {
    const scenario = fixtures.scenarios[1]
    render(<ExfctSimulationReplay />)
    fireEvent.click(screen.getByText(scenario.name))
    fireEvent.click(screen.getByText('RUN REPLAY'))

    expect(screen.getByText('REPLAYING…')).toBeDisabled()
    expect(screen.getByText('ACTIVE ENGINE: UDBP COMPARATOR — INTERCEPT MODE')).toBeInTheDocument()

    act(() => { jest.advanceTimersByTime(150) })
    expect(screen.getByText(scenario.trace[0].label)).toBeInTheDocument()
    expect(screen.queryByText(scenario.trace[1].label)).not.toBeInTheDocument()

    act(() => { jest.advanceTimersByTime(150 * scenario.trace.length) })
    expect(screen.getByText('ACTION HALTED BEFORE EXECUTION')).toBeInTheDocument()
    expect(screen.getByText(`● ${scenario.verdict}`)).toBeInTheDocument()
    expect(screen.getByText(scenario.receipt.receiptId)).toBeInTheDocument()
    expect(screen.getByText('DOWNLOAD SAMPLE AUDIT RECEIPT (.JSON)')).toBeEnabled()
  })

  it('links the conversion CTAs to /contact and /plans', () => {
    render(<ExfctSimulationReplay />)
    expect(screen.getByText('REQUEST 5-DAY PILOT EVALUATION').closest('a')).toHaveAttribute('href', '/contact')
    expect(screen.getByText('EXPLORE TIERS & PRICING').closest('a')).toHaveAttribute('href', '/plans')
  })

  it('ships no real worker hostnames in the fixtures', () => {
    expect(JSON.stringify(fixtures)).not.toMatch(/rtfct-interceptor|workers\.dev|rtfct\.net|exfct\.com/)
  })
})
