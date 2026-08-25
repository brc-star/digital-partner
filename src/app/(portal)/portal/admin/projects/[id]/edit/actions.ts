'use server'
import { requireAnyRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import type { ProjectStatus } from '@prisma/client'

export async function updateProject(projectId: string, formData: FormData) {
  await requireAnyRole('ADMIN', 'TEAM_MEMBER')
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const status = formData.get('status') as ProjectStatus
  const industry = formData.get('industry') as string
  const techStack = formData.get('techStack') as string
  const estimatedEndDate = formData.get('estimatedEndDate') as string
  const actualEndDate = formData.get('actualEndDate') as string

  const oldProject = await prisma.project.findUnique({ where: { id: projectId } })

  const updated = await prisma.project.update({
    where: { id: projectId },
    data: {
      title,
      description,
      status,
      industry,
      techStack: techStack ? techStack.split(',').map(s => s.trim()) : [],
      estimatedEndDate: estimatedEndDate ? new Date(estimatedEndDate) : null,
      actualEndDate: actualEndDate ? new Date(actualEndDate) : null,
    }
  })

  if (oldProject?.status !== status) {
    await prisma.notification.create({
      data: {
        userId: updated.clientId,
        type: 'PROJECT_UPDATE',
        title: 'Project Status Updated',
        message: `Your project "${updated.title}" is now in ${status} phase.`
      }
    })
  }

  redirect('/portal/admin/projects')
}
