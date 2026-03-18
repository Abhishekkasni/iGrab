'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { fetchStories } from '@/lib/api'
import { IGStory } from '@/types'

export default function StoryPage() {
  const { username } = useParams<{ username: string }>()
  const router = useRouter()
  const [stories, setStories] = useState<IGStory[]>([])
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    fetchStories(username)
      .then(setStories)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [username])

  // Auto-advance timer
  useEffect(() => {
    if (loading || paused || stories.length === 0) return
    setProgress(0)
    const duration = 5000
    const interval = 50
    let elapsed = 0

    const timer = setInterval(() => {
      elapsed += interval
      setProgress((elapsed / duration) * 100)
      if (elapsed >= duration) {
        if (current < stories.length - 1) {
          setCurrent(c => c + 1)
        } else {
          router.back()
        }
      }
    }, interval)

    return () => clearInterval(timer)
  }, [current, paused, loading, stories.length])

  if (loading) return (
    <div style={{
      height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#000',
    }}>
      <div style={{ color: 'white', fontFamily: 'Syne, sans-serif', fontSize: '16px' }}>
        Loading stories...
      </div>
    </div>
  )

  if (error || stories.length === 0) return (
    <div style={{
      height: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', background: '#000', gap: '16px',
    }}>
      <div style={{ fontSize: '48px' }}>📭</div>
      <div style={{ color: 'white', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
        No stories available
      </div>
      <button
        onClick={() => router.back()}
        style={{
          color: 'rgba(255,255,255,0.6)', background: 'none',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '99px', padding: '8px 20px',
          cursor: 'pointer', fontSize: '14px',
        }}
      >
        Go back
      </button>
    </div>
  )

  const story = stories[current]

  return (
    <div style={{
      height: '100vh', background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>

      {/* Story media */}
      <div style={{
        height: '100%', maxWidth: '420px', width: '100%',
        position: 'relative', margin: '0 auto',
      }}>
        <img
          src={story.mediaUrl}
          alt="Story"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Progress bars */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px', right: '12px',
          display: 'flex', gap: '4px', zIndex: 10,
        }}>
          {stories.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: '2px',
              background: 'rgba(255,255,255,0.3)',
              borderRadius: '99px', overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                background: 'white',
                borderRadius: '99px',
                width: i < current ? '100%' : i === current ? `${progress}%` : '0%',
                transition: i === current ? 'none' : 'none',
              }} />
            </div>
          ))}
        </div>

        {/* Header */}
        <div style={{
          position: 'absolute', top: '24px', left: '12px', right: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          zIndex: 10, paddingTop: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.3)',
              border: '2px solid white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'white', fontSize: '14px',
            }}>
              {username[0].toUpperCase()}
            </div>
            <div>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>@{username}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                {current + 1} / {stories.length}
              </div>
            </div>
          </div>
          <button
            onClick={() => router.back()}
            style={{
              background: 'none', border: 'none', color: 'white',
              fontSize: '24px', cursor: 'pointer', lineHeight: 1, padding: '4px',
            }}
          >×</button>
        </div>

        {/* Tap zones — prev/next */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', zIndex: 5 }}>
          <div
            style={{ flex: 1, cursor: 'pointer' }}
            onClick={() => current > 0 && setCurrent(c => c - 1)}
            onMouseDown={() => setPaused(true)}
            onMouseUp={() => setPaused(false)}
          />
          <div
            style={{ flex: 1, cursor: 'pointer' }}
            onClick={() => current < stories.length - 1 ? setCurrent(c => c + 1) : router.back()}
            onMouseDown={() => setPaused(true)}
            onMouseUp={() => setPaused(false)}
          />
        </div>

        {/* Bottom actions */}
        <div style={{
          position: 'absolute', bottom: '24px', left: '12px', right: '12px',
          zIndex: 10, display: 'flex', justifyContent: 'center', gap: '12px',
        }}>
          
            <a href={story.mediaUrl}
            download
            style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white', borderRadius: '99px',
              padding: '10px 24px', fontSize: '14px', fontWeight: 600,
              fontFamily: 'Syne, sans-serif',
              textDecoration: 'none', cursor: 'pointer',
            }}
          >
            ↓ Save Story
          </a>
        </div>
      </div>

      {/* Side nav for wider screens */}
      <button
        onClick={() => current > 0 && setCurrent(c => c - 1)}
        style={{
          position: 'absolute', left: '24px',
          background: 'rgba(255,255,255,0.1)', border: 'none',
          color: 'white', fontSize: '24px', cursor: 'pointer',
          width: '48px', height: '48px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: current === 0 ? 0.2 : 1,
        }}
      >‹</button>
      <button
        onClick={() => current < stories.length - 1 ? setCurrent(c => c + 1) : router.back()}
        style={{
          position: 'absolute', right: '24px',
          background: 'rgba(255,255,255,0.1)', border: 'none',
          color: 'white', fontSize: '24px', cursor: 'pointer',
          width: '48px', height: '48px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: current === stories.length - 1 ? 0.2 : 1,
        }}
      >›</button>
    </div>
  )
}