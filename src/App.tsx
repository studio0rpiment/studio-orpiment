import { useState } from 'react'
import Logo from './components/Logo/Logo'
import Title from './components/Title/Title'
import Services from './components/Services/Services'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import './App.css'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const { theme, toggle } = useTheme()
  // Owned here so the wordmark and the services list reveal off the same
  // gesture. Reduced-motion users start already resolved.
  const [resolved, setResolved] = useState(prefersReducedMotion)

  return (
    <>
      <Logo />
      <ThemeToggle theme={theme} onToggle={toggle} />
      <main className="stage">
        <Title resolved={resolved} onResolve={() => setResolved(true)} />
      </main>
      <Services resolved={resolved} />
    </>
  )
}
