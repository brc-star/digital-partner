'use server'
import { requireAuth } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function sendMessage(projectId: string, content: string) {
  const session = await requireAuth()
  await prisma.message.create({
    data: {
      content,
      projectId,
      senderId: session.user.id
    }
  })
  revalidatePath(`/portal/projects/${projectId}`)
}
