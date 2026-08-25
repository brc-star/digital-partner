'use server'
import { requireRole } from '@/lib/auth-guard'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import type { EnquiryStatus } from '@prisma/client'

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  await requireRole('ADMIN')
  await prisma.contactEnquiry.update({
    where: { id },
    data: { status }
  })
  revalidatePath('/portal/admin/enquiries')
}
