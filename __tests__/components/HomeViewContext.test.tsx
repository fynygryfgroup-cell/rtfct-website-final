import React from 'react'
import { render, screen } from '@testing-library/react'
import { HomeViewProvider, useHomeView } from '@/components/HomeViewContext'
import { VISIT_COOKIE } from '@/lib/visit'

// Desktop arrivals land on the split slider and phones on the executive brief.
// The visit marker only shortens the EXFCT intro on return visits.

function Probe() {
  const { view, returning } = useHomeView()
  return (
    <p>
      {view}:{String(returning)}
    </p>
  )
}

const renderProvider = () =>
  render(
    <HomeViewProvider>
      <Probe />
    </HomeViewProvider>,
  )

function setSearch(search: string) {
  window.history.replaceState({}, '', `/${search}`)
}

describe('HomeViewProvider first-visit gating', () => {
  beforeEach(() => {
    document.cookie = `${VISIT_COOKIE}=; path=/; max-age=0`
    window.localStorage.clear()
    setSearch('')
  })

  it('opens on the deck for a first-time visitor and marks the visit', () => {
    renderProvider()
    expect(screen.getByText('deck:false')).toBeInTheDocument()
    expect(document.cookie).toContain(`${VISIT_COOKIE}=1`)
    expect(window.localStorage.getItem(VISIT_COOKIE)).toBe('1')
  })

  it('opens a returning visitor on the deck too, flagged for the short intro', () => {
    document.cookie = `${VISIT_COOKIE}=1; path=/`
    renderProvider()
    expect(screen.getByText('deck:true')).toBeInTheDocument()
  })

  it('treats a localStorage marker as a prior visit when cookies are gone', () => {
    window.localStorage.setItem(VISIT_COOKIE, '1')
    renderProvider()
    expect(screen.getByText('deck:true')).toBeInTheDocument()
  })

  it('opens a phone on the executive brief', () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({ matches: query === '(max-width: 1023px)' })) as unknown as typeof window.matchMedia
    try {
      renderProvider()
      expect(screen.getByText('executive:false')).toBeInTheDocument()
    } finally {
      window.matchMedia = original
    }
  })
})
