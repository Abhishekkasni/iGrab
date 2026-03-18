'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { IGPost } from '@/types'
import { formatCount } from '@/lib/api'

export function PostCard({ post }: { post: IGPost }) {
  const router = useRouter()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => router.push(`/post/${post.shortcode}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        aspectRatio: '1',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        cursor: 'pointer',
        background: 'var(--bg-secondary)',
      }}
    >
      <img
        src={post.thumbnail}
        alt={post.caption.slice(0, 40)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      {/* Type badge */}
      <div style={{
        position: 'absolute', top: '8px', right: '8px',
        fontSize: '14px',
        background: 'rgba(0,0,0,0.5)',
        borderRadius: '6px',
        padding: '2px 6px',
      }}>
        {post.type === 'reel' ? '🎬' : post.type === 'igtv' ? '📺' : post.mediaItems.length > 1 ? '🗂' : '📷'}
      </div>

      {/* Hover overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,0.55)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.2s',
      }}>
        <div style={{ display: 'flex', gap: '16px', color: 'white', fontSize: '14px', fontWeight: 600 }}>
          <span>❤️ {formatCount(post.likes)}</span>
          <span>💬 {formatCount(post.comments)}</span>
        </div>
        <span style={{
          fontSize: '12px', color: 'rgba(255,255,255,0.8)',
          padding: '4px 10px',
          background: 'rgba(255,255,255,0.15)',
          borderRadius: '99px',
        }}>
          Click to open
        </span>
      </div>
    </div>
  )
}