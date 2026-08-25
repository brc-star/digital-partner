import { requireAuth } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDate } from '@/lib/utils'

export default async function QuotationsPage() {
  const session = await requireAuth()
  const isAdmin = session.user.role === 'ADMIN'
  const where = isAdmin ? {} : { project: { clientId: session.user.id } }
  
  const quotations = await prisma.quotation.findMany({
    where,
    include: { project: true },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <Container className="py-8 space-y-6">
      <h1 className="text-3xl font-playfair font-semibold text-brand-900">Quotations</h1>
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-brand-500 uppercase bg-brand-50 border-b">
              <tr>
                <th className="px-6 py-3">Project</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Valid Until</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {quotations.map(q => (
                <tr key={q.id} className="border-b last:border-0 hover:bg-brand-50/50">
                  <td className="px-6 py-4 font-medium text-brand-900">{q.project.title}</td>
                  <td className="px-6 py-4">{formatCurrency(Number(q.total || 0))}</td>
                  <td className="px-6 py-4">
                    <Badge variant={q.status === 'ACCEPTED' ? 'success' : q.status === 'REJECTED' ? 'destructive' : q.status === 'SENT' ? 'default' : 'secondary'}>
                      {q.status || 'DRAFT'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">{q.validUntil ? formatDate(q.validUntil) : '-'}</td>
                  <td className="px-6 py-4">{formatDate(q.createdAt)}</td>
                </tr>
              ))}
              {quotations.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-brand-500">No quotations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Container>
  )
}
