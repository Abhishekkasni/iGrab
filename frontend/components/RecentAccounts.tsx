'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getRecentAccounts, clearRecentAccounts, RecentAccount } from '@/lib/localStorage'

export function RecentAccounts() {
  const [accounts, setAccounts] = useState<RecentAccount[]>([])
  const router = useRouter()

  useEffect(() => {
    setAccounts(getRecentAccounts())
  }, [])

  if (accounts.length === 0) return null

  return (
    <div className="fade-in" style={{ marginBottom: '32px' }}>
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: '12px'
      }}>
        <span style={{
          fontSize: '12px', fontWeight: 600,
          color: 'var(--text-muted)',
          textTransform: 'uppercase', letterSpacing: '1px',
          fontFamily: 'Syne, sans-serif',
        }}>
          Recent Accounts
        </span>
        <button
          className="btn-ghost"
          style={{ fontSize: '12px', padding: '4px 10px' }}
          onClick={() => { clearRecentAccounts(); setAccounts([]) }}
        >
          Clear
        </button>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {accounts.map(a => (
          <button
            key={a.username}
            onClick={() => router.push(`/profile/${a.username}`)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '8px 14px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '99px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-primary)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
          >
            <span style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '11px', fontWeight: 700, fontFamily: 'Syne, sans-serif',
              flexShrink: 0,
            }}>
              {a.username[0].toUpperCase()}
            </span>
            @{a.username}
          </button>
        ))}
      </div>
    </div>
  )
}