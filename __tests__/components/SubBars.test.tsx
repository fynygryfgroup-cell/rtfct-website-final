import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import SubBar, { DECK_SLIDES } from '@/components/SubBar'
import SubBarBottom from '@/components/SubBarBottom'
import SystemConsole from '@/components/SystemConsole'
import { HomeViewProvider, useHomeView } from '@/components/HomeViewContext'
import { VISIT_COOKIE } from '@/lib/visit'

let pathname = '/'
jest.mock('next/navigation', () => ({
  usePathname: () => pathname,
}))

// The two sub-nav bars: the upper one carries MENU and the deck's back /
// ordinal / forward control; the lower one carries the copyright and, from
// slide 2 to the hand-off, the three ways out of the deck.

function Probe() {
  const { activeSlide, view, goToSlide } = useHomeView()
  return (
    <>
      <p>{`${view}@${activeSlide}`}</p>
      <button type="button" onClick={() => goToSlide(3)}>
        jump
      </button>
    </>
  )
}

function renderBars() {
  return render(
    <HomeViewProvider>
      <SubBar onConsoleOpen={() => undefined} />
      <SubBarBottom />
      <Probe />
    </HomeViewProvider>,
  )
}

beforeEach(() => {
  pathname = '/'
  document.cookie = `${VISIT_COOKIE}=; path=/; max-age=0`
  window.localStorage.clear()
})

describe('upper sub-nav bar', () => {
  it('carries MENU alone on the left — no RTFCT wordmark button', () => {
    const { container } = renderBars()
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument()
    expect(container.querySelector('.rft-subbar-left')?.children).toHaveLength(1)
    expect(screen.queryByRole('link', { name: 'RTFCT' })).not.toBeInTheDocument()
  })

  it('navigates the deck with arrows and an ordinal count instead of dots', () => {
    const { container } = renderBars()
    expect(container.querySelector('.rfth-dot')).not.toBeInTheDocument()
    expect(container.querySelector('.rft-subbar-count')?.textContent).toBe(`01/${DECK_SLIDES}`)

    fireEvent.click(screen.getByLabelText('Next slide'))
    expect(container.querySelector('.rft-subbar-count')?.textContent).toBe(`02/${DECK_SLIDES}`)

    fireEvent.click(screen.getByLabelText('Previous slide'))
    expect(container.querySelector('.rft-subbar-count')?.textContent).toBe(`01/${DECK_SLIDES}`)
    expect(screen.getByLabelText('Previous slide')).toBeDisabled()
  })

  it('divides the row below 480px instead of centering the slide control', () => {
    const { container } = renderBars()
    const css = container.querySelector('.rft-subbar-wrap style')?.innerHTML ?? ''
    expect(css).toContain('.rft-subbar-nav{position:static;transform:none;gap:0;}')
  })

  it('drops the slide control when the deck is not showing', () => {
    renderBars()
    fireEvent.click(screen.getByText('EXECUTIVE'))
    expect(screen.queryByLabelText('Next slide')).not.toBeInTheDocument()
  })
})

describe('lower sub-nav bar', () => {
  it('matches the upper bar and sits above the lower rail without touching it', () => {
    const { container } = renderBars()
    const css = container.querySelector('.rft-subbar-bottom-wrap style')?.innerHTML ?? ''
    expect(css).toContain('.rft-subbar-bottom{position:fixed;bottom:64px;left:0;right:0;height:36px')
    expect(css).toContain('.rft-subbar-bottom{bottom:120px;left:54px;right:54px;}')
  })

  it('carries the copyright at every width — it lives nowhere else now', () => {
    const { container } = renderBars()
    expect(
      screen.getByText('©2026. FYNYGRYF GROUP LLC. All Rights Reserved.'),
    ).toBeInTheDocument()
    const css = container.querySelector('.rft-subbar-bottom-wrap style')?.innerHTML ?? ''
    expect(css).not.toContain('.rft-subbar-bottom-copy{display:none;}')
    // On a phone the exits stop being centered rather than the copyright hiding.
    expect(css).toContain('.rft-deck-exit{position:static;transform:none;}')
  })

  it('holds the three deck exits from slide 2 until the hand-off', () => {
    renderBars()
    expect(screen.queryByText('CONTINUE')).not.toBeInTheDocument()

    fireEvent.click(screen.getByLabelText('Next slide'))
    expect(screen.getByText('CONTINUE')).toBeInTheDocument()
    expect(screen.getByText('OVERVIEW')).toBeInTheDocument()
    expect(screen.getByText('JURISDICTIONS')).toBeInTheDocument()

    fireEvent.click(screen.getByText('JURISDICTIONS'))
    expect(screen.getByText(`deck@${DECK_SLIDES - 1}`)).toBeInTheDocument()
    expect(screen.queryByText('CONTINUE')).not.toBeInTheDocument()
  })

  it('sends CONTINUE to the next slide and OVERVIEW to the executive grid', () => {
    renderBars()
    fireEvent.click(screen.getByText('jump'))
    fireEvent.click(screen.getByText('CONTINUE'))
    expect(screen.getByText('deck@4')).toBeInTheDocument()

    fireEvent.click(screen.getByText('OVERVIEW'))
    expect(screen.getByText('executive@4')).toBeInTheDocument()
  })

  it('arrives at full opacity on each slide and recedes to 10% over five seconds', () => {
    const { container } = renderBars()
    fireEvent.click(screen.getByLabelText('Next slide'))
    const css = container.querySelector('.rft-subbar-bottom-wrap style')?.innerHTML ?? ''
    expect(css).toContain('animation:rftDeckExitFade 5s linear forwards')
    expect(css).toContain('@keyframes rftDeckExitFade{0%{opacity:1;}100%{opacity:0.1;}}')
    // Remounted per slide, so the fade restarts rather than staying faded.
    const before = container.querySelector('.rft-deck-exit')
    fireEvent.click(screen.getByLabelText('Next slide'))
    expect(container.querySelector('.rft-deck-exit')).not.toBe(before)
  })

  it('keeps the copyright but drops the exits away from home', () => {
    pathname = '/plans'
    renderBars()
    expect(
      screen.getByText('©2026. FYNYGRYF GROUP LLC. All Rights Reserved.'),
    ).toBeInTheDocument()
    expect(screen.queryByText('OVERVIEW')).not.toBeInTheDocument()
  })
})

describe('mega menu', () => {
  const openConsole = () => render(<SystemConsole onClose={() => undefined} />)

  it('has three primary buttons', () => {
    openConsole()
    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((t) => t.textContent)).toEqual([
      'ABOUT',
      'LEGAL & GOVERNANCE',
      'EXPRESS',
    ])
  })

  it('lays ABOUT out as three columns by two rows, with Legal absent', () => {
    const { container } = openConsole()
    const labels = Array.from(container.querySelectorAll('.rft-console-section-label')).map(
      (n) => n.textContent,
    )
    expect(labels).toEqual([
      'JURISDICTIONS',
      'PLATFORM',
      'ROADMAP',
      'RESOURCES',
      'HOW TO',
      'VERTICALS',
    ])
    const css = container.querySelector('style')?.innerHTML ?? ''
    expect(css).toContain('grid-template-columns:repeat(3,minmax(0,1fr))')
  })

  it('keeps legal under LEGAL & GOVERNANCE only', () => {
    const { container } = openConsole()
    fireEvent.click(screen.getByRole('tab', { name: 'LEGAL & GOVERNANCE' }))
    const labels = Array.from(container.querySelectorAll('.rft-console-section-label')).map(
      (n) => n.textContent,
    )
    expect(labels).toEqual(['LEGAL', 'AGREEMENTS', 'GOVERNANCE'])
    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
  })

  it('hangs off the left edge of the MENU button', () => {
    const { container } = openConsole()
    const css = container.querySelector('style')?.innerHTML ?? ''
    expect(css).toContain('.rft-console{left:54px;')
    expect(css).toContain('top:132px')
  })
})
