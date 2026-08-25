import { requireAuth } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { notFound } from 'next/navigation'
import { CheckCircle, Circle, Clock, Download } from 'lucide-react'
import { MessageThread } from '@/components/portal/message-thread'
import { formatCurrency } from '@/lib/utils'
import type { ProjectStatus, MilestoneStatus, QuotationStatus } from '@prisma/client'

// Must match the Prisma ProjectStatus enum exactly
const PROJECT_STATUSES: { value: ProjectStatus; label: string }[] = [
  { value: 'ENQUIRY', label: 'Enquiry' },
  { value: 'SCOPING', label: 'Scoping' },
  { value: 'QUOTED', label: 'Quoted' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'QA', label: 'QA' },
  { value: 'DELIVERED', label: 'Delivered' },
  { value: 'SUPPORT', label: 'Support' },
]

function getMilestoneIcon(status: MilestoneStatus) {
  switch (status) {
    case 'COMPLETED':
      return <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
    case 'IN_PROGRESS':
      return <Clock className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
    default:
      return <Circle className="w-5 h-5 text-brand-300 mt-0.5 shrink-0" />
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth()
  const { id } = await params
  
  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      milestones: { orderBy: { sortOrder: 'asc' } },
      quotations: true,
      deliverables: true,
      messages: { include: { sender: { select: { id: true, name: true } } }, orderBy: { createdAt: 'asc' } }
    }
  })

  if (!project) notFound()

  const currentIndex = PROJECT_STATUSES.findIndex(s => s.value === project.status)
  const progressPercent = currentIndex >= 0 ? (currentIndex / (PROJECT_STATUSES.length - 1)) * 100 : 0

  return (
    <div className="py-4 sm:py-8 space-y-6 sm:space-y-8">
      <div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-900">{project.title}</h1>
          {project.industry && <Badge variant="secondary">{project.industry}</Badge>}
          <Badge>{project.status.replace(/_/g, ' ')}</Badge>
        </div>
        <p className="text-brand-600">{project.description}</p>
      </div>

      {/* Pipeline */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-lg font-semibold mb-6 text-brand-900">Project Status</h2>
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center justify-between relative min-w-[500px]">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-brand-100 z-0" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-accent-500 z-0 transition-all" style={{ width: `${progressPercent}%` }} />
            {PROJECT_STATUSES.map((status, idx) => {
              const isActive = idx <= currentIndex
              const isCurrent = idx === currentIndex
              return (
                <div key={status.value} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors ${isCurrent ? 'bg-accent-500 text-white ring-2 ring-accent-300' : isActive ? 'bg-accent-500 text-white' : 'bg-brand-100 text-brand-400'}`}>
                    {isActive && <CheckCircle className="w-4 h-4" />}
                  </div>
                  <span className={`text-xs font-medium max-w-[70px] text-center leading-tight ${isActive ? 'text-brand-900' : 'text-brand-400'}`}>{status.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-6 lg:space-y-8">
          {/* Milestones */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-xl font-semibold mb-4">Milestones</h3>
            <div className="space-y-4">
              {project.milestones.map((m) => (
                <div key={m.id} className="flex items-start gap-3">
                  {getMilestoneIcon(m.status)}
                  <div className="min-w-0">
                    <p className="font-medium text-brand-900">{m.title}</p>
                    {m.description && <p className="text-sm text-brand-600">{m.description}</p>}
                  </div>
                </div>
              ))}
              {project.milestones.length === 0 && <p className="text-sm text-brand-500">No milestones defined.</p>}
            </div>
          </Card>

          {/* Messages */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-xl font-semibold mb-4">Messages</h3>
            <MessageThread projectId={project.id} messages={project.messages} currentUserId={session.user.id} />
          </Card>
        </div>

        <div className="space-y-6 lg:space-y-8">
          {/* Quotations */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-xl font-semibold mb-4">Quotations</h3>
            <div className="space-y-4">
              {project.quotations.map((q) => (
                <div key={q.id} className="flex justify-between items-center p-3 bg-brand-50 rounded-lg border">
                  <div>
                    <Badge variant="outline" className="mb-1">{q.status}</Badge>
                    <p className="text-sm font-medium">{formatCurrency(Number(q.total))}</p>
                  </div>
                  <Button size="sm" variant="outline">View</Button>
                </div>
              ))}
              {project.quotations.length === 0 && <p className="text-sm text-brand-500">No quotations.</p>}
            </div>
          </Card>

          {/* Deliverables */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-xl font-semibold mb-4">Deliverables</h3>
            <div className="space-y-3">
              {project.deliverables.map((d) => (
                <div key={d.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-brand-50 transition-colors">
                  <span className="text-sm font-medium text-brand-900 truncate mr-2">{d.title}</span>
                  {d.fileUrl && (
                    <a href={d.fileUrl} target="_blank" rel="noreferrer" aria-label={`Download ${d.title}`}>
                      <Button size="sm" variant="ghost"><Download className="w-4 h-4" /></Button>
                    </a>
                  )}
                </div>
              ))}
              {project.deliverables.length === 0 && <p className="text-sm text-brand-500">No deliverables uploaded yet.</p>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
