import type { CSSProperties, MouseEvent } from 'react'
import { usePull } from '../../hooks/usePull'
import './Services.css'

interface ServicesProps {
  /** Reveals with the resting state, after the opening gesture resolves. */
  resolved: boolean
  /** When true, hover/press is suppressed until the pointer moves or clicks. */
  locked: boolean
  /** Click a bar/eye to flip the whole page to the opposite color. */
  onFlipPage: (e: MouseEvent) => void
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
export default function Services({
  resolved,
  locked,
  onFlipPage,
}: ServicesProps) {
  // Pull-down ripples a SINGLE open bar down the list (previous shuts as it goes).
  const pullActive = usePull(SERVICES.length)

  return (
    <aside className="services" data-resolved={resolved} data-locked={locked}>
      <ul className="services__list">
        {SERVICES.map((s, idx) => (
          <li
            key={s}
            className="services__bar"
            data-flip={idx === pullActive}
            onClick={onFlipPage}
            style={{ '--n': [...s].length } as CSSProperties}
          >
            {letters(s)}
            <svg
              className="services__eyelid services__eyelid--upper"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 100H100C82 100 64 0 50 0C36 0 18 100 0 100Z" />
            </svg>
            <svg
              className="services__eyelid services__eyelid--lower"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 0H100C82 0 64 100 50 100C36 100 18 0 0 0Z" />
            </svg>
          </li>
        ))}
      </ul>
    </aside>
  )
}
