'use client'
import { useState } from 'react'

interface Props {
  transcript: string
  loading?: boolean
}

export function TranscriptPanel({ transcript, loading }: Props) {
  const [copied, setCopied] = useState(false)
  const [wordWrap, setWordWrap] = useState(true)

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const wordCount = transcript.trim()
    ? transcript.trim().split(/\s+/).length
    : 0

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 14, width: `${95 - i * 8}%` }} />
        ))}
      </div>
    )
  }

  if (!transcript) {
    return (
      <div style={{ textAlign: 'center', padding: '24px 0' }}>
        <div style={{ fontSize: '32px', marginBottom: '10px' }}>🎙️</div>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Transcript not available.<br />
          This may be an image post or audio could not be detected.
        </p>
      </div>
    )
  }

  return (
    <div className="fade-in">
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px',
      }}>
        <div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700 }}>
            Transcript
          </h3>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {wordCount} words
          </span>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className="btn-ghost"
            style={{ fontSize: '12px', padding: '5px 10px' }}
            onClick={() => setWordWrap(w => !w)}
          >
            {wordWrap ? 'Unwrap' : 'Wrap'}
          </button>
          <button
            className="btn-ghost"
            style={{ fontSize: '12px', padding: '5px 10px' }}
            onClick={handleCopy}
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        padding: '16px',
        fontSize: '13px',
        lineHeight: 1.8,
        color: 'var(--text-secondary)',
        whiteSpace: wordWrap ? 'pre-wrap' : 'nowrap',
        overflowX: wordWrap ? 'visible' : 'auto',
        maxHeight: '280px',
        overflowY: 'auto',
      }}>
        {transcript}
      </div>
    </div>
  )
}