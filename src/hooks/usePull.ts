import { useEffect, useRef, useState } from 'react'

/**
 * usePull — maps a vertical pull/drag on the page to the SINGLE active item at
 * the ripple front, so only one is open at a time (the previous shuts as the
 * ripple moves on). Pulling further down advances the active index; ending the
 * gesture clears it (returns null).
 *
 * Action-driven: touch events set the index and touchend resets it. No timers —
 * the reset is the touchend action, and the spring-back is the CSS transition.
 * Also, registering a touch listener here enables :active (hold-to-flip) on iOS.
 */
export function usePull(count: number, threshold = 220): number | null {
  const [active, setActive] = useState<number | null>(null)
  const startY = useRef<number | null>(null)

  useEffect(() => {
    const onStart = (e: TouchEvent) => {
      startY.current = e.touches[0]?.clientY ?? null
    }
    const onMove = (e: TouchEvent) => {
      if (startY.current == null) return
      const dy = (e.touches[0]?.clientY ?? startY.current) - startY.current
      if (dy <= 0) {
        setActive(null)
        return
      }
      // Suppress iOS pull-to-refresh so the flip owns the downward pull. Only
      // for single-finger drags, so pinch-zoom is untouched.
      if (e.touches.length === 1 && e.cancelable) e.preventDefault()
      const p = Math.min(1, dy / threshold)
      setActive(Math.min(count - 1, Math.floor(p * count)))
    }
    const onEnd = () => {
      startY.current = null
      setActive(null)
    }

    window.addEventListener('touchstart', onStart, { passive: true })
    // Non-passive so onMove can preventDefault the pull-to-refresh.
    window.addEventListener('touchmove', onMove, { passive: false })
    window.addEventListener('touchend', onEnd)
    window.addEventListener('touchcancel', onEnd)
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onEnd)
      window.removeEventListener('touchcancel', onEnd)
    }
  }, [count, threshold])

  return active
}
