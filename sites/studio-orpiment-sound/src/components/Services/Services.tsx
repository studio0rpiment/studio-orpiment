import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { usePull } from '../../hooks/usePull'
import './Services.css'

export interface FlipColors {
  bg: string
  ink: string
}

interface ServicesProps {
  /** Reveals with the resting state, after the opening gesture resolves. */
  resolved: boolean
  /** When true, hover/latch is suppressed until the pointer moves or clicks. */
  locked: boolean
  /** Flip the whole page to a bar's colour (from the click's y-position). */
  onFlipPage: (clientY: number, colors: FlipColors) => void
}

interface Service {
  label: string
  bg: string // 'inverse' = current theme foreground
  ink: string // 'inverse' = current theme background
}

const SERVICES: Service[] = [
  { label: 'musical post production', bg: 'inverse', ink: 'inverse' },
  { label: 'editing', bg: '#C71585', ink: '#F5F4ED' }, // fuchsia
  { label: 'tuning', bg: '#228B22', ink: '#F5F4ED' }, // forest green
  { label: 'mixing', bg: '#EEBD34', ink: '#2B1810' }, // orpiment
  { label: 'mastering', bg: '#FFD700', ink: '#2B1810' }, // gold
]

const LAST = SERVICES.length - 1
const APERTURE_VW = 45
// Aperture centres run from 22.5vw to 77.5vw, evenly spaced.
const FIRST_CENTER = APERTURE_VW / 2
const CENTER_STEP = (100 - APERTURE_VW) / LAST

function resolveColors(s: Service): FlipColors {
  if (s.bg === 'inverse') {
    const cs = getComputedStyle(document.documentElement)
    return { bg: cs.color, ink: cs.backgroundColor }
  }
  return { bg: s.bg, ink: s.ink }
}

function letters(text: string) {
  return [...text].map((ch, i) => (
    <span
      key={i}
      className="services__letter"
      style={{ '--i': i } as CSSProperties}
    >
      {ch === ' ' ? ' ' : ch}
    </span>
  ))
}

export default function Services({
  resolved,
  locked,
  onFlipPage,
}: ServicesProps) {
  const pullActive = usePull(SERVICES.length)
  const [shift, setShift] = useState(false)
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set())
  const [topIndex, setTopIndex] = useState<number | null>(null)

  const listRef = useRef<HTMLUListElement>(null)
  const shiftRef = useRef(false)
  const lockedRef = useRef(locked)
  lockedRef.current = locked
  const openRef = useRef(openSet)
  openRef.current = openSet

  // Which bar does a point map to? (cursor-nearest aperture, gated to the
  // aperture band vertically). null = outside the interactive region.
  const barFromPoint = (clientX: number, clientY: number): number | null => {
    const ul = listRef.current
    if (!ul) return null
    const rect = ul.getBoundingClientRect()
    const remPx =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    // Closed: the hit zone is just the thin bar. Open: expand to cover the
    // open apertures so moving over them keeps them active.
    const margin = openRef.current.size ? 9.5 * remPx : 0
    if (clientY < rect.top - margin || clientY > rect.bottom + margin) return null
    const xvw = (clientX / window.innerWidth) * 100
    const idx = Math.round((xvw - FIRST_CENTER) / CENTER_STEP)
    return Math.max(0, Math.min(LAST, idx))
  }

  // Track Shift from any input's shiftKey (robust to lost keyboard focus).
  useEffect(() => {
    const sync = (e: KeyboardEvent | PointerEvent | MouseEvent) => {
      const s = e.shiftKey
      if (s === shiftRef.current) return
      shiftRef.current = s
      setShift(s)
      setOpenSet(new Set()) // reset latches when the mode flips
    }
    window.addEventListener('keydown', sync)
    window.addEventListener('keyup', sync)
    window.addEventListener('pointermove', sync)
    window.addEventListener('pointerdown', sync)
    return () => {
      window.removeEventListener('keydown', sync)
      window.removeEventListener('keyup', sync)
      window.removeEventListener('pointermove', sync)
      window.removeEventListener('pointerdown', sync)
    }
  }, [])

  // DEFAULT mode: foreground + latch the cursor-nearest bar as you move.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (lockedRef.current) return
      const idx = barFromPoint(e.clientX, e.clientY)
      if (shiftRef.current) {
        if (idx == null) setTopIndex(null) // left the band
        return
      }
      setTopIndex(idx) // null when outside the band → nothing active
      if (idx != null) {
        setOpenSet((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)))
      } else {
        setOpenSet((prev) => (prev.size ? new Set() : prev)) // empty space closes all
      }
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Click: flip to a bar's colour; a click in empty space closes them all.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (shiftRef.current) {
        const li = (e.target as HTMLElement).closest(
          '.services__bar',
        ) as HTMLElement | null
        if (!li) {
          setOpenSet(new Set())
          return
        }
        const idx = Number(li.dataset.index)
        setOpenSet(new Set())
        setTopIndex(null)
        onFlipPage(e.clientY, resolveColors(SERVICES[idx]))
        return
      }
      const idx = barFromPoint(e.clientX, e.clientY)
      if (idx == null) {
        setOpenSet(new Set()) // empty space closes the bubbles
        setTopIndex(null)
        return
      }
      setOpenSet(new Set())
      setTopIndex(null)
      onFlipPage(e.clientY, resolveColors(SERVICES[idx]))
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [onFlipPage])

  return (
    <aside
      className="services"
      data-resolved={resolved}
      data-locked={locked}
      data-shift={shift}
      data-active={topIndex !== null}
      style={{ '--last': LAST } as CSSProperties}
    >
      <ul className="services__list" ref={listRef}>
        {SERVICES.map((s, idx) => {
          const vars: Record<string, string | number> = {
            '--bi': idx,
            '--n': [...s.label].length,
          }
          if (s.bg !== 'inverse') {
            vars['--bar-bg'] = s.bg
            vars['--bar-ink'] = s.ink
          }
          return (
            <li
              key={s.label}
              className="services__bar"
              data-index={idx}
              data-flip={idx === pullActive}
              data-open={!shift && openSet.has(idx)}
              data-top={idx === topIndex}
              onPointerEnter={() => {
                if (shiftRef.current) setTopIndex(idx)
              }}
              style={vars as CSSProperties}
            >
              <span className="services__word">{letters(s.label)}</span>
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
          )
        })}
      </ul>
    </aside>
  )
}
