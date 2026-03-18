'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getDownloadHistory, deleteDownload, tagDownload, clearDownloadHistory, exportHistoryAsCSV, DownloadRecord } from '@/lib/localStorage'

export function DownloadHistory() {
  const [history, setHistory] = useState<DownloadRecord[]>([])
  const [tagInput, setTagInput] = useState<{ id: string; value: string } | null>(null)
  const [expanded, setExpanded] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setHistory(getDownloadHistory())
  }, [])

  const refresh = () => setHistory(getDownloadHistory())

  const handleDelete = (id: string) => {
    deleteDownload(id)
    refresh()
  }

  const handleTag = (id: string, tag: string) => {
    if (!tag.trim()) return
    tagDownload(id, tag.trim())
    setTagInput(null)
    refresh()
  }

  const handleExport = () => {
    const csv = exportHistoryAsCSV()
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'igrab-history.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (history.length === 0) return null

  const visible = expanded ? history : history.slice(0, 4)

  return (
    <div className="fade-in">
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
          Download History
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className="btn-ghost"
            style={{ fontSize: '12px', padding: '4px 10px' }}
            onClick={handleExport}
          >
            Export CSV
          </button>
          <button
            className="btn-ghost"
            style={{ fontSize: '12px', padding: '4px 10px' }}
            onClick={() => { clearDownloadHistory(); refresh() }}
          >
            Clear
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {visible.map(record => (
          <div
            key={record.id}
            className="card"
            style={{ padding: '12px 14px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}
          >
            {/* Thumbnail */}
            <div
              onClick={() => router.push(`/post/${record.shortcode}`)}
              style={{
                width: '48px', height: '48px', borderRadius: '8px',
                overflow: 'hidden', flexShrink: 0,
                background: 'var(--bg-secondary)', cursor: 'pointer',
              }}
            >
              {record.thumbnail ? (
                <img src={record.thumbnail} alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                  📷
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                <span
                  onClick={() => router.push(`/profile/${record.username}`)}
                  style={{ fontWeight: 600, fontSize: '13px', cursor: 'pointer', color: 'var(--text-primary)' }}
                >
                  @{record.username}
                </span>
                <span style={{
                  fontSize: '10px', fontWeight: 600, textTransform: 'uppercase',
                  color: 'var(--accent)', background: 'var(--accent-soft)',
                  padding: '1px 6px', borderRadius: '99px',
                }}>
                  {record.type}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                  {new Date(record.downloadedAt).toLocaleDateString()}
                </span>
              </div>

              {/* Caption preview */}
              {record.caption && (
                <p style={{
                  fontSize: '12px', color: 'var(--text-muted)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  marginBottom: '6px',
                }}>
                  {record.caption}
                </p>
              )}

              {/* Tags */}
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' }}>
                {record.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '11px', fontWeight: 500,
                    color: 'var(--accent-secondary)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    padding: '1px 8px', borderRadius: '99px',
                  }}>
                    {tag}
                  </span>
                ))}

                {tagInput?.id === record.id ? (
                  <input
                    autoFocus
                    value={tagInput.value}
                    onChange={e => setTagInput({ id: record.id, value: e.target.value })}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleTag(record.id, tagInput.value)
                      if (e.key === 'Escape') setTagInput(null)
                    }}
                    onBlur={() => setTagInput(null)}
                    placeholder="tag name..."
                    style={{
                      fontSize: '11px', padding: '1px 8px',
                      border: '1px solid var(--accent)',
                      borderRadius: '99px', outline: 'none',
                      background: 'var(--surface)',
                      color: 'var(--text-primary)',
                      width: '80px',
                    }}
                  />
                ) : (
                  <button
                    onClick={() => setTagInput({ id: record.id, value: '' })}
                    style={{
                      fontSize: '11px', color: 'var(--text-muted)',
                      background: 'none', border: '1px dashed var(--border)',
                      borderRadius: '99px', padding: '1px 8px', cursor: 'pointer',
                    }}
                  >
                    + tag
                  </button>
                )}
              </div>
            </div>

            {/* Delete */}
            <button
              onClick={() => handleDelete(record.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', fontSize: '16px', padding: '2px',
                flexShrink: 0, lineHeight: 1,
              }}
              title="Remove from history"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {history.length > 4 && (
        <button
          className="btn-ghost"
          style={{ width: '100%', padding: '10px', fontSize: '13px', marginTop: '8px' }}
          onClick={() => setExpanded(e => !e)}
        >
          {expanded ? 'Show less' : `Show ${history.length - 4} more`}
        </button>
      )}
    </div>
  )
}