import './Services.css'

interface ServicesProps {
  /** Reveals with the resting state, after the opening gesture resolves. */
  resolved: boolean
}

/**
 * Services — thin, lowercase, right-aligned services list pinned to the right
 * edge. Shares the Rotor monospace treatment at its thinnest weight.
 */
export default function Services({ resolved }: ServicesProps) {
  return (
    <aside className="services" data-resolved={resolved}>
      <p className="services__head">music post production</p>
      <ul className="services__list">
        <li>editing</li>
        <li>tuning</li>
        <li>mixing</li>
        <li>mastering</li>
      </ul>
    </aside>
  )
}
