import Logo from './components/Logo/Logo'
import Title from './components/Title/Title'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import './App.css'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <Logo />
      <ThemeToggle theme={theme} onToggle={toggle} />
      <main className="stage">
        <Title />
      </main>
    </>
  )
}
