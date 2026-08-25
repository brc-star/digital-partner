import { requireAnyRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Container } from '@/components/ui/container'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createProject } from './actions'

export default async function NewProjectPage() {
  await requireAnyRole('ADMIN', 'TEAM_MEMBER')
  
  const clients = await prisma.user.findMany({
    where: { role: 'CLIENT' },
    orderBy: { name: 'asc' }
  })

  return (
    <Container className="py-8 max-w-2xl">
      <h1 className="text-3xl font-playfair font-semibold text-brand-900 mb-6">New Project</h1>
      <Card className="p-6">
        <form action={createProject} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <Input name="title" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" className="flex min-h-[80px] w-full rounded-md border border-brand-200 bg-white px-3 py-2 text-sm placeholder:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Client</label>
            <select name="clientId" className="flex h-10 w-full items-center justify-between rounded-md border border-brand-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50" required>
              <option value="">Select a client...</option>
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.name || c.email}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Industry</label>
            <Input name="industry" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tech Stack (comma separated)</label>
            <Input name="techStack" placeholder="React, Node.js, PostgreSQL" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Estimated End Date</label>
            <Input name="estimatedEndDate" type="date" />
          </div>
          <div className="pt-4">
            <Button type="submit" className="w-full">Create Project</Button>
          </div>
        </form>
      </Card>
    </Container>
  )
}
