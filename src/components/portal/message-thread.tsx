'use client'
import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { formatDistanceToNow } from 'date-fns'
import { sendMessage } from '@/app/(portal)/portal/projects/[id]/actions'

export function MessageThread({ projectId, messages, currentUserId }: { projectId: string, messages: any[], currentUserId: string }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    await sendMessage(projectId, content)
    setContent('')
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4 max-h-[500px] overflow-y-auto p-4 bg-brand-50/30 rounded-lg border">
        {messages.map(m => {
          const isMe = m.senderId === currentUserId
          return (
            <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <div className={`px-4 py-2 rounded-2xl max-w-[80%] ${isMe ? 'bg-accent-500 text-white rounded-br-none' : 'bg-white border rounded-bl-none'}`}>
                <p className="text-sm">{m.content}</p>
              </div>
              <span className="text-xs text-brand-400 mt-1">
                {m.sender?.name || 'User'} • {formatDistanceToNow(new Date(m.createdAt), { addSuffix: true })}
              </span>
            </div>
          )
        })}
        {messages.length === 0 && <div className="text-center text-sm text-brand-500 py-4">No messages yet.</div>}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input 
          value={content} 
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setContent(e.target.value)} 
          placeholder="Type your message..." 
          className="flex-1"
          disabled={loading}
        />
        <Button type="submit" disabled={loading || !content.trim()}>Send</Button>
      </form>
    </div>
  )
}
