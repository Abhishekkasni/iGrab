'use client'
import { useState } from 'react'
import { IGPost } from '@/types'
import { PostCard } from './PostCard'

type FilterType = 'all' | 'post' | 'reel' | 'igtv'

export function ProfileGrid({ posts, isPrivate }: { posts: IGPost[]; isPrivate: boolean }) {
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered = posts.filter(p => filter === 'all' || p.type === filter)

  return (
    <div>
      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {(['all', 'post', 'reel', 'igtv'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '7px 16px',
              fontSize: '13px',
              fontWeight: 600,
              fontFamily: 'Syne, sans-serif',
              borderRadius: '99px',
              border: '1px solid var(--border)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: filter === f ? 'var(--accent)' : 'var(--surface)',
              color: filter === f ? 'white' : 'var(--text-secondary)',
              borderColor: filter === f ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {f === 'all' ? 'All' : f === 'post' ? '📷 Posts' : f === 'reel' ? '🎬 Reels' : '📺 IGTV'}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isPrivate ? (
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔒</div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '6px' }}>
            Private Account
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            This account's posts are not publicly accessible.
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>No posts found.</div>
        </div>
      ) : (
        <div
          className="profile-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '12px',
          }}
        >
          {filtered.map(post => (
            <PostCard key={post.shortcode} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}