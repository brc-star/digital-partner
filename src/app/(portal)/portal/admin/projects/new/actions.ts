'use server'
import { requireAnyRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

function slugify(text: string) {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

export async function createProject(formData: FormData) {
  await requireAnyRole('ADMIN', 'TEAM_MEMBER')
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const clientId = formData.get('clientId') as string
  const industry = formData.get('industry') as string
  const techStack = formData.get('techStack') as string
  const estimatedEndDate = formData.get('estimatedEndDate') as string

  const slug = slugify(title)

  await prisma.project.create({
    data: {
      title,
      description,
      slug,
      clientId,
      industry,
      techStack: techStack ? techStack.split(',').map(s => s.trim()) : [],
      estimatedEndDate: estimatedEndDate ? new Date(estimatedEndDate) : null,
      status: 'ENQUIRY'
    }
  })

  redirect('/portal/admin/projects')
}
