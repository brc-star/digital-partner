import { requireAnyRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default async function AdminProjectsPage() {
  await requireAnyRole('ADMIN', 'TEAM_MEMBER')
  
  const projects = await prisma.project.findMany({
    include: { client: true },
    orderBy: { updatedAt: 'desc' }
  })

  return (
    <Container className="py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-playfair font-semibold text-brand-900">Manage Projects</h1>
        <Link href="/portal/admin/projects/new">
          <Button>New Project</Button>
        </Link>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-brand-500 uppercase bg-brand-50 border-b">
              <tr>
                <th className="px-6 py-3">Project Title</th>
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3">Industry</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Last Updated</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-brand-50/50">
                  <td className="px-6 py-4 font-medium text-brand-900">{p.title}</td>
                  <td className="px-6 py-4">{p.client?.name || p.client?.email || 'N/A'}</td>
                  <td className="px-6 py-4">{p.industry}</td>
                  <td className="px-6 py-4">
                    <Badge variant="secondary">{p.status}</Badge>
                  </td>
                  <td className="px-6 py-4">{formatDate(p.updatedAt)}</td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/portal/admin/projects/${p.id}/edit`}>
                      <Button variant="outline" size="sm">Edit</Button>
                    </Link>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-brand-500">No projects found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Container>
  )
}
