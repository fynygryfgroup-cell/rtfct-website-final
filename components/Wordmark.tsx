import type { CSSProperties } from 'react'

// EXFCT text wordmark, rendered as live Montserrat text (variable font) so the
// letterforms are consistent everywhere the mark appears — chrome, slider, etc.
//
// The wordmark uses a canonical set of graduated per-letter weights that is
// deliberately OUTSIDE the site-wide 100–400 typography rule (these values are
// specific to the wordmark and print activities): R 140, first T 220, F 300,
// C 380, second T 460. Rendering these arbitrary axis values requires the
// Montserrat variable font (loaded in app/layout.tsx without a fixed weight set).
const LETTERS: { char: string; weight: number }[] = [
  { char: 'R', weight: 140 },
  { char: 'T', weight: 220 },
  { char: 'F', weight: 300 },
  { char: 'C', weight: 380 },
  { char: 'T', weight: 460 },
]

interface WordmarkProps {
  className?: string
  style?: CSSProperties
  /** Glyph color. Defaults to white per the Visual Physics Canon. */
  color?: string
}

export default function Wordmark({ className = '', style, color = '#FFFFFF' }: WordmarkProps) {
  return (
    <span
      role="img"
      aria-label="EXFCT"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
        color,
        lineHeight: 1,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {LETTERS.map((l, i) => (
        <span key={i} aria-hidden="true" style={{ fontWeight: l.weight }}>
          {l.char}
        </span>
      ))}
    </span>
  )
}
