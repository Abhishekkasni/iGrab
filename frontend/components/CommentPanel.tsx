'use client'
import { useState } from 'react'
import { IGComment } from '@/types'
import { formatCount, timeAgo } from '@/lib/api'

function CommentItem({ comment }: { comment: IGComment }) {
  const [showReplies, setShowReplies] = useState(false)
  return (
    <div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <img src={comment.avatarUrl} alt={comment.username}
          style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline', marginBottom: '3px' }}>
            <span style={{ fontWeight: 600, fontSize: '13px' }}>{comment.username}</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{timeAgo(comment.postedAt)}</span>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {comment.text}
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>❤️ {comment.likes}</span>
            {!!comment.replies?.length && (
              <button
                onClick={() => setShowReplies(s => !s)}
                style={{
                  fontSize: '12px', color: 'var(--accent)',
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                }}
              >
                {showReplies
                  ? 'Hide replies'
                  : `View ${comment.replies.length} repl${comment.replies.length > 1 ? 'ies' : 'y'}`}
              </button>
            )}
          </div>
          {showReplies && comment.replies && (
            <div style={{
              marginTop: '10px', paddingLeft: '12px',
              borderLeft: '2px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: '10px',
            }}>
              {comment.replies.map(r => <CommentItem key={r.id} comment={r} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface Props {
  comments: IGComment[]
  totalCount: number
}

export function CommentPanel({ comments, totalCount }: Props) {
  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700 }}>
        Comments ({formatCount(totalCount)})
      </h3>
      {comments.length === 0 ? (
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No comments found.</p>
      ) : (
        comments.map(c => <CommentItem key={c.id} comment={c} />)
      )}
    </div>
  )
}