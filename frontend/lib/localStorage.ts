const KEYS = {
  THEME: 'igrab-theme',
  RECENT_ACCOUNTS: 'igrab-recent-accounts',
  DOWNLOAD_HISTORY: 'igrab-download-history',
}

const MAX_ACCOUNTS = 8
const MAX_HISTORY = 30

export interface RecentAccount {
  username: string
  visitedAt: number
}

export interface DownloadRecord {
  id: string
  url: string
  shortcode: string
  username: string
  type: string
  thumbnail?: string
  caption?: string
  downloadedAt: number
  tags: string[]
  filename?: string
}

// --- Recent Accounts ---
export function getRecentAccounts(): RecentAccount[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.RECENT_ACCOUNTS) || '[]')
  } catch { return [] }
}

export function saveRecentAccount(username: string) {
  const accounts = getRecentAccounts().filter(a => a.username !== username)
  accounts.unshift({ username, visitedAt: Date.now() })
  localStorage.setItem(KEYS.RECENT_ACCOUNTS, JSON.stringify(accounts.slice(0, MAX_ACCOUNTS)))
}

export function clearRecentAccounts() {
  localStorage.removeItem(KEYS.RECENT_ACCOUNTS)
}

// --- Download History ---
export function getDownloadHistory(): DownloadRecord[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.DOWNLOAD_HISTORY) || '[]')
  } catch { return [] }
}

export function saveDownload(record: Omit<DownloadRecord, 'id' | 'downloadedAt' | 'tags'>) {
  const history = getDownloadHistory()
  const newRecord: DownloadRecord = {
    ...record,
    id: crypto.randomUUID(),
    downloadedAt: Date.now(),
    tags: [],
  }
  history.unshift(newRecord)
  localStorage.setItem(KEYS.DOWNLOAD_HISTORY, JSON.stringify(history.slice(0, MAX_HISTORY)))
  return newRecord
}

export function tagDownload(id: string, tag: string) {
  const history = getDownloadHistory()
  const item = history.find(h => h.id === id)
  if (!item) return
  if (!item.tags.includes(tag)) item.tags.push(tag)
  localStorage.setItem(KEYS.DOWNLOAD_HISTORY, JSON.stringify(history))
}

export function deleteDownload(id: string) {
  const history = getDownloadHistory().filter(h => h.id !== id)
  localStorage.setItem(KEYS.DOWNLOAD_HISTORY, JSON.stringify(history))
}

export function clearDownloadHistory() {
  localStorage.removeItem(KEYS.DOWNLOAD_HISTORY)
}

export function exportHistoryAsCSV(): string {
  const history = getDownloadHistory()
  const headers = ['Date', 'Username', 'Type', 'Shortcode', 'URL', 'Tags', 'Filename']
  const rows = history.map(h => [
    new Date(h.downloadedAt).toISOString(),
    h.username,
    h.type,
    h.shortcode,
    h.url,
    h.tags.join('; '),
    h.filename || '',
  ])
  return [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n')
}