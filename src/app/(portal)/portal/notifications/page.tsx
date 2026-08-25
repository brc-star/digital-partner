import { requireAuth } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { markAllAsRead } from './actions'
import { formatDistanceToNow } from 'date-fns'

export default async function NotificationsPage() {
  const session = await requireAuth()
  const notifications = await prisma.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <Container className="py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-playfair font-semibold text-brand-900">Notifications</h1>
        {notifications.some(n => !n.isRead) && (
          <form action={markAllAsRead}>
            <Button type="submit" variant="outline">Mark all as read</Button>
          </form>
        )}
      </div>
      <div className="space-y-4">
        {notifications.length === 0 ? (
          <Card className="p-8 text-center text-brand-500">
            No notifications yet
          </Card>
        ) : (
          notifications.map(n => (
            <Card key={n.id} className={`p-4 ${!n.isRead ? 'bg-brand-50/30 border-brand-200' : ''}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className={`font-medium ${!n.isRead ? 'text-brand-900' : 'text-brand-700'}`}>{n.title}</h3>
                  <p className="text-sm text-brand-600 mt-1">{n.message}</p>
                </div>
                <span className="text-xs text-brand-400 whitespace-nowrap ml-4">
                  {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                </span>
              </div>
            </Card>
          ))
        )}
      </div>
    </Container>
  )
}
