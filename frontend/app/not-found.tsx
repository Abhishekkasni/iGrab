'use client'
import { useRouter } from 'next/navigation'

export default function NotFound() {
  const router = useRouter()
  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
      <h1 style={{
        fontFamily: 'Syne, sans-serif', fontWeight: 800,
        fontSize: '32px', letterSpacing: '-1px', marginBottom: '12px',
      }}>
        Page not found
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, marginBottom: '32px' }}>
        The link you followed may be broken, or the page may have been removed.
      </p>
      <button className="btn-accent" style={{ padding: '12px 28px', fontSize: '15px' }}
        onClick={() => router.push('/')}>
        Back to IGrab
      </button>
    </div>
  )
}