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

/**
 * Services — full-bleed horizontal bars, one per line, flush and stacked.
 * The fill alternates: odd lines are inverted (dark bar/light text in light
 * mode, flipped in dark), even lines sit on the page color. With five lines
 * the top and bottom bars are both inverted, framing the block against the
 * background. Text is thin, lowercase, right-aligned. Reveals at rest.
 */
export default function Services({ resolved }: ServicesProps) {
  return (
    <aside className="services" data-resolved={resolved}>
      <ul className="services__list">
        {SERVICES.map((s) => (
          <li key={s} className="services__bar">
            {s}
          </li>
        ))}
      </ul>
    </aside>
  )
}
