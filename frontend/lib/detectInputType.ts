export type IGInputType = 'post' | 'reel' | 'story' | 'igtv' | 'profile' | 'unknown'

export interface DetectResult {
  type: IGInputType
  label: string
  username?: string
  shortcode?: string
  raw: string
}

export function detectInputType(input: string): DetectResult {
  const raw = input.trim()

  // Story: instagram.com/stories/username/
  const storyMatch = raw.match(/instagram\.com\/stories\/([^/?]+)/)
  if (storyMatch) return { type: 'story', label: '📖 Story', username: storyMatch[1], raw }

  // Reel
  const reelMatch = raw.match(/instagram\.com\/(?:reel|reels)\/([A-Za-z0-9_-]+)/)
  if (reelMatch) return { type: 'reel', label: '🎬 Reel', shortcode: reelMatch[1], raw }

  // IGTV
  const igtvMatch = raw.match(/instagram\.com\/tv\/([A-Za-z0-9_-]+)/)
  if (igtvMatch) return { type: 'igtv', label: '📺 IGTV', shortcode: igtvMatch[1], raw }

  // Post
  const postMatch = raw.match(/instagram\.com\/p\/([A-Za-z0-9_-]+)/)
  if (postMatch) return { type: 'post', label: '📷 Post', shortcode: postMatch[1], raw }

  // Profile URL: instagram.com/username
  const profileUrlMatch = raw.match(/instagram\.com\/([A-Za-z0-9._]+)\/?$/)
  if (profileUrlMatch) return { type: 'profile', label: '👤 Profile', username: profileUrlMatch[1], raw }

  // @username or plain username
  const usernameMatch = raw.match(/^@?([A-Za-z0-9._]{1,30})$/)
  if (usernameMatch) return { type: 'profile', label: '👤 Profile', username: usernameMatch[1], raw }

  return { type: 'unknown', label: '❓ Unknown', raw }
}