import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const systemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

/** Optional ?theme=light|dark override — handy for previewing either mode
 *  (and its opening gesture) without changing your OS setting. */
const urlTheme = (): Theme | null => {
  const t = new URLSearchParams(window.location.search).get('theme')
  return t === 'light' || t === 'dark' ? t : null
}

/**
 * useTheme — action-driven light/dark state.
 *
 * Defaults to the OS setting. A toggle action inverts it. Until the user
 * takes that action, the app keeps following the system (so switching your OS
 * appearance updates the page). Once toggled, the explicit choice sticks.
 *
 * State is applied by writing `data-theme` on <html>; the actual colors live
 * in tokens.css, so this hook only decides light vs dark, never styling.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => urlTheme() ?? systemTheme())
  // A URL override counts as an explicit choice, so we don't let the system
  // listener stomp it.
  const userChose = useRef(urlTheme() !== null)

  // Reflect state onto the document (the only side effect).
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Follow the OS only while the user hasn't made an explicit choice.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (!userChose.current) setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => {
    userChose.current = true
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle }
}
