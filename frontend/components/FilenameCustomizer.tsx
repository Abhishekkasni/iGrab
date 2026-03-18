'use client'
import { useState } from 'react'

const TOKENS = ['{username}', '{shortcode}', '{date}', '{type}', '{quality}']

interface Props {
  username: string
  shortcode: string
  type: string
  quality: string
  onChange: (filename: string) => void
}

function buildFilename(pattern: string, vars: Record<string, string>): string {
  return Object.entries(vars).reduce(
    (acc, [k, v]) => acc.replace(new RegExp(`\\{${k}\\}`, 'g'), v),
    pattern
  ).replace(/[^a-zA-Z0-9_\-\.]/g, '_')
}

export function FilenameCustomizer({ username, shortcode, type, quality, onChange }: Props) {
  const [pattern, setPattern] = useState('{username}_{shortcode}_{quality}')
  const [open, setOpen] = useState(false)

  const vars = {
    username,
    shortcode,
    date: new Date().toISOString().split('T')[0],
    type,
    quality,
  }

  const preview = buildFilename(pattern, vars)

  const handleChange = (val: string) => {
    setPattern(val)
    onChange(buildFilename(val, vars))
  }

  return (
    <div style={{ marginTop: '12px' }}>
      <button
        className="btn-ghost"
        style={{ fontSize: '12px', padding: '5px 12px' }}
        onClick={() => setOpen(o => !o)}
      >
        ✏️ {open ? 'Hide' : 'Customize filename'}
      </button>

      {open && (
        <div className="fade-in" style={{
          marginTop: '10px',
          padding: '14px',
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border)',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Pattern tokens:
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
            {TOKENS.map(t => (
              <button
                key={t}
                onClick={() => handleChange(pattern + t)}
                style={{
                  fontSize: '11px', padding: '3px 8px',
                  background: 'var(--accent-soft)', color: 'var(--accent)',
                  border: '1px solid var(--accent)',
                  borderRadius: '99px', cursor: 'pointer',
                  fontFamily: 'monospace',
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <input
            className="input-base"
            style={{ padding: '8px 12px', fontSize: '13px', marginBottom: '8px', fontFamily: 'monospace' }}
            value={pattern}
            onChange={e => handleChange(e.target.value)}
            placeholder="{username}_{shortcode}_{quality}"
          />

          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Preview: <span style={{
              fontFamily: 'monospace', color: 'var(--text-primary)',
              background: 'var(--surface)', padding: '1px 6px',
              borderRadius: '4px', border: '1px solid var(--border)',
            }}>
              {preview}.mp4
            </span>
          </div>
        </div>
      )}
    </div>
  )
}