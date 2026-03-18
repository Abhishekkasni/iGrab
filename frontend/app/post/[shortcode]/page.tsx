'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import {
  fetchPost, fetchComments, fetchDownloadOptions,
  fetchTranscript, translateText, formatCount, timeAgo
} from '@/lib/api'
import { IGPost, IGComment, DownloadOption } from '@/types'
import { saveDownload } from '@/lib/localStorage'
import { SearchBox } from '@/components/SearchBox'
import { FilenameCustomizer } from '@/components/FilenameCustomizer'
import { CommentPanel } from '@/components/CommentPanel'
import { HashtagExtractor } from '@/components/HashtagExtractor'
import { TranscriptPanel } from '@/components/TranscriptPanel'

const LANGS = [
  { code: 'hi', label: '🇮🇳 Hindi' },
  { code: 'es', label: '🇪🇸 Spanish' },
  { code: 'fr', label: '🇫🇷 French' },
  { code: 'de', label: '🇩🇪 German' },
  { code: 'ja', label: '🇯🇵 Japanese' },
  { code: 'ar', label: '🇸🇦 Arabic' },
  { code: 'pt', label: '🇧🇷 Portuguese' },
  { code: 'ru', label: '🇷🇺 Russian' },
]

const TABS = [
  { id: 'download', label: '📥 Download' },
  { id: 'comments', label: '💬 Comments' },
  { id: 'transcript', label: '📝 Transcript' },
  { id: 'hashtags', label: '#️⃣ Hashtags' },
  { id: 'translate', label: '🌐 Translate' },
] as const

type TabId = typeof TABS[number]['id']

export default function PostPage() {
  const { shortcode } = useParams<{ shortcode: string }>()

  const [post, setPost] = useState<IGPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<TabId>('download')
  const [tabLoading, setTabLoading] = useState(false)

  const [downloadOptions, setDownloadOptions] = useState<DownloadOption[]>([])
  const [comments, setComments] = useState<IGComment[]>([])
  const [transcript, setTranscript] = useState('')
  const [translated, setTranslated] = useState('')
  const [selectedLang, setSelectedLang] = useState('hi')
  const [customFilename, setCustomFilename] = useState('')

  useEffect(() => {
    if (!shortcode) return
    fetchPost(shortcode)
      .then(p => {
        setPost(p)
        loadTab('download', p)
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [shortcode])

  const loadTab = async (tab: TabId, p?: IGPost) => {
    const currentPost = p || post
    if (!currentPost) return
    setActiveTab(tab)
    setTabLoading(true)
    try {
      if (tab === 'download' && downloadOptions.length === 0) {
        setDownloadOptions(await fetchDownloadOptions(shortcode))
      }
      if (tab === 'comments' && comments.length === 0) {
        setComments(await fetchComments(shortcode))
      }
      if (tab === 'transcript' && !transcript) {
        setTranscript(await fetchTranscript(shortcode))
      }
    } finally {
      setTabLoading(false)
    }
  }

  const handleDownload = (opt: DownloadOption) => {
    if (!post) return
    const filename = customFilename || `${post.username}_${post.shortcode}_${opt.quality || opt.label}`
    saveDownload({
      url: opt.url,
      shortcode: post.shortcode,
      username: post.username,
      type: post.type,
      thumbnail: post.thumbnail,
      caption: post.caption,
      filename,
    })
    window.open(opt.url, '_blank')
  }

  const handleTranslate = async () => {
    if (!post) return
    setTabLoading(true)
    try {
      setTranslated(await translateText(post.caption, selectedLang))
    } finally {
      setTabLoading(false)
    }
  }

  if (loading) return <PostSkeleton />
  if (error || !post) return <ErrorState message={error || 'Post not found'} />

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 24px 80px' }}>

      <div style={{ marginBottom: '32px' }}>
        <SearchBox compact />
      </div>

      <div
        className="post-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          alignItems: 'start',
        }}
      >
        {/* Left — media + meta */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            background: 'var(--bg-secondary)',
            aspectRatio: '1',
          }}>
            <img
              src={post.thumbnail}
              alt="Post"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <img
                src={post.avatarUrl}
                alt={post.username}
                style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{post.displayName}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  @{post.username} · {timeAgo(post.postedAt)}
                </div>
              </div>
              <span style={{
                marginLeft: 'auto',
                fontSize: '11px', fontWeight: 600,
                background: 'var(--accent-soft)', color: 'var(--accent)',
                padding: '3px 10px', borderRadius: '99px',
                textTransform: 'uppercase', letterSpacing: '0.5px',
              }}>
                {post.type}
              </span>
            </div>

            <p style={{
              fontSize: '13px', color: 'var(--text-secondary)',
              lineHeight: 1.6, marginBottom: '12px',
            }}>
              {post.caption}
            </p>

            <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <span>❤️ {formatCount(post.likes)}</span>
              <span>💬 {formatCount(post.comments)}</span>
              {post.views && <span>👁 {formatCount(post.views)}</span>}
            </div>
          </div>
        </div>

        {/* Right — tabs */}
        <div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => loadTab(tab.id)}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px', fontWeight: 600,
                  fontFamily: 'Syne, sans-serif',
                  borderRadius: '99px',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: activeTab === tab.id ? 'var(--accent)' : 'var(--surface)',
                  color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                  borderColor: activeTab === tab.id ? 'var(--accent)' : 'var(--border)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="card" style={{ padding: '20px', minHeight: '320px' }}>
            {tabLoading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 16, width: `${80 - i * 10}%` }} />
                ))}
              </div>
            ) : (
              <>
                {activeTab === 'download' && (
                  <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <h3 style={{
                      fontFamily: 'Syne, sans-serif', fontSize: '15px',
                      fontWeight: 700, marginBottom: '4px',
                    }}>
                      Download Options
                    </h3>
                    {downloadOptions.map(opt => (
                      <div key={opt.label} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '12px 14px',
                        background: 'var(--bg-secondary)',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border)',
                      }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '14px' }}>{opt.label}</div>
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {opt.quality}{opt.sizeMb ? ` · ${opt.sizeMb} MB` : ''}
                          </div>
                        </div>
                        <button
                          className="btn-accent"
                          style={{ padding: '8px 16px', fontSize: '13px' }}
                          onClick={() => handleDownload(opt)}
                        >
                          ↓ Save
                        </button>
                      </div>
                    ))}
                    <FilenameCustomizer
                      username={post.username}
                      shortcode={post.shortcode}
                      type={post.type}
                      quality={downloadOptions[0]?.quality || 'HD'}
                      onChange={setCustomFilename}
                    />
                  </div>
                )}

                {activeTab === 'comments' && (
                  <CommentPanel comments={comments} totalCount={post.comments} />
                )}

                {activeTab === 'transcript' && (
                  <TranscriptPanel transcript={transcript} />
                )}

                {activeTab === 'hashtags' && (
                  <HashtagExtractor hashtags={post.hashtags} />
                )}

                {activeTab === 'translate' && (
                  <div className="fade-in">
                    <h3 style={{
                      fontFamily: 'Syne, sans-serif', fontSize: '15px',
                      fontWeight: 700, marginBottom: '14px',
                    }}>
                      Translate Caption
                    </h3>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                      <select
                        value={selectedLang}
                        onChange={e => setSelectedLang(e.target.value)}
                        className="input-base"
                        style={{ padding: '8px 12px', fontSize: '13px' }}
                      >
                        {LANGS.map(l => (
                          <option key={l.code} value={l.code}>{l.label}</option>
                        ))}
                      </select>
                      <button
                        className="btn-accent"
                        style={{ padding: '8px 16px', fontSize: '13px', whiteSpace: 'nowrap' }}
                        onClick={handleTranslate}
                      >
                        Translate
                      </button>
                    </div>
                    {translated && (
                      <div style={{
                        background: 'var(--bg-secondary)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '14px',
                        fontSize: '13px', lineHeight: 1.7,
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border)',
                      }}>
                        {translated}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function PostSkeleton() {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 24px' }}>
      <div className="skeleton" style={{ height: 52, borderRadius: 'var(--radius)', marginBottom: 32 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 'var(--radius-lg)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 20, width: `${90 - i * 10}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>😕</div>
      <h2 style={{
        fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '8px',
      }}>
        Something went wrong
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{message}</p>
    </div>
  )
}