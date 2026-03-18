'use client'
import { useState } from 'react'

interface Props {
  hashtags: string[]
}

export function HashtagExtractor({ hashtags }: Props) {
  const [copied, setCopied] = useState<string | null>(null)

  const copyOne = (tag: string) => {
    navigator.clipboard.writeText(`#${tag}`)
    setCopied(tag)
    setTimeout(() => setCopied(null), 1500)
  }

  const copyAll = () => {
    navigator.clipboard.writeText(hashtags.map(h => `#${h}`).join(' '))
    setCopied('__all__')
    setTimeout(() => setCopied(null), 1500)
  }

  if (hashtags.length === 0) {
    return (
      <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
        No hashtags found in this post.
      </p>
    )
  }

  return (
    <div className="fade-in">
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: '14px',
      }}>
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700 }}>
          Hashtags ({hashtags.length})
        </h3>
        <button
          className="btn-ghost"
          style={{ fontSize: '12px', padding: '6px 12px' }}
          onClick={copyAll}
        >
          {copied === '__all__' ? '✓ Copied all!' : 'Copy all'}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        {hashtags.map(tag => (
          <button
            key={tag}
            onClick={() => copyOne(tag)}
            style={{
              padding: '6px 12px', fontSize: '13px', fontWeight: 500,
              borderRadius: '99px', cursor: 'pointer',
              border: '1px solid var(--border)',
              background: copied === tag ? 'var(--accent)' : 'var(--bg-secondary)',
              color: copied === tag ? 'white' : 'var(--accent)',
              transition: 'all 0.15s',
            }}
          >
            {copied === tag ? '✓' : '#'}{tag}
          </button>
        ))}
      </div>

      {/* Instagram search shortcut */}
      <div style={{
        padding: '10px 14px',
        background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border)',
        fontSize: '12px',
        color: 'var(--text-muted)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span>Search these hashtags on Instagram</span>
        
          <a href={`https://www.instagram.com/explore/tags/${hashtags[0]}/`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '12px', textDecoration: 'none' }}
        >
          Explore #{hashtags[0]} →
        </a>
      </div>
    </div>
  )
}