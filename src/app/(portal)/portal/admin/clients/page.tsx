import { requireRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default async function AdminClientsPage() {
  await requireRole('ADMIN')
  
  const clients = await prisma.user.findMany({
    where: { role: 'CLIENT' },
    include: { _count: { select: { projects: true } } },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <Container className="py-8 space-y-6">
      <h1 className="text-3xl font-playfair font-semibold text-brand-900">Clients</h1>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-brand-500 uppercase bg-brand-50 border-b">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Company</th>
                <th className="px-6 py-3">Projects</th>
                <th className="px-6 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {clients.map(c => (
                <tr key={c.id} className="border-b last:border-0 hover:bg-brand-50/50">
                  <td className="px-6 py-4 font-medium text-brand-900">{c.name || 'N/A'}</td>
                  <td className="px-6 py-4">{c.email}</td>
                  <td className="px-6 py-4">{c.company || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <Badge variant="secondary">{c._count.projects}</Badge>
                  </td>
                  <td className="px-6 py-4">{formatDate(c.createdAt)}</td>
                </tr>
              ))}
              {clients.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-brand-500">No clients found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Container>
  )
}
