export interface IGPost {
  shortcode: string
  type: 'post' | 'reel' | 'igtv' | 'carousel'
  thumbnail: string
  videoUrl?: string
  caption: string
  hashtags: string[]
  username: string
  displayName: string
  avatarUrl: string
  likes: number
  comments: number
  views?: number
  postedAt: string
  mediaItems: IGMediaItem[]
}

export interface IGMediaItem {
  url: string
  type: 'image' | 'video'
  thumbnail?: string
  width?: number
  height?: number
}

export interface IGProfile {
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  followers: number
  following: number
  postsCount: number
  isVerified: boolean
  isPrivate: boolean
  externalUrl?: string
  posts: IGPost[]
}

export interface IGStory {
  id: string
  username: string
  mediaUrl: string
  type: 'image' | 'video'
  expiresAt: string
  postedAt: string
}

export interface IGComment {
  id: string
  username: string
  avatarUrl: string
  text: string
  likes: number
  postedAt: string
  replies?: IGComment[]
}

export interface DownloadOption {
  label: string
  url: string
  quality?: string
  type: 'video' | 'image'
  sizeMb?: number
}