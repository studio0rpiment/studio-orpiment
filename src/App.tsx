import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import Logo from './components/Logo/Logo'
import Title from './components/Title/Title'
import Services from './components/Services/Services'
import type { FlipColors } from './components/Services/Services'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import './App.css'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface Wipe extends FlipColors {
  y: number
}

export default function App() {
  const { theme, toggle } = useTheme()
  // Owned here so the wordmark and the services list reveal off the same
  // gesture. Reduced-motion users start already resolved.
  const [resolved, setResolved] = useState(prefersReducedMotion)
  const [wipe, setWipe] = useState<Wipe | null>(null)
  // Explicit page colour set by a bar flip; null = follow the light/dark theme.
  const [pageColor, setPageColor] = useState<FlipColors | null>(null)
  // Hover stays locked until the pointer actually moves/clicks, so a resting
  // cursor doesn't auto-open the eye on load or right after a flip.
  const [locked, setLocked] = useState(true)

  // Apply / clear the page-colour override on the root.
  useEffect(() => {
    const root = document.documentElement
    if (pageColor) {
      root.style.setProperty('--color-bg', pageColor.bg)
      root.style.setProperty('--color-fg', pageColor.ink)
    } else {
      root.style.removeProperty('--color-bg')
      root.style.removeProperty('--color-fg')
    }
  }, [pageColor])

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

  const flipPage = (clientY: number, colors: FlipColors) => {
    if (prefersReducedMotion()) {
      setPageColor(colors)
      setLocked(true)
      return
    }
    setWipe({ y: clientY, ...colors })
  }

  // The theme toggle drops any colour override, then swaps light/dark.
  const toggleTheme = () => {
    setPageColor(null)
    toggle()
  }

  // Lids finished flooding: adopt the new page colour underneath the still-
  // covering overlay, let it paint, THEN drop the overlay and lock hover.
  const finishFlip = () => {
    if (wipe) setPageColor({ bg: wipe.bg, ink: wipe.ink })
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
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <main className="stage">
        <Title resolved={resolved} onResolve={() => setResolved(true)} />
      </main>
      <Services resolved={resolved} locked={locked} onFlipPage={flipPage} />

      {wipe && (
        <div
          className="wipe"
          style={{ '--wy': `${wipe.y}px`, '--w-fill': wipe.bg } as CSSProperties}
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
