import { useState } from 'react'
import './Title.css'

type Phase = 'enter' | 'resolved'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Title — the opening gesture.
 *
 * On load the Purple Haze display type starts at its biggest (wght/wdth 900)
 * and resolves to thin over 1.5s. When that animation ENDS — the action that
 * dictates the next state — we move to the 'resolved' phase: the Purple Haze
 * layer alpha-fades out while the Rotor wordmark ("Studio 0rpiment Sound",
 * zero for the O) fades in as the resting state. No timers drive this; the
 * animationend event does.
 *
 * Reduced-motion users skip straight to the resolved wordmark.
 */
export default function Title() {
  const [phase, setPhase] = useState<Phase>(() =>
    prefersReducedMotion() ? 'resolved' : 'enter',
  )

  return (
    <h1 className="title" aria-label="Studio Orpiment Sound">
      <span
        className="title__haze"
        data-phase={phase}
        aria-hidden="true"
        onAnimationEnd={() => setPhase('resolved')}
      >
        Studio Orpiment Sound
      </span>
      <span className="title__rotor" data-phase={phase} aria-hidden="true">
        Studio 0rpiment Sound
      </span>
    </h1>
  )
}
