import { requireAnyRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { updateProject } from './actions'
import { notFound } from 'next/navigation'

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAnyRole('ADMIN', 'TEAM_MEMBER')
  const { id } = await params
  
  const project = await prisma.project.findUnique({ where: { id } })
  if (!project) notFound()

  const statuses = ['PLANNING', 'DESIGN', 'DEVELOPMENT', 'TESTING', 'REVIEW', 'LAUNCH', 'COMPLETED']

  return (
    <Container className="py-8 max-w-2xl">
      <h1 className="text-3xl font-playfair font-semibold text-brand-900 mb-6">Edit Project</h1>
      <Card className="p-6">
        <form action={updateProject.bind(null, id)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <Input name="title" defaultValue={project.title} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" defaultValue={project.description || ''} className="flex min-h-[80px] w-full rounded-md border border-brand-200 bg-white px-3 py-2 text-sm placeholder:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select name="status" defaultValue={project.status} className="flex h-10 w-full items-center justify-between rounded-md border border-brand-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500">
              {statuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Industry</label>
            <Input name="industry" defaultValue={project.industry || ''} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tech Stack</label>
            <Input name="techStack" defaultValue={(project.techStack || []).join(', ')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Estimated End Date</label>
              <Input name="estimatedEndDate" type="date" defaultValue={project.estimatedEndDate ? new Date(project.estimatedEndDate).toISOString().split('T')[0] : ''} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Actual End Date</label>
              <Input name="actualEndDate" type="date" defaultValue={project.actualEndDate ? new Date(project.actualEndDate).toISOString().split('T')[0] : ''} />
            </div>
          </div>
          <div className="pt-4">
            <Button type="submit" className="w-full">Save Changes</Button>
          </div>
        </form>
      </Card>
    </Container>
  )
}
