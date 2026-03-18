'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { fetchProfile, formatCount } from '@/lib/api'
import { IGProfile } from '@/types'
import { saveRecentAccount } from '@/lib/localStorage'
import { SearchBox } from '@/components/SearchBox'
import { ProfileGrid } from '@/components/ProfileGrid'

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>()
  const router = useRouter()
  const [profile, setProfile] = useState<IGProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!username) return
    setLoading(true)
    setError(null)
    fetchProfile(username)
      .then(p => { setProfile(p); saveRecentAccount(p.username) })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [username])

  if (loading) return <ProfileSkeleton />
  if (error) return <ErrorState message={error} />

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px 80px' }}>

      <div style={{ marginBottom: '32px' }}>
        <SearchBox compact />
      </div>

      {/* Profile Header */}
      <div className="card" style={{ padding: '28px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>

          <div style={{
            width: '90px', height: '90px', borderRadius: '50%',
            overflow: 'hidden', flexShrink: 0,
            border: '3px solid var(--accent)', padding: '2px',
            background: 'var(--border)',
          }}>
            <img
              src={profile!.avatarUrl}
              alt={profile!.username}
              style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                {profile!.displayName}
              </h1>
              {profile!.isVerified && (
                <span style={{ color: 'var(--accent-secondary)', fontSize: '18px' }} title="Verified">✓</span>
              )}
              {profile!.isPrivate && (
                <span style={{
                  fontSize: '11px', fontWeight: 600,
                  background: 'var(--bg-secondary)', color: 'var(--text-muted)',
                  padding: '2px 8px', borderRadius: '99px', border: '1px solid var(--border)',
                }}>Private</span>
              )}
            </div>

            <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              @{profile!.username}
            </div>

            <div style={{ display: 'flex', gap: '24px', marginBottom: '14px', flexWrap: 'wrap' }}>
              {[
                ['Posts', profile!.postsCount],
                ['Followers', profile!.followers],
                ['Following', profile!.following],
              ].map(([label, val]) => (
                <div key={label as string} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '17px' }}>
                    {formatCount(val as number)}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</div>
                </div>
              ))}
            </div>

            {profile!.bio && (
              <p style={{
                fontSize: '13px', lineHeight: 1.6, color: 'var(--text-secondary)',
                whiteSpace: 'pre-line', marginBottom: '10px',
              }}>
                {profile!.bio}
              </p>
            )}

            {profile!.externalUrl && (
              <a href={profile!.externalUrl} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 500 }}>
                {profile!.externalUrl.replace('https://', '')}
              </a>
            )}
          </div>

          {!profile!.isPrivate && (
            <button
              className="btn-accent"
              style={{ padding: '10px 18px', fontSize: '13px', whiteSpace: 'nowrap' }}
              onClick={() => router.push(`/story/${profile!.username}`)}
            >
              👁 View Stories
            </button>
          )}
        </div>
      </div>

      <ProfileGrid posts={profile!.posts} isPrivate={profile!.isPrivate} />
    </div>
  )
}

function ProfileSkeleton() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px 80px' }}>
      <div style={{ marginBottom: '32px', height: '52px', borderRadius: 'var(--radius)' }} className="skeleton" />
      <div className="card" style={{ padding: '28px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
          <div className="skeleton" style={{ width: 90, height: 90, borderRadius: '50%', flexShrink: 0 }} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="skeleton" style={{ height: 24, width: '40%' }} />
            <div className="skeleton" style={{ height: 16, width: '25%' }} />
            <div className="skeleton" style={{ height: 16, width: '60%' }} />
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton" style={{ aspectRatio: '1', borderRadius: 'var(--radius)' }} />
        ))}
      </div>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>😕</div>
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '8px' }}>Something went wrong</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{message}</p>
    </div>
  )
}