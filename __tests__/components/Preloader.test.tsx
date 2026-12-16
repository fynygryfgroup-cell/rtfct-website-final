import React from 'react';
import { render, screen, act } from '@testing-library/react';
import Preloader from '@/components/Preloader';
import { HomeViewProvider } from '@/components/HomeViewContext';
import { VISIT_COOKIE } from '@/lib/visit';

jest.useFakeTimers();

// The Preloader takes its timing from the visit marker held on the home view
// context, so every render goes through the provider.
const renderPreloader = (props: { onComplete?: () => void } = {}) =>
  render(
    <HomeViewProvider>
      <Preloader {...props} />
    </HomeViewProvider>,
  );

describe('Preloader', () => {
  afterEach(() => {
    jest.clearAllTimers();
    document.cookie = `${VISIT_COOKIE}=; path=/; max-age=0`;
    window.localStorage.clear();
  });

  it('renders all five EXFCT letters', () => {
    renderPreloader();
    expect(screen.getByText('E')).toBeInTheDocument();
    expect(screen.getByText('X')).toBeInTheDocument();
    expect(screen.getByText('T')).toBeInTheDocument();
    expect(screen.getByText('F')).toBeInTheDocument();
    expect(screen.getByText('C')).toBeInTheDocument();
  });

  it('initially renders letters then lights first letter immediately', () => {
    renderPreloader();
    // First letter (E) lights up at 0ms via setTimeout(..., 0)
    act(() => { jest.advanceTimersByTime(0); });
    const e = screen.getByText('E');
    // E (index 0) should be lit since setTimeout fires at 0ms
    expect(e.style.color).toBe('rgb(255, 255, 255)');
  });

  it('progressively lights up letters over time', () => {
    renderPreloader();

    // Fire the 0ms timeout first
    act(() => { jest.advanceTimersByTime(0); });

    // After 480ms, second letter (X, index 1) should light up
    act(() => { jest.advanceTimersByTime(480); });
    expect(screen.getByText('X').style.color).toBe('rgb(255, 255, 255)');

    // After another 480ms (960ms total), F (index 2) should light up
    act(() => { jest.advanceTimersByTime(480); });
    const f = screen.getByText('F');
    expect(f.style.color).toBe('rgb(255, 255, 255)');
  });

  it('calls onComplete after animation finishes', () => {
    const onComplete = jest.fn();
    renderPreloader({ onComplete });

    // One pass (5 * 480ms) + 1200ms hold + 1200ms exit = 4800ms
    act(() => { jest.advanceTimersByTime(4900); });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('does not call onComplete before animation completes', () => {
    const onComplete = jest.fn();
    renderPreloader({ onComplete });

    // Only advance through the single letter pass, not the hold+exit
    act(() => { jest.advanceTimersByTime(2400); });
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('applies exit transform after hold period', () => {
    const { container } = renderPreloader();
    const wrapper = container.firstChild as HTMLElement;

    // Initially no exit transform
    expect(wrapper.style.transform).toBe('translateY(0)');

    // After the pass + hold = 2400 + 1200 = 3600ms
    act(() => { jest.advanceTimersByTime(3600); });
    expect(wrapper.style.transform).toBe('translateY(-100%)');
  });

  it('works without onComplete callback', () => {
    renderPreloader();
    // Should not throw
    act(() => { jest.advanceTimersByTime(4900); });
  });

  it('writes EXFCT once, slowly, without re-sweeping', () => {
    renderPreloader();
    const e = screen.getByText('E');
    // The single pass completes with every letter lit...
    act(() => { jest.advanceTimersByTime(2400); });
    expect(screen.getByText('T').style.color).toBe('rgb(255, 255, 255)');
    // ...and the letters stay lit through the hold — no reset to void.
    act(() => { jest.advanceTimersByTime(1000); });
    expect(e.style.color).toBe('rgb(255, 255, 255)');
    expect(screen.getByText('T').style.color).toBe('rgb(255, 255, 255)');
  });

  it('hides the Prague frame bars during the intro, then releases them on exit', () => {
    renderPreloader();
    // Intro holds the screen: bars are hidden via the body class.
    expect(document.body.classList.contains('rft-hero-intro')).toBe(true);
    // After the pass + hold, the intro lifts and the frame is released.
    act(() => { jest.advanceTimersByTime(3600); });
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false);
  });

  it('paints above the Prague chrome so the frame never flashes first', () => {
    const { container } = renderPreloader();
    const wrapper = container.firstChild as HTMLElement;
    // The bars sit at z-index 120 and the body class that hides them only lands
    // after hydration, so the curtain itself has to be the topmost layer.
    expect(Number(wrapper.style.zIndex)).toBeGreaterThan(120);
  });

  it('removes the intro body class on unmount', () => {
    const { unmount } = renderPreloader();
    expect(document.body.classList.contains('rft-hero-intro')).toBe(true);
    unmount();
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false);
  });

  it('cleans up timers on unmount', () => {
    const onComplete = jest.fn();
    const { unmount } = renderPreloader({ onComplete });
    unmount();
    act(() => { jest.advanceTimersByTime(6000); });
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('runs a short single pass for a returning visitor', () => {
    document.cookie = `${VISIT_COOKIE}=1; path=/`;
    const onComplete = jest.fn();
    const { container } = renderPreloader({ onComplete });
    const wrapper = container.firstChild as HTMLElement;

    // 5 * 100ms pass + 180ms hold lifts the curtain...
    act(() => { jest.advanceTimersByTime(700); });
    expect(wrapper.style.transform).toBe('translateY(-100%)');
    // ...and the whole intro is done inside the first-visit letter pass alone.
    act(() => { jest.advanceTimersByTime(430); });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(wrapper.style.transition).toContain('420ms');
  });
});
