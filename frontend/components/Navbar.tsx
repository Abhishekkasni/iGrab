'use client'
import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: '64px',
      background: 'var(--bg)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      backdropFilter: 'blur(12px)',
    }}>
      <Link href="/" style={{ textDecoration: 'none' }}>
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: '22px',
          color: 'var(--text-primary)',
          letterSpacing: '-0.5px',
        }}>
          IG<span style={{ color: 'var(--accent)' }}>rab</span>
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {[
          { href: '/', label: 'Home' },
          { href: '/history', label: 'History' },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            style={{
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              padding: '6px 12px',
              borderRadius: '8px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            {label}
          </Link>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  )
}