'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  getDownloadHistory,
  deleteDownload,
  tagDownload,
  clearDownloadHistory,
  exportHistoryAsCSV,
  DownloadRecord,
} from '@/lib/localStorage'
import { SearchBox } from '@/components/SearchBox'

export default function HistoryPage() {
  const [history, setHistory] = useState<DownloadRecord[]>([])
  const [search, setSearch] = useState('')
  const [filterTag, setFilterTag] = useState<string | null>(null)
  const [tagInput, setTagInput] = useState<{ id: string; value: string } | null>(null)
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

  const allTags = [...new Set(history.flatMap(h => h.tags))]

  const filtered = history.filter(h => {
    const matchesSearch = search === '' ||
      h.username.toLowerCase().includes(search.toLowerCase()) ||
      h.caption?.toLowerCase().includes(search.toLowerCase()) ||
      h.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    const matchesTag = !filterTag || h.tags.includes(filterTag)
    return matchesSearch && matchesTag
  })

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '32px 24px 80px' }}>

      <div style={{ marginBottom: '32px' }}>
        <SearchBox compact />
      </div>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px',
      }}>
        <div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: '28px', letterSpacing: '-0.5px', marginBottom: '4px',
          }}>
            Download History
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            {history.length} item{history.length !== 1 ? 's' : ''} saved locally
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className="btn-ghost"
            style={{ fontSize: '13px', padding: '8px 16px' }}
            onClick={handleExport}
            disabled={history.length === 0}
          >
            Export CSV
          </button>
          <button
            className="btn-ghost"
            style={{ fontSize: '13px', padding: '8px 16px', color: 'var(--accent)' }}
            onClick={() => { clearDownloadHistory(); refresh() }}
            disabled={history.length === 0}
          >
            Clear all
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="card" style={{ padding: '64px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '8px' }}>
            No downloads yet
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Posts you download will appear here.
          </p>
          <button
            className="btn-accent"
            style={{ padding: '10px 24px', fontSize: '14px' }}
            onClick={() => router.push('/')}
          >
            Start grabbing
          </button>
        </div>
      ) : (
        <>
          {/* Search + tag filters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            <input
              className="input-base"
              style={{ padding: '10px 14px', fontSize: '14px' }}
              placeholder="Search by username, caption or tag..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {allTags.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Filter:</span>
                <button
                  onClick={() => setFilterTag(null)}
                  style={{
                    fontSize: '12px', padding: '3px 10px', borderRadius: '99px',
                    border: '1px solid var(--border)', cursor: 'pointer',
                    background: !filterTag ? 'var(--accent)' : 'var(--surface)',
                    color: !filterTag ? 'white' : 'var(--text-secondary)',
                  }}
                >
                  All
                </button>
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setFilterTag(tag === filterTag ? null : tag)}
                    style={{
                      fontSize: '12px', padding: '3px 10px', borderRadius: '99px',
                      border: '1px solid var(--border)', cursor: 'pointer',
                      background: filterTag === tag ? 'var(--accent)' : 'var(--surface)',
                      color: filterTag === tag ? 'white' : 'var(--text-secondary)',
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results count */}
          {search || filterTag ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Showing {filtered.length} of {history.length} items
            </p>
          ) : null}

          {/* History list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filtered.length === 0 ? (
              <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                  No results match your search.
                </p>
              </div>
            ) : (
              filtered.map(record => (
                <div key={record.id} className="card"
                  style={{ padding: '14px 16px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>

                  {/* Thumbnail */}
                  <div
                    onClick={() => router.push(`/post/${record.shortcode}`)}
                    style={{
                      width: '56px', height: '56px', borderRadius: '10px',
                      overflow: 'hidden', flexShrink: 0,
                      background: 'var(--bg-secondary)', cursor: 'pointer',
                    }}
                  >
                    {record.thumbnail ? (
                      <img src={record.thumbnail} alt=""
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{
                        width: '100%', height: '100%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '22px',
                      }}>📷</div>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      display: 'flex', alignItems: 'center',
                      gap: '8px', marginBottom: '4px', flexWrap: 'wrap',
                    }}>
                      <span
                        onClick={() => router.push(`/profile/${record.username}`)}
                        style={{ fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}
                      >
                        @{record.username}
                      </span>
                      <span style={{
                        fontSize: '10px', fontWeight: 600, textTransform: 'uppercase',
                        color: 'var(--accent)', background: 'var(--accent-soft)',
                        padding: '2px 8px', borderRadius: '99px',
                      }}>
                        {record.type}
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                        {new Date(record.downloadedAt).toLocaleDateString(undefined, {
                          day: 'numeric', month: 'short', year: 'numeric',
                        })}
                      </span>
                    </div>

                    {record.filename && (
                      <div style={{
                        fontSize: '11px', color: 'var(--text-muted)',
                        fontFamily: 'monospace', marginBottom: '6px',
                      }}>
                        {record.filename}
                      </div>
                    )}

                    {record.caption && (
                      <p style={{
                        fontSize: '12px', color: 'var(--text-muted)',
                        overflow: 'hidden', textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap', marginBottom: '8px',
                      }}>
                        {record.caption}
                      </p>
                    )}

                    {/* Tags */}
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' }}>
                      {record.tags.map(tag => (
                        <span
                          key={tag}
                          onClick={() => setFilterTag(tag)}
                          style={{
                            fontSize: '11px', fontWeight: 500,
                            color: 'var(--accent-secondary)',
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border)',
                            padding: '2px 8px', borderRadius: '99px',
                            cursor: 'pointer',
                          }}
                        >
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
                          placeholder="tag..."
                          style={{
                            fontSize: '11px', padding: '2px 8px',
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
                            background: 'none',
                            border: '1px dashed var(--border)',
                            borderRadius: '99px', padding: '2px 8px',
                            cursor: 'pointer',
                          }}
                        >
                          + tag
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
                    <button
                      onClick={() => router.push(`/post/${record.shortcode}`)}
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '5px 10px' }}
                    >
                      Open
                    </button>
                    <button
                      onClick={() => handleDelete(record.id)}
                      style={{
                        fontSize: '12px', padding: '5px 10px',
                        background: 'none', border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                        color: 'var(--accent)', transition: 'all 0.2s',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  )
}