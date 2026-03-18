'use client'
import { useTheme } from './ThemeProvider'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      className="btn-ghost"
      style={{ padding: '8px 12px', fontSize: '18px', lineHeight: 1 }}
      title={theme === 'light' ? 'Switch to dark' : 'Switch to light'}
    >
      {theme === 'light' ? '☽' : '○'}
    </button>
  )
}