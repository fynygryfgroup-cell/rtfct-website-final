"use client"
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useLayoutEffect,
  ReactNode,
} from 'react'
import { hasVisited, markVisited } from '@/lib/visit'

export type HomeView = 'deck' | 'executive'

interface HomeViewContextValue {
  view: HomeView
  setView: (v: HomeView) => void
  /**
   * null until the visit marker has been read on the client. true means the
   * visitor has already seen the opener, so the intro runs short.
   */
  returning: boolean | null
  activeSlide: number
  goToSlide: (i: number) => void
  nextSlide: () => void
  prevSlide: () => void
}

const HomeViewContext = createContext<HomeViewContextValue | null>(null)

export function useHomeView() {
  const ctx = useContext(HomeViewContext)
  if (!ctx) throw new Error('useHomeView must be used within HomeViewProvider')
  return ctx
}

export function HomeViewProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<HomeView>('deck')
  const [returning, setReturning] = useState<boolean | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  // Every arrival lands on the split slider. The visit marker only decides how
  // long the EXFCT intro runs: full theatre once, a short curtain thereafter.
  // Resolved in a layout effect because reading the cookie during render of a
  // prerendered page would be a hydration mismatch.
  useLayoutEffect(() => {
    const seen = hasVisited()
    setReturning(seen)
    if (!seen) markVisited()
  }, [])

  const goToSlide = useCallback((i: number) => {
    setActiveSlide((prev) => {
      const next = Math.max(0, Math.min(i, 10))
      if (next === prev) return prev
      return next
    })
  }, [])

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev < 10 ? prev + 1 : prev))
  }, [])

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev > 0 ? prev - 1 : prev))
  }, [])

  return (
    <HomeViewContext.Provider value={{ view, setView, returning, activeSlide, goToSlide, nextSlide, prevSlide }}>
      {children}
    </HomeViewContext.Provider>
  )
}
