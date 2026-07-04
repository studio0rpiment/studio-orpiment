import { useEffect, useState } from 'react'
import type { CSSProperties, TransitionEvent } from 'react'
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

interface Wipe {
  y: number
  flood: string // the bar's colour (the flourish)
  resolve: string // the opposite theme's background (the landing colour)
  phase: 'flood' | 'resolve'
}

export default function App() {
  const { theme, toggle } = useTheme()
  const [resolved, setResolved] = useState(prefersReducedMotion)
  const [wipe, setWipe] = useState<Wipe | null>(null)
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

  const flipPage = (clientY: number, colors: FlipColors) => {
    // The landing colour is the opposite theme's background = current fg.
    const resolve = getComputedStyle(document.documentElement).color
    if (prefersReducedMotion()) {
      toggle()
      setLocked(true)
      return
    }
    setWipe({ y: clientY, flood: colors.bg, resolve, phase: 'flood' })
  }

  // Lids finished flooding → resolve the fill from the bar's colour to the
  // opposite theme's background.
  const onFloodEnd = () => {
    setWipe((w) => (w ? { ...w, phase: 'resolve' } : w))
  }

  // Fill resolve done → swap the theme underneath, let it paint, drop overlay.
  const onResolveEnd = (e: TransitionEvent) => {
    if (e.propertyName !== 'fill') return
    toggle()
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setWipe(null)
        setLocked(true)
      }),
    )
  }

  const fill = wipe ? (wipe.phase === 'flood' ? wipe.flood : wipe.resolve) : ''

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
          style={{ '--wy': `${wipe.y}px`, '--w-fill': fill } as CSSProperties}
        >
          <svg
            className="wipe__lid wipe__lid--upper"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            onAnimationEnd={onFloodEnd}
            onTransitionEnd={onResolveEnd}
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
