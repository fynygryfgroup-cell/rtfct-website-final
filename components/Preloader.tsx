"use client"
import { useEffect, useRef, useState } from 'react'
import { useHomeView } from './HomeViewContext'

const LETTERS = [
  { char: 'E', weight: 100 },
  { char: 'X', weight: 200 },
  { char: 'F', weight: 300 },
  { char: 'C', weight: 300 },
  { char: 'T', weight: 400 },
]
// The E-X-F-C-T section curtain, slowed into the opening title card:
// 5 × 480 + 1200 + 1200 = 4.8s, against the curtain's 1.6s.
const FIRST_VISIT = { letter: 480, hold: 1200, exit: 1200 } as const
// Returning visitors have seen the wordmark. The sweep stays as the load cover
// but runs at a third of the length, so it reads as a curtain, not a title card.
const RETURNING = { letter: 100, hold: 180, exit: 420 } as const

interface Props { onComplete?: () => void }

export default function Preloader({ onComplete }: Props) {
  const [lit, setLit] = useState(-1)
  const [out, setOut] = useState(false)
  const [exitMs, setExitMs] = useState<number>(FIRST_VISIT.exit)
  const { returning } = useHomeView()
  const cb = useRef(onComplete)
  useEffect(() => { cb.current = onComplete }, [onComplete])

  // The EXFCT intro animation is the ONLY frameless surface. Hide the universal
  // Prague top/bottom bars while it holds the screen, then release them as the
  // intro lifts away so the frame locks in behind the SplitSlider.
  useEffect(() => {
    // Hold the void until the visit marker is read, so the timing is chosen once.
    if (returning === null) {
      document.body.classList.add('rft-hero-intro')
      return
    }
    const timing = returning ? RETURNING : FIRST_VISIT
    setExitMs(timing.exit)
    document.body.classList.add('rft-hero-intro')
    const ids: ReturnType<typeof setTimeout>[] = []
    LETTERS.forEach((_, i) => {
      ids.push(setTimeout(() => setLit(i), i * timing.letter))
    })
    ids.push(setTimeout(() => {
      setOut(true)
      // Reveal the frame as the intro slides up, so the bars fade in beneath it.
      document.body.classList.remove('rft-hero-intro')
      setTimeout(() => cb.current?.(), timing.exit)
    }, LETTERS.length * timing.letter + timing.hold))
    return () => {
      ids.forEach(clearTimeout)
      document.body.classList.remove('rft-hero-intro')
    }
  }, [returning])

  return (
    <div
      className="rft-intro fixed inset-0 bg-[#050505] flex items-center justify-center"
      style={{
        // Above the Prague chrome (z-120), not below it: the overlay is in the
        // prerendered HTML, so sitting above the bars means the first paint is
        // already pure void — no glimpse of the frame before the class that
        // hides it lands after hydration.
        zIndex: 130,
        transform: out ? 'translateY(-100%)' : 'translateY(0)',
        transition: out ? `transform ${exitMs}ms cubic-bezier(0.77,0,0.175,1)` : 'none',
      }}
    >
      <div className="flex items-center gap-4 md:gap-8">
        {LETTERS.map((l, i) => (
          <span
            key={i}
            className="font-['Montserrat',sans-serif] text-7xl md:text-9xl select-none tracking-[0.15em]"
            style={{
              fontWeight: l.weight,
              color: i <= lit ? '#FFFFFF' : '#050505',
              textShadow: i <= lit ? '0 0 60px rgba(255,255,255,0.18)' : 'none',
              transition: 'color 420ms ease, text-shadow 420ms ease',
            }}
          >
            {l.char}
          </span>
        ))}
      </div>
    </div>
  )
}
