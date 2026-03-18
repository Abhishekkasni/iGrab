'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter()

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '64px', marginBottom: '16px' }}>⚠️</div>
      <h1 style={{
        fontFamily: 'Syne, sans-serif', fontWeight: 800,
        fontSize: '28px', letterSpacing: '-1px', marginBottom: '12px',
      }}>
        Something went wrong
      </h1>

      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        padding: '12px 16px',
        marginBottom: '28px',
        fontFamily: 'monospace',
        fontSize: '13px',
        color: 'var(--accent)',
        textAlign: 'left',
        wordBreak: 'break-word',
      }}>
        {error.message || 'An unexpected error occurred'}
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button
          className="btn-accent"
          style={{ padding: '10px 24px', fontSize: '14px' }}
          onClick={reset}
        >
          Try again
        </button>
        <button
          className="btn-ghost"
          style={{ padding: '10px 24px', fontSize: '14px' }}
          onClick={() => router.push('/')}
        >
          Go home
        </button>
      </div>
    </div>
  )
}