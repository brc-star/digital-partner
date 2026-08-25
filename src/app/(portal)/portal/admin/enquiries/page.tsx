import { requireRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { updateEnquiryStatus } from './actions'
import type { EnquiryStatus } from '@prisma/client'

const VALID_STATUSES: EnquiryStatus[] = ['NEW', 'RESPONDED', 'CLOSED']

export default async function AdminEnquiriesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireRole('ADMIN')
  const { status } = await searchParams
  
  const validStatus = status && VALID_STATUSES.includes(status as EnquiryStatus) ? status as EnquiryStatus : undefined
  const where = validStatus ? { status: validStatus } : {}
  const enquiries = await prisma.contactEnquiry.findMany({
    where,
    orderBy: { createdAt: 'desc' }
  })

  return (
    <Container className="py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-playfair font-semibold text-brand-900">Enquiries</h1>
        <div className="flex gap-2">
          <a href="/portal/admin/enquiries"><Badge variant={!status ? 'default' : 'outline'}>All</Badge></a>
          <a href="/portal/admin/enquiries?status=NEW"><Badge variant={status === 'NEW' ? 'default' : 'outline'}>New</Badge></a>
          <a href="/portal/admin/enquiries?status=RESPONDED"><Badge variant={status === 'RESPONDED' ? 'default' : 'outline'}>Responded</Badge></a>
          <a href="/portal/admin/enquiries?status=CLOSED"><Badge variant={status === 'CLOSED' ? 'default' : 'outline'}>Closed</Badge></a>
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-brand-500 uppercase bg-brand-50 border-b">
              <tr>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Message Preview</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map(e => (
                <tr key={e.id} className="border-b last:border-0 hover:bg-brand-50/50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-brand-900">{e.name}</p>
                    <p className="text-xs text-brand-500">{e.email}</p>
                  </td>
                  <td className="px-6 py-4"><Badge variant="secondary">{e.type}</Badge></td>
                  <td className="px-6 py-4">
                    <Badge variant={e.status === 'NEW' ? 'destructive' : 'default'}>{e.status}</Badge>
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate" title={e.message}>{e.message}</td>
                  <td className="px-6 py-4">{formatDate(e.createdAt)}</td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    {e.status !== 'RESPONDED' && (
                      <form action={updateEnquiryStatus.bind(null, e.id, 'RESPONDED')}>
                        <Button size="sm" variant="outline">Mark Responded</Button>
                      </form>
                    )}
                    {e.status !== 'CLOSED' && (
                      <form action={updateEnquiryStatus.bind(null, e.id, 'CLOSED')}>
                        <Button size="sm" variant="ghost">Close</Button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
              {enquiries.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-brand-500">No enquiries found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Container>
  )
}
