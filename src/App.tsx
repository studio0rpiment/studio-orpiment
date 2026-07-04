import { useEffect, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import Logo from './components/Logo/Logo'
import Title from './components/Title/Title'
import Services from './components/Services/Services'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import './App.css'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface Wipe {
  y: number
  color: string // captured target colour, so it survives the theme swap
}

export default function App() {
  const { theme, toggle } = useTheme()
  // Owned here so the wordmark and the services list reveal off the same
  // gesture. Reduced-motion users start already resolved.
  const [resolved, setResolved] = useState(prefersReducedMotion)
  const [wipe, setWipe] = useState<Wipe | null>(null)
  // Hover stays locked until the pointer actually moves/clicks, so a resting
  // cursor doesn't auto-open the eye on load or right after a flip.
  const [locked, setLocked] = useState(true)

  // Release the hover lock on the first real pointer activity.
  useEffect(() => {
    if (!locked) return
    const unlock = () => setLocked(false)
    window.addEventListener('pointermove', unlock, { once: true })
    window.addEventListener('pointerdown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointermove', unlock)
      window.removeEventListener('pointerdown', unlock)
    }
  }, [locked])

  const flipPage = (e: MouseEvent) => {
    // Resolve --color-fg to a concrete colour (html's computed `color`), so the
    // captured value is a real rgb() that survives the theme swap.
    const color = getComputedStyle(document.documentElement).color
    if (prefersReducedMotion()) {
      toggle()
      setLocked(true)
      return
    }
    setWipe({ y: e.clientY, color })
  }

  // Called when the lids finish flooding. Swap the theme underneath the still-
  // covering overlay, let the new theme paint, THEN drop the overlay and lock.
  const finishFlip = () => {
    toggle()
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setWipe(null)
        setLocked(true)
      }),
    )
  }

  return (
    <>
      <Logo />
      <ThemeToggle theme={theme} onToggle={toggle} />
      <main className="stage">
        <Title resolved={resolved} onResolve={() => setResolved(true)} />
      </main>
      <Services resolved={resolved} locked={locked} onFlipPage={flipPage} />

      {wipe && (
        <div
          className="wipe"
          style={
            { '--wy': `${wipe.y}px`, '--w-fill': wipe.color } as CSSProperties
          }
        >
          <svg
            className="wipe__lid wipe__lid--upper"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            onAnimationEnd={finishFlip}
          >
            <path d="M0 100H100C82 100 64 0 50 0C36 0 18 100 0 100Z" />
          </svg>
          <svg
            className="wipe__lid wipe__lid--lower"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0H100C82 0 64 100 50 100C36 100 18 0 0 0Z" />
          </svg>
        </div>
      )}
    </>
  )
}
