import './Title.css'

type Phase = 'enter' | 'resolved'

interface TitleProps {
  /** True once the opening gesture has resolved (or immediately if reduced motion). */
  resolved: boolean
  /** Fired when the resolve animation ends — the action that advances state. */
  onResolve: () => void
}

/**
 * Title — the opening gesture.
 *
 * On load the Purple Haze display type starts at its biggest (wght/wdth 900)
 * and resolves to thin over 1.5s, alpha-fading through its second half. When
 * that animation ENDS (the action) the parent flips to the resolved state:
 * the Purple Haze layer is held out and the Rotor wordmark takes over.
 *
 * State is owned by <App> so the resting content (wordmark + services list)
 * can reveal together off this same event.
 */
export default function Title({ resolved, onResolve }: TitleProps) {
  const phase: Phase = resolved ? 'resolved' : 'enter'

  return (
    <h1 className="title" aria-label="Studio Orpiment Sound">
      <span
        className="title__haze"
        data-phase={phase}
        aria-hidden="true"
        onAnimationEnd={onResolve}
      >
        <span className="title__word">Sound</span>
      </span>
      <span className="title__rotor" data-phase={phase} aria-hidden="true">
        Studio 0rpiment Sound
      </span>
    </h1>
  )
}
