import { useEffect, useRef, useState } from 'react'

/**
 * usePull — maps a vertical pull/drag on the page to how many items are
 * "flipped", rippling as the finger moves. Pulling down flips the items
 * top-to-bottom; ending the gesture springs them back.
 *
 * Action-driven: touch events set the count and touchend resets it to 0. No
 * timers — the reset is the touchend action, and the spring-back is the CSS
 * transition already on the letters. Also, registering a touch listener here
 * enables :active (hold-to-flip) on iOS as a side benefit.
 */
export function usePull(count: number, threshold = 220) {
  const [flipped, setFlipped] = useState(0)
  const startY = useRef<number | null>(null)

  useEffect(() => {
    const onStart = (e: TouchEvent) => {
      startY.current = e.touches[0]?.clientY ?? null
    }
    const onMove = (e: TouchEvent) => {
      if (startY.current == null) return
      const dy = (e.touches[0]?.clientY ?? startY.current) - startY.current
      // Suppress iOS pull-to-refresh so the flip owns the downward pull. Only
      // for single-finger drags, so pinch-zoom is untouched.
      if (dy > 0 && e.touches.length === 1 && e.cancelable) e.preventDefault()
      const p = Math.max(0, Math.min(1, dy / threshold)) // downward pull only
      setFlipped(Math.round(p * count))
    }
    const onEnd = () => {
      startY.current = null
      setFlipped(0)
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

  return flipped
}
