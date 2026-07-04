import type { CSSProperties } from 'react'
import './Services.css'

interface ServicesProps {
  /** Reveals with the resting state, after the opening gesture resolves. */
  resolved: boolean
}

// Five lines so the alternating fill puts an inverted bar top AND bottom.
const SERVICES = [
  'musical post production',
  'editing',
  'tuning',
  'mixing',
  'mastering',
]

// Split a line into per-letter spans so each glyph is individually
// controllable. Each carries its natural index --i; the CSS uses --i and the
// word length --n to ripple back-to-front on hover, front-to-back on leave.
function letters(text: string) {
  return [...text].map((ch, i) => (
    <span
      key={i}
      className="services__letter"
      style={{ '--i': i } as CSSProperties}
    >
      {ch === ' ' ? ' ' : ch}
    </span>
  ))
}

/**
 * Services — full-bleed horizontal bars, one per line, flush and stacked.
 * At rest each bar is the page color (text only); hover inverts it instantly
 * and rotates the letters via Rotor's RTTX axis, rippling across the word by a
 * per-letter stagger. First line spins upright→180°, the rest 180°→upright.
 */
export default function Services({ resolved }: ServicesProps) {
  return (
    <aside className="services" data-resolved={resolved}>
      <ul className="services__list">
        {SERVICES.map((s) => (
          <li
            key={s}
            className="services__bar"
            style={{ '--n': [...s].length } as CSSProperties}
          >
            {letters(s)}
          </li>
        ))}
      </ul>
    </aside>
  )
}
