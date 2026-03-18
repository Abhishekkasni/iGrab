import { IGPost, IGProfile, IGStory, IGComment, DownloadOption } from '@/types'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

// --- Mock helpers (swap these out when backend is ready) ---
const MOCK_AVATAR = 'https://i.pravatar.cc/150?img=12'
const MOCK_THUMB = 'https://picsum.photos/seed/igrab/400/400'

function mockPost(shortcode: string, username = 'testuser'): IGPost {
  return {
    shortcode,
    type: 'post',
    thumbnail: `https://picsum.photos/seed/${shortcode}/400/400`,
    caption: 'This is a sample caption with some #hashtags and more #content here. Loving this view! 🌄 #travel #photography #nature',
    hashtags: ['hashtags', 'content', 'travel', 'photography', 'nature'],
    username,
    displayName: 'Test User',
    avatarUrl: MOCK_AVATAR,
    likes: 12400,
    comments: 342,
    views: 89000,
    postedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    mediaItems: [
      { url: `https://picsum.photos/seed/${shortcode}/800/800`, type: 'image', width: 800, height: 800 },
    ],
  }
}

function mockProfile(username: string): IGProfile {
  return {
    username,
    displayName: username.charAt(0).toUpperCase() + username.slice(1),
    avatarUrl: MOCK_AVATAR,
    bio: '✨ Living life one frame at a time\n📍 Based in New York\n🔗 mywebsite.com',
    followers: 48200,
    following: 312,
    postsCount: 186,
    isVerified: false,
    isPrivate: false,
    externalUrl: 'https://mywebsite.com',
    posts: Array.from({ length: 12 }, (_, i) => mockPost(`post${i}${username}`, username)),
  }
}

function mockComments(): IGComment[] {
  return [
    {
      id: '1',
      username: 'jane_doe',
      avatarUrl: 'https://i.pravatar.cc/40?img=1',
      text: 'This is absolutely stunning! 😍 Where was this taken?',
      likes: 42,
      postedAt: new Date(Date.now() - 3600000).toISOString(),
      replies: [
        {
          id: '1r1',
          username: 'testuser',
          avatarUrl: MOCK_AVATAR,
          text: 'Thank you! This was in Patagonia 🏔️',
          likes: 12,
          postedAt: new Date(Date.now() - 1800000).toISOString(),
        }
      ]
    },
    {
      id: '2',
      username: 'photo_enthusiast',
      avatarUrl: 'https://i.pravatar.cc/40?img=3',
      text: 'The lighting here is perfect. What camera do you use?',
      likes: 28,
      postedAt: new Date(Date.now() - 7200000).toISOString(),
    },
    {
      id: '3',
      username: 'travel.vibes',
      avatarUrl: 'https://i.pravatar.cc/40?img=5',
      text: 'Adding this to my bucket list immediately! 🌍✈️',
      likes: 19,
      postedAt: new Date(Date.now() - 10800000).toISOString(),
    },
    {
      id: '4',
      username: 'mike_shoots',
      avatarUrl: 'https://i.pravatar.cc/40?img=7',
      text: 'Incredible composition as always 🔥',
      likes: 8,
      postedAt: new Date(Date.now() - 14400000).toISOString(),
    },
  ]
}

function mockDownloadOptions(shortcode: string): DownloadOption[] {
  return [
    { label: 'HD Video', url: '#', quality: '1080p', type: 'video', sizeMb: 24.5 },
    { label: 'SD Video', url: '#', quality: '720p', type: 'video', sizeMb: 12.1 },
    { label: 'Thumbnail', url: `https://picsum.photos/seed/${shortcode}/800/800`, quality: 'JPG', type: 'image', sizeMb: 0.8 },
  ]
}

// --- API calls (mocked, swap BASE_URL calls in when backend ready) ---

const MOCK = false // flip to false when FastAPI is running

export async function fetchPost(shortcode: string): Promise<IGPost> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 800)) // simulate network
    return mockPost(shortcode)
  }
  const res = await fetch(`${BASE_URL}/post/${shortcode}`)
  if (!res.ok) throw new Error('Post not found')
  return res.json()
}

export async function fetchProfile(username: string): Promise<IGProfile> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 900))
    return mockProfile(username)
  }
  const res = await fetch(`${BASE_URL}/profile/${username}`)
  if (!res.ok) throw new Error('Profile not found')
  return res.json()
}

export async function fetchComments(shortcode: string): Promise<IGComment[]> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 600))
    return mockComments()
  }
  const res = await fetch(`${BASE_URL}/post/${shortcode}/comments`)
  if (!res.ok) throw new Error('Could not load comments')
  return res.json()
}

export async function fetchDownloadOptions(shortcode: string): Promise<DownloadOption[]> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 500))
    return mockDownloadOptions(shortcode)
  }
  const res = await fetch(`${BASE_URL}/post/${shortcode}/download`)
  if (!res.ok) throw new Error('Could not get download options')
  return res.json()
}

export async function fetchTranscript(shortcode: string): Promise<string> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 1200))
    return `This is a mock transcript of the video. The speaker talks about their travel experience in Patagonia, describing the breathtaking landscapes and the challenging trek to reach this viewpoint. They mention waking up at 4am to catch the golden hour light and how it was completely worth it.`
  }
  const res = await fetch(`${BASE_URL}/post/${shortcode}/transcript`)
  if (!res.ok) throw new Error('Transcript not available')
  const data = await res.json()
  return data.transcript
}

export async function translateText(text: string, targetLang: string): Promise<string> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 700))
    return `[Translated to ${targetLang}]: ${text}`
  }
  const res = await fetch(`${BASE_URL}/translate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, target_lang: targetLang }),
  })
  if (!res.ok) throw new Error('Translation failed')
  const data = await res.json()
  return data.translated
}

export async function fetchStories(username: string): Promise<IGStory[]> {
  if (MOCK) {
    await new Promise(r => setTimeout(r, 700))
    return Array.from({ length: 5 }, (_, i) => ({
      id: `story${i}`,
      username,
      mediaUrl: `https://picsum.photos/seed/story${i}${username}/400/700`,
      type: 'image' as const,
      expiresAt: new Date(Date.now() + 3600000 * (24 - i)).toISOString(),
      postedAt: new Date(Date.now() - 3600000 * i).toISOString(),
    }))
  }
  const res = await fetch(`${BASE_URL}/stories/${username}`)
  if (!res.ok) throw new Error('Stories not available')
  return res.json()
}

// --- Helpers ---
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  const hrs = Math.floor(mins / 60)
  const days = Math.floor(hrs / 24)
  if (days > 0) return `${days}d ago`
  if (hrs > 0) return `${hrs}h ago`
  if (mins > 0) return `${mins}m ago`
  return 'just now'
}